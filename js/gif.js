/* =========================================================
   CreatorGIF — dependency-free GIF89a encoder
   (median-cut global palette + LZW), used by the video→GIF tool
   ========================================================= */
(function () {
  'use strict';

  function ByteSink() {
    this.buf = new Uint8Array(1 << 16);
    this.len = 0;
  }
  ByteSink.prototype.push = function (b) {
    if (this.len === this.buf.length) {
      const n = new Uint8Array(this.buf.length * 2);
      n.set(this.buf); this.buf = n;
    }
    this.buf[this.len++] = b & 255;
  };
  ByteSink.prototype.bytes = function (arr) {
    for (let i = 0; i < arr.length; i++) this.push(arr[i]);
  };
  ByteSink.prototype.short = function (v) {
    this.push(v & 255); this.push((v >> 8) & 255);
  };
  ByteSink.prototype.result = function () { return this.buf.subarray(0, this.len); };

  /* ---- median cut over 15-bit histogram bins ---- */
  function buildPalette(frames, maxColors) {
    const hist = new Map();
    const maxSamplesPerFrame = 120000;
    frames.forEach(f => {
      const d = f.data;
      const total = d.length >> 2;
      const step = Math.max(1, Math.floor(total / maxSamplesPerFrame));
      for (let i = 0; i < total; i += step) {
        const o = i << 2;
        if (d[o + 3] < 100) continue;
        const r = d[o], g = d[o + 1], b = d[o + 2];
        const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
        const e = hist.get(key);
        if (e) { e.n++; e.r += r; e.g += g; e.b += b; }
        else hist.set(key, { n: 1, r, g, b, key });
      }
    });
    let bins = Array.from(hist.values());
    if (!bins.length) bins = [{ n: 1, r: 16, g: 16, b: 20 }];
    const stats = (box) => {
      let rmin = 255, rmax = 0, gmin = 255, gmax = 0, bmin = 255, bmax = 0, n = 0;
      for (const e of box) {
        const r = e.r / e.n, g = e.g / e.n, b = e.b / e.n;
        if (r < rmin) rmin = r; if (r > rmax) rmax = r;
        if (g < gmin) gmin = g; if (g > gmax) gmax = g;
        if (b < bmin) bmin = b; if (b > bmax) bmax = b;
        n += e.n;
      }
      const dr = rmax - rmin, dg = gmax - gmin, db = bmax - bmin;
      return { n: n, range: Math.max(dr, dg, db), dr: dr, dg: dg, db: db };
    };
    let boxes = [{ items: bins, st: stats(bins) }];
    while (boxes.length < maxColors) {
      let bi = -1, best = -1;
      for (let i = 0; i < boxes.length; i++) {
        const sc = boxes[i].st.range * Math.sqrt(boxes[i].st.n);
        if (boxes[i].items.length > 1 && sc > best) { best = sc; bi = i; }
      }
      if (bi < 0) break;
      const box = boxes[bi];
      const st = box.st;
      const ch = st.dr >= st.dg && st.dr >= st.db ? 'r' : (st.dg >= st.db ? 'g' : 'b');
      box.items.sort((a, b) => (a[ch] / a.n) - (b[ch] / b.n));
      let half = st.n / 2, acc = 0, cut = 1;
      for (let i = 0; i < box.items.length - 1; i++) {
        acc += box.items[i].n;
        if (acc >= half) { cut = i + 1; break; }
      }
      const a = box.items.slice(0, cut), b = box.items.slice(cut);
      boxes.splice(bi, 1, { items: a, st: stats(a) }, { items: b, st: stats(b) });
    }
    return boxes.map(box => {
      let r = 0, g = 0, b = 0, n = 0;
      for (const e of box.items) { r += e.r; g += e.g; b += e.b; n += e.n; }
      return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
    });
  }

  /* ---- nearest-color lookup over 15-bit keys ---- */
  function makeMapper(palette) {
    const lut = new Uint8Array(32768); // 0 = unmapped, else index+1
    const cache = new Map();
    return function (r, g, b) {
      const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      let v = lut[key];
      if (v) return v - 1;
      let best = 0, bd = Infinity;
      for (let i = 0; i < palette.length; i++) {
        const p = palette[i];
        const dr = r - p[0], dg = g - p[1], db = b - p[2];
        const d = dr * dr * 0.30 + dg * dg * 0.59 + db * db * 0.11;
        if (d < bd) { bd = d; best = i; }
      }
      lut[key] = best + 1;
      return best;
    };
  }

  /* ---- LZW ---- */
  function lzwEncode(indices, minCodeSize, sink) {
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    let dict = new Map();
    let bitBuf = 0, bitCount = 0;
    const emit = (code) => {
      bitBuf |= code << bitCount;
      bitCount += codeSize;
      while (bitCount >= 8) {
        sink.push(bitBuf & 255);
        bitBuf >>>= 8; bitCount -= 8;
      }
    };
    emit(clearCode);
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = prefix * 4096 + k;
      const found = dict.get(key);
      if (found !== undefined) {
        prefix = found;
      } else {
        emit(prefix);
        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
        } else {
          emit(clearCode);
          dict = new Map();
          codeSize = minCodeSize + 1;
          nextCode = eoiCode + 1;
        }
        prefix = k;
      }
    }
    emit(prefix);
    emit(eoiCode);
    if (bitCount > 0) sink.push(bitBuf & 255);
  }

  function encode(opts) {
    const frames = opts.frames;
    const width = opts.width, height = opts.height;
    const delay = Math.max(2, Math.round(opts.delay || 10));
    const loop = opts.loop !== false;
    const palette = opts.palette && opts.palette.length ? opts.palette : buildPalette(frames, 256);
    let bits = 1;
    while ((1 << bits) < palette.length) bits++;
    bits = Math.max(1, Math.min(8, bits));
    const gctSize = 1 << bits;
    const sink = new ByteSink();
    // Header
    sink.bytes([71, 73, 70, 56, 57, 97]); // GIF89a
    sink.short(width); sink.short(height);
    sink.push(0x80 | ((bits - 1) << 4) | (bits - 1)); // GCT flag, color res, sort=0, size
    sink.push(0); sink.push(0);
    for (let i = 0; i < gctSize; i++) {
      const c = palette[i] || [0, 0, 0];
      sink.push(c[0]); sink.push(c[1]); sink.push(c[2]);
    }
    // Netscape loop
    if (loop) {
      sink.bytes([0x21, 0xFF, 0x0B]);
      for (const ch of 'NETSCAPE2.0') sink.push(ch.charCodeAt(0));
      sink.bytes([0x03, 0x01, 0x00, 0x00, 0x00]);
    }
    const map = makeMapper(palette);
    const minCode = Math.max(2, bits);
    frames.forEach(fr => {
      const d = fr.data;
      const idx = new Uint8Array(width * height);
      for (let p = 0, i = 0; p < idx.length; p++, i += 4) {
        idx[p] = map(d[i], d[i + 1], d[i + 2]);
      }
      // Graphic control extension
      sink.bytes([0x21, 0xF9, 0x04, 0x04]);
      sink.short(delay);
      sink.push(0); sink.push(0);
      // Image descriptor
      sink.push(0x2C);
      sink.short(0); sink.short(0); sink.short(width); sink.short(height);
      sink.push(0);
      sink.push(minCode);
      // LZW data must be in sub-blocks
      const sub = new ByteSink();
      lzwEncode(idx, minCode, sub);
      const data = sub.result();
      for (let i = 0; i < data.length; i += 255) {
        const n = Math.min(255, data.length - i);
        sink.push(n);
        for (let j = 0; j < n; j++) sink.push(data[i + j]);
      }
      sink.push(0);
    });
    sink.push(0x3B);
    return new Blob([sink.result()], { type: 'image/gif' });
  }

  window.CreatorGIF = {
    encode: encode,
    palette: buildPalette,
    /* encode frames one by one so the UI can breathe */
    encodeAsync: async function (opts, onProgress) {
      const frames = opts.frames;
      const palette = buildPalette(frames, 256);
      if (onProgress) onProgress(2, 'palette');
      await new Promise(r => setTimeout(r, 10));
      const blob = encode({
        frames: frames, width: opts.width, height: opts.height,
        delay: opts.delay, loop: opts.loop, palette: palette
      });
      if (onProgress) onProgress(100, 'done');
      return blob;
    }
  };
})();
