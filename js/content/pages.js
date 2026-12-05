/* =========================================================
   CreatorKit static pages — About / Privacy / Terms / Contact
   Text is written for both KO and EN; every string here must
   exist in both languages (no fallback to the other language).
   ========================================================= */
(function () {
  const CT = window.CT;

  CT.pageMeta = {
    order: ['about', 'privacy', 'terms', 'contact'],
    label: {
      about:   { ko: '소개',            en: 'About' },
      privacy: { ko: '개인정보처리방침', en: 'Privacy Policy' },
      terms:   { ko: '이용약관',        en: 'Terms of Use' },
      contact: { ko: '문의',            en: 'Contact' }
    },
    kicker: {
      about:   { ko: 'ABOUT',   en: 'ABOUT' },
      privacy: { ko: 'PRIVACY', en: 'PRIVACY' },
      terms:   { ko: 'TERMS',   en: 'TERMS' },
      contact: { ko: 'CONTACT', en: 'CONTACT' }
    },
    desc: {
      about:   { ko: '무엇을 만든 사이트인지, 파일이 어디로 가는지.', en: 'What this site is, and where your files go.' },
      privacy: { ko: '수집하는 정보, 브라우저에 남는 값, 광고 쿠키 안내.', en: 'What is collected, what stays in your browser, ad cookies.' },
      terms:   { ko: '무료 제공 조건과 이용자의 책임.', en: 'The conditions of a free service and your responsibilities.' },
      contact: { ko: '버그 신고·기능 제안·제휴 문의 이메일.', en: 'Email for bug reports, ideas and partnerships.' }
    }
  };

  CT.pages = {
    /* ---------------------------------------------------------- About */
    about: {
      ko: {
        title: 'CreatorKit 소개',
        lead: '이미지·영상·텍스트·마케팅까지, SNS 크리에이터가 매일 쓰는 30가지 작업을 한 곳에 모은 무료 웹 툴킷입니다.',
        blocks: [
          {
            h: '왜 만들었나',
            p: [
              '크리에이터의 하루는 크게 남는 일과 자잘한 일로 나뉩니다. 기획과 촬영은 남는 일이지만, 릴스 커버 비율을 9:16으로 맞추고, 사진 세 장을 압축하고, 자막 싱크를 0.4초 밀고, 해시태그를 세는 일은 반복될 뿐 실력이 쌓이지 않습니다. 그런 작업을 위해 프로그램을 설치하고, 회원가입하고, 워터마크를 지우는 데 시간을 쓰는 것이 아까워서 CreatorKit을 만들었습니다.',
              '그래서 모든 툴은 "열자마자 바로 쓸 수 있는" 한 화면으로 설계했습니다. 파일을 끌어다 놓고, 필요한 값 두세 개를 고르고, 결과를 내려받으면 끝입니다. 로그인도, 결제도, 광고 시청도 없습니다.'
            ]
          },
          {
            h: '무엇을 할 수 있나',
            p: [
              '이미지 쪽은 비율 크롭·리사이즈, 용량 압축, 가로 사진을 세로 릴스 커버로 바꾸는 블러 배경, 인스타 3열 피드 미리보기, 카드뉴스 분할, 영상 프레임 추출, GIF 만들기, 모자이크·워터마크, 형식 변환, 컬러 팔레트, 대비(WCAG) 검사까지 13가지입니다.',
              '텍스트 쪽은 인스타 줄바꿈 유지, 플랫폼별 글자수·해시태그 카운터, 대본 읽기 시간 계산, SRT/VTT 자막 싱크, 유튜브 챕터 포매터, 제목 후킹 패턴, 특수문자 변환을 담았습니다. 마케팅 쪽은 해시태그 보관함, UTM 링크, 링크 인 바이오 카드, 참여율·협찬 단가 계산, RPM 수익 계산, OG 미리보기가 있습니다. PDF 합치기, QR 코드, 환율·관세 계산, 댓글 추첨기 같은 실무 툴도 함께 넣었습니다.'
            ]
          },
          {
            h: '파일은 어디로 가나',
            p: [
              '어디에도 가지 않습니다. CreatorKit은 서버가 없는 정적 사이트이고, 이미지·영상·PDF·자막은 모두 여러분의 브라우저 안에서만 열리고 처리됩니다. 업로드 버튼이 없는 것이 아니라, 업로드할 서버 자체가 없습니다. 인터넷을 끊어도 이미 설치된 화면에서는 대부분의 툴이 그대로 동작합니다.',
              '브라우저에 저장되는 것은 언어·테마 설정, 최근 사용한 툴, 해시태그 보관함, UTM 이력, 환율 메모 같은 작은 텍스트뿐이며, 브라우저의 사이트 데이터를 지우면 함께 사라집니다. 자세한 내용은 <a href="#/privacy">개인정보처리방침</a>에 적어 두었습니다.'
            ]
          },
          {
            h: '누가 만들고, 어떻게 운영하나',
            p: [
              'CreatorKit은 1인 크리에이터가 직접 만들고 운영합니다. 별도의 회사나 개발팀이 아니라, 촬영과 편집을 하면서 필요해서 만든 툴을 정리해 공개한 것입니다. 서버 비용이 들지 않는 구조라서 계속 무료로 유지할 수 있고, 사이트 운영을 위해 향후 Google AdSense 같은 제3자 광고를 붙일 수 있습니다.',
              '툴이 이상하게 동작하거나 필요한 기능이 있으면 <a href="#/contact">문의</a> 페이지로 알려 주세요. 버그 신고와 개선 제안은 새 툴을 만드는 것보다 더 큰 도움이 됩니다.'
            ]
          }
        ]
      },
      en: {
        title: 'About CreatorKit',
        lead: 'A free web toolkit that puts the thirty everyday jobs of a social media creator — image, video, text and marketing — in one place.',
        blocks: [
          {
            h: 'Why it exists',
            p: [
              'A creator’s day splits into work that compounds and work that just repeats. Planning and shooting compound; cropping a Reels cover to 9:16, compressing three photos, nudging subtitles by 0.4 seconds and counting hashtags do not. CreatorKit exists so those jobs stop costing installed software, an account signup and a watermark removal.',
              'Every tool is built as a single screen you can use the moment it opens: drop a file, set two or three values, download the result. No login, no payment, no watching an ad to unlock the export.'
            ]
          },
          {
            h: 'What it does',
            p: [
              'The image set covers batch crop and resize, compression, turning a landscape photo into a full-bleed 9:16 cover with a blurred background, an Instagram three-column feed preview, panorama carousel splitting, video frame grabs, GIF making, mosaic and watermarking, format conversion, color palettes and WCAG contrast checks.',
              'On the text side there is an Instagram line-break fixer, a platform character and hashtag counter, script timing, SRT/VTT subtitle sync, a YouTube chapter formatter, title hook patterns and Unicode text styling. Marketing tools include a hashtag and caption vault, a UTM link builder, a link-in-bio card, an engagement and sponsorship rate calculator, a YouTube RPM calculator and an OG share preview. PDF merging, QR codes, an FX and customs calculator and a random prize draw round it out.'
            ]
          },
          {
            h: 'Where your files go',
            p: [
              'Nowhere. CreatorKit is a static site with no server of its own, so your images, videos, PDFs and subtitle files are opened and processed inside your browser. There is no upload button because there is no server to upload to. Once the page is loaded, most tools keep working with the connection off.',
              'The only things stored in your browser are small text values: language and theme, recently used tools, your hashtag vault, UTM history and saved exchange rates. Clearing site data removes them. The details are in the <a href="#/privacy">Privacy Policy</a>.'
            ]
          },
          {
            h: 'Who runs it',
            p: [
              'CreatorKit is built and maintained by one independent creator, not a company or a development team — it is a set of tools made for personal filming and editing work and then shared. Because it needs no server, it can stay free, and third-party advertising such as Google AdSense may be added later to cover the site’s running costs.',
              'If a tool misbehaves or something is missing, tell us through the <a href="#/contact">Contact</a> page. Bug reports and small suggestions help more than anything else.'
            ]
          }
        ]
      }
    },

    /* -------------------------------------------------------- Privacy */
    privacy: {
      ko: {
        title: '개인정보처리방침',
        lead: 'CreatorKit은 회원가입도, 파일 업로드도, 자체 서버 저장도 없습니다. 이 문서는 실제로 어떤 정보가 어디에 남는지 있는 그대로 적은 것입니다.',
        updated: '시행일: 2026년 12월 6일 · 최종 개정: 2026년 12월 6일',
        blocks: [
          {
            h: '1. 한눈에 보는 요약',
            p: [
              '① 여러분이 올리는 이미지·영상·PDF·자막 파일은 서버로 전송되지 않으며, 브라우저(기기) 안에서만 처리됩니다. ② CreatorKit은 계정을 만들지 않고, 이름·전화번호·주소 같은 개인정보를 요구하지 않습니다. ③ 사이트가 직접 설정하는 쿠키는 없습니다. ④ 설정과 보관함은 브라우저의 localStorage에만 저장되고, 사이트 데이터를 지우면 사라집니다. ⑤ 향후 Google AdSense 등 제3자 광고가 게재되면 해당 사업자가 광고 쿠키를 사용할 수 있으며, 이 문서에 그 내용과 거부 방법을 적습니다.'
            ]
          },
          {
            h: '2. 파일 처리 방식 (업로드 없음)',
            p: [
              '이미지 자르기·압축·변환, GIF 생성, PDF 합치기, 자막 싱크 조절 등 모든 파일 작업은 브라우저의 Canvas, WebAssembly, JavaScript API를 이용해 기기 안에서 수행됩니다. 파일은 네트워크로 전송되지 않고, CreatorKit 운영자를 포함한 누구도 그 내용을 볼 수 없습니다. 처리 결과물은 여러분이 다운로드 버튼을 누를 때 기기의 다운로드 폴더에 저장됩니다.',
              '파일을 처리하는 동안 브라우저 메모리에 일시적으로 올라가지만, 탭을 닫거나 새로고침하면 사라집니다. CreatorKit은 파일을 별도로 보관하거나 백업하지 않습니다.'
            ]
          },
          {
            h: '3. 브라우저에 저장되는 정보 (localStorage)',
            p: [
              '편의 기능을 위해 아래 값만 여러분의 브라우저에 저장합니다. 모두 서버로 보내지 않으며, 다른 사람과 공유되지 않습니다.',
              '· <b>ct.lang</b> — 선택한 언어(KO/EN) · <b>ct.theme</b> — 다크/라이트 테마 · <b>ct.recent</b> — 최근 사용한 툴 5개 · <b>ct.vault</b> — 해시태그·멘트 보관함에 저장한 묶음 · <b>ct.utmHistory</b> — 최근 만든 UTM 링크 12개 · <b>ct.fxRates</b> — 환율 계산기에 입력한 환율 메모',
              '이 값들은 브라우저 설정의 “사이트 데이터 삭제” 또는 각 툴의 초기화 버튼으로 언제든 지울 수 있습니다. 서비스 워커(오프라인 캐시)도 앱 화면 파일만 캐시하며, 사용자의 파일이나 입력 내용은 캐시하지 않습니다.'
            ]
          },
          {
            h: '4. 쿠키와 제3자 광고',
            p: [
              'CreatorKit 자체는 쿠키를 설정하지 않습니다. 다만 사이트를 계속 무료로 운영하기 위해 향후 Google AdSense 등 제3자 광고 서비스를 사용할 수 있습니다. 이 경우 Google을 포함한 제3자 광고 사업자는 쿠키(예: DoubleClick 쿠키)를 사용하여, 사용자가 이 사이트 또는 다른 사이트를 방문한 기록을 바탕으로 광고를 게재할 수 있습니다.',
              'Google이 광고 쿠키를 사용함으로써 Google과 파트너는 이 사이트 및 다른 사이트 방문 기록에 기반한 맞춤 광고를 제공할 수 있습니다. 사용자는 <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google 광고 설정</a>에서 맞춤 광고를 사용 중지할 수 있고, <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener">Google 광고 정책 페이지</a>와 <a href="https://www.aboutads.info" target="_blank" rel="noopener">aboutads.info</a>에서 제3자 광고 쿠키 사용에 대한 자세한 내용과 거부 방법을 확인할 수 있습니다.',
              '광고가 게재되는 경우에도 CreatorKit은 사용자의 파일이나 보관함 내용에 접근하지 않으며, 광고 사업자에게 개인정보를 판매하지 않습니다. 유럽 경제 지역(EEA)·영국·스위스 방문자에게는 관련 규정에 따른 동의 화면이 표시될 수 있습니다.'
            ]
          },
          {
            h: '5. 접속 기록과 호스팅',
            p: [
              'CreatorKit은 GitHub Pages를 통해 제공되는 정적 사이트입니다. 호스팅 사업자인 GitHub는 사이트를 전달하는 과정에서 IP 주소, 브라우저 정보, 요청 시각 등 일반적인 서버 접속 기록을 보안과 운영 목적으로 처리할 수 있습니다. 이는 GitHub의 개인정보처리방침을 따릅니다.',
              'CreatorKit은 자체 분석 도구, 추적 픽셀, 광고 식별자를 현재 사용하지 않습니다. 향후 Google Analytics 등 분석 도구를 도입하면 이 문서를 먼저 갱신하고 시행일을 표시합니다.'
            ]
          },
          {
            h: '6. 아동의 개인정보',
            p: [
              'CreatorKit은 만 14세 미만 아동을 대상으로 하지 않으며, 아동으로부터 이름·연락처 같은 개인정보를 의도적으로 수집하지 않습니다. 사이트 어디에서도 회원가입이나 개인정보 입력을 요구하지 않습니다.'
            ]
          },
          {
            h: '7. 이용자의 권리',
            p: [
              'CreatorKit은 서버에 보관하는 개인정보가 없으므로 열람·정정을 요청할 대상이 제한적입니다. 브라우저에 저장된 값은 위 3항의 방법으로 직접 확인하고 삭제할 수 있습니다. 문의 과정에서 이메일로 연락하신 경우, 해당 메일은 문의 응대가 끝나면 지체 없이 삭제하며 다른 목적으로 사용하지 않습니다.'
            ]
          },
          {
            h: '8. 보안',
            p: [
              '사이트는 HTTPS로 제공되며, 파일 처리가 기기 안에서 이루어지므로 전송 구간에서 파일이 노출될 위험이 없습니다. 다만 브라우저 확장 프로그램이나 악성코드가 설치된 기기에서는 해당 프로그램이 화면과 입력을 읽을 수 있으므로, 공용 컴퓨터에서는 민감한 파일 작업을 피하시길 권합니다.'
            ]
          },
          {
            h: '9. 방침의 변경과 문의',
            p: [
              '내용이 바뀌면 이 페이지에 개정일과 함께 게시하며, 중요한 변경은 사이트 상단에 안내할 수 있습니다. 개인정보 처리에 관한 문의는 <a href="#/contact">문의 페이지</a> 또는 <a href="mailto:hyunjok162@gmail.com">hyunjok162@gmail.com</a>으로 보내 주세요.'
            ]
          }
        ]
      },
      en: {
        title: 'Privacy Policy',
        lead: 'CreatorKit has no signup, no file uploads and no server-side storage. This page states plainly what is and is not kept, and where.',
        updated: 'Effective: December 6, 2026 · Last updated: December 6, 2026',
        blocks: [
          {
            h: '1. The short version',
            p: [
              '(1) The images, videos, PDFs and subtitles you open are never sent to a server; they are processed inside your browser. (2) CreatorKit has no accounts and never asks for your name, phone number or address. (3) The site sets no cookies of its own. (4) Settings and saved groups live only in your browser’s localStorage and disappear when you clear site data. (5) If third-party advertising such as Google AdSense is shown in the future, that provider may use advertising cookies; this policy explains how and how to opt out.'
            ]
          },
          {
            h: '2. How files are handled (no uploads)',
            p: [
              'Cropping, compressing and converting images, building GIFs, merging PDFs and shifting subtitles all run on your device through the browser’s Canvas, WebAssembly and JavaScript APIs. Files are not transmitted over the network, and nobody — including the operator of CreatorKit — can see their contents. Results are written to your download folder only when you press a download button.',
              'While a file is being processed it is held temporarily in browser memory and is released when you close or reload the tab. CreatorKit does not keep or back up your files.'
            ]
          },
          {
            h: '3. What is stored in your browser (localStorage)',
            p: [
              'For convenience, the following values are stored in your browser only. None of them is sent to a server or shared with anyone.',
              '· <b>ct.lang</b> — chosen language (KO/EN) · <b>ct.theme</b> — dark or light theme · <b>ct.recent</b> — your five most recent tools · <b>ct.vault</b> — hashtag and caption groups you saved · <b>ct.utmHistory</b> — your twelve most recent UTM links · <b>ct.fxRates</b> — exchange rates you entered',
              'You can remove all of it at any time with “clear site data” in your browser settings or with each tool’s reset button. The service worker caches only the app’s own screen files for offline use; it never caches your files or what you type.'
            ]
          },
          {
            h: '4. Cookies and third-party advertising',
            p: [
              'CreatorKit itself sets no cookies. To keep the site free, third-party advertising such as Google AdSense may be used in the future. In that case Google and other third-party vendors may use cookies (including the DoubleClick cookie) to serve ads based on your visits to this site and other sites.',
              'Google’s use of advertising cookies enables it and its partners to serve personalized ads based on your visits to this and other sites. You can turn off personalized advertising in <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google Ads Settings</a>, and read more about third-party cookies and how to opt out at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener">Google’s advertising policies</a> and <a href="https://www.aboutads.info" target="_blank" rel="noopener">aboutads.info</a>.',
              'Even when ads are shown, CreatorKit does not access your files or saved groups and does not sell personal information to advertisers. Visitors in the EEA, the UK and Switzerland may be shown a consent notice where required by law.'
            ]
          },
          {
            h: '5. Server logs and hosting',
            p: [
              'CreatorKit is a static site served through GitHub Pages. In delivering the site, the hosting provider GitHub may process ordinary server logs — IP address, browser information and request time — for security and operations, under GitHub’s own privacy statement.',
              'CreatorKit currently uses no analytics service, tracking pixel or advertising identifier. If analytics such as Google Analytics is added later, this policy will be updated first and the effective date changed.'
            ]
          },
          {
            h: '6. Children’s privacy',
            p: [
              'CreatorKit is not directed to children under 14 and does not knowingly collect personal information such as names or contact details from children. No part of the site asks you to create an account or enter personal information.'
            ]
          },
          {
            h: '7. Your choices',
            p: [
              'Because no personal information is held on a server, there is little to request access to or correct. Anything stored in your browser can be inspected and deleted using the method in section 3. If you contact us by email, that message is deleted once the enquiry is resolved and is not used for any other purpose.'
            ]
          },
          {
            h: '8. Security',
            p: [
              'The site is served over HTTPS, and because files are processed on your device there is no transmission in which a file could be exposed. On a device with malicious browser extensions or malware, however, such software can read what is on screen; avoid handling sensitive files on shared computers.'
            ]
          },
          {
            h: '9. Changes and contact',
            p: [
              'When this policy changes, the revised version is posted here with a new date, and significant changes may be announced on the site. Questions about privacy can go to the <a href="#/contact">Contact page</a> or to <a href="mailto:hyunjok162@gmail.com">hyunjok162@gmail.com</a>.'
            ]
          }
        ]
      }
    },

    /* ---------------------------------------------------------- Terms */
    terms: {
      ko: {
        title: '이용약관',
        lead: 'CreatorKit을 쓰기 전에 알아 두면 좋은 조건입니다. 어렵게 쓰지 않았고, 핵심은 “무료로 제공되고, 결과물은 본인 책임으로 확인하세요”입니다.',
        updated: '시행일: 2026년 12월 6일',
        blocks: [
          {
            h: '1. 약관의 동의',
            p: [
              'CreatorKit(이하 “사이트”)을 이용하면 이 약관에 동의한 것으로 봅니다. 약관에 동의하지 않으시면 사이트 이용을 중단해 주세요. 이 약관은 사이트 화면에 게시하는 방식으로 변경될 수 있으며, 변경된 내용은 게시 시점부터 적용됩니다.'
            ]
          },
          {
            h: '2. 서비스의 내용',
            p: [
              '사이트는 이미지·영상·텍스트·마케팅 작업을 돕는 30가지 웹 도구를 무료로 제공합니다. 별도의 회원가입이나 결제가 없으며, 모든 처리는 이용자의 브라우저에서 이루어집니다. 사이트는 설치형 프로그램이 아니라 웹 페이지이므로, 브라우저 성능과 기기 사양에 따라 처리 속도와 지원 형식이 달라질 수 있습니다.'
            ]
          },
          {
            h: '3. 이용자의 책임',
            p: [
              '이용자는 자신이 처리하는 파일에 대한 권리를 보유하거나 적법하게 사용할 권한이 있어야 합니다. 타인의 저작권·초상권·개인정보를 침해하는 목적으로 사이트를 사용해서는 안 됩니다.',
              '모자이크·블러 처리한 사진을 게시하기 전에는 가려야 할 정보가 실제로 모두 가려졌는지 이용자가 직접 확인해야 합니다. 압축·변환·합치기 과정에서 화질이나 서식이 달라질 수 있으므로, 중요한 파일은 원본을 따로 보관하시길 권합니다. 사이트는 파일을 보관하지 않으므로, 탭을 닫으면 작업 내용이 사라집니다.'
            ]
          },
          {
            h: '4. 금지 행위',
            p: [
              '사이트의 정상 운영을 방해하는 행위, 자동화된 방식으로 과도한 요청을 보내는 행위, 사이트를 복제·변조하여 타인에게 유료로 판매하는 행위, 불법·음란·혐오 콘텐츠를 제작·유포하는 데 사이트를 이용하는 행위를 금지합니다. 이러한 이용이 확인되면 사이트는 접근을 제한할 수 있습니다.'
            ]
          },
          {
            h: '5. 지식재산권',
            p: [
              '사이트의 이름, 화면 디자인, 코드, 설명 문구에 대한 권리는 운영자에게 있습니다. 이용자가 사이트를 통해 만든 결과물(편집한 이미지, 만든 GIF, PDF, 링크 카드, 계산 결과 등)에 대한 권리는 이용자에게 있으며, 운영자는 해당 결과물을 사용하지 않습니다.',
              '사이트가 사용하는 오픈소스 라이브러리의 라이선스는 저장소의 THIRD_PARTY_NOTICES 문서에 표시되어 있습니다.'
            ]
          },
          {
            h: '6. 무료 제공과 광고',
            p: [
              '사이트는 현재 무료로 제공되며, 운영 비용을 위해 향후 광고(Google AdSense 등)를 게재할 수 있습니다. 광고의 내용과 광고주와의 거래는 이용자와 광고주 사이의 문제이며, 사이트는 광고를 통해 연결된 외부 사이트의 내용에 대해 책임지지 않습니다. 광고로 인해 발생하는 비용은 없습니다.'
            ]
          },
          {
            h: '7. 보증의 한계와 책임',
            p: [
              '사이트는 “있는 그대로” 제공됩니다. 운영자는 도구의 정확성, 완전성, 특정 목적에의 적합성, 중단 없는 제공을 보증하지 않습니다. 브라우저 업데이트나 플랫폼 정책 변경으로 일부 기능이 동작하지 않을 수 있습니다.',
              '법이 허용하는 범위에서, 사이트 이용 또는 이용 불가로 인해 발생한 간접적·부수적 손해(작업 시간 손실, 결과물의 품질 저하, 파일 분실 등)에 대해 운영자는 책임을 지지 않습니다. 중요한 파일은 반드시 원본을 보관해 주세요.'
            ]
          },
          {
            h: '8. 서비스의 변경과 중단',
            p: [
              '운영자는 사전 고지 없이 툴을 추가·수정·삭제하거나 사이트 운영을 중단할 수 있습니다. 무료 서비스의 특성상 이에 대한 별도의 보상은 없습니다.'
            ]
          },
          {
            h: '9. 준거법과 문의',
            p: [
              '이 약관은 대한민국 법률에 따릅니다. 약관이나 사이트 이용에 관한 문의는 <a href="#/contact">문의 페이지</a> 또는 <a href="mailto:hyunjok162@gmail.com">hyunjok162@gmail.com</a>으로 보내 주세요.'
            ]
          }
        ]
      },
      en: {
        title: 'Terms of Use',
        lead: 'The conditions for using CreatorKit, in plain language. The short version: it is free, and you should check the output yourself before you rely on it.',
        updated: 'Effective: December 6, 2026',
        blocks: [
          {
            h: '1. Accepting these terms',
            p: [
              'By using CreatorKit (the “site”) you agree to these terms. If you do not agree, please stop using the site. These terms may be revised by posting an updated version on this page, and the revision applies from the date it is posted.'
            ]
          },
          {
            h: '2. What the service is',
            p: [
              'The site offers thirty free web tools for image, video, text and marketing work. There is no account and no payment, and all processing happens in your browser. Because it is a web page rather than installed software, processing speed and supported formats depend on your browser and device.'
            ]
          },
          {
            h: '3. Your responsibilities',
            p: [
              'You must own the files you process or have the right to use them, and you may not use the site to infringe anyone’s copyright, likeness or personal information.',
              'Before publishing a photo you have mosaicked or blurred, check that everything you meant to hide is actually covered. Compression, conversion, merging and similar steps can change quality or formatting, so keep the original of any important file. The site keeps no copies: closing the tab discards the work.'
            ]
          },
          {
            h: '4. Prohibited use',
            p: [
              'Do not interfere with the normal operation of the site, send excessive automated requests, copy or modify the site to sell it to others, or use it to create or distribute illegal, obscene or hateful content. Access may be restricted where such use is found.'
            ]
          },
          {
            h: '5. Intellectual property',
            p: [
              'The site’s name, interface design, code and explanatory text belong to the operator. What you produce with the tools — edited images, GIFs, PDFs, link cards, calculations — belongs to you, and the operator does not use it.',
              'Licenses for the open-source libraries the site uses are listed in the repository’s THIRD_PARTY_NOTICES document.'
            ]
          },
          {
            h: '6. Free service and advertising',
            p: [
              'The site is currently free and may show advertising (such as Google AdSense) in the future to cover its running costs. Ad content and any dealings with an advertiser are between you and that advertiser; the site is not responsible for the content of external sites reached through an ad, and using the site costs you nothing because of advertising.'
            ]
          },
          {
            h: '7. No warranty and limitation of liability',
            p: [
              'The site is provided “as is”. The operator does not warrant that the tools are accurate, complete, fit for a particular purpose or continuously available. Browser updates or changes to platform rules can stop a feature from working.',
              'To the extent the law allows, the operator is not liable for indirect or incidental losses arising from use or unavailability of the site — lost time, reduced output quality, lost files and the like. Always keep the original of important files.'
            ]
          },
          {
            h: '8. Changes and discontinuation',
            p: [
              'Tools may be added, changed or removed, or the site may be discontinued, without prior notice. As a free service, no compensation is offered for this.'
            ]
          },
          {
            h: '9. Governing law and contact',
            p: [
              'These terms are governed by the laws of the Republic of Korea. Questions about the terms or the site can go to the <a href="#/contact">Contact page</a> or to <a href="mailto:hyunjok162@gmail.com">hyunjok162@gmail.com</a>.'
            ]
          }
        ]
      }
    },

    /* -------------------------------------------------------- Contact */
    contact: {
      ko: {
        title: '문의',
        lead: '버그 신고, 기능 제안, 광고·제휴 문의를 이메일로 받습니다. 모든 메일을 직접 읽고 답장합니다.',
        blocks: [
          {
            h: '이메일로 연락하기',
            p: [
              '· 지원·버그 신고: <a href="mailto:hyunjok162@gmail.com?subject=CreatorKit%20%EB%AC%B8%EC%9D%98">hyunjok162@gmail.com</a>',
              '· 광고·제휴: 같은 주소로 제목에 “제휴”를 적어 주세요.',
              '· 개인정보 관련 문의: 같은 주소로 제목에 “개인정보”를 적어 주세요.',
              '보통 2~3영업일 안에 답장합니다. 주말과 공휴일에는 조금 늦을 수 있습니다.'
            ]
          },
          {
            h: '버그를 알려 주실 때',
            p: [
              '아래 내용을 함께 보내 주시면 훨씬 빨리 고칠 수 있습니다. ① 어떤 툴에서(예: 09 모자이크) ② 어떤 파일을 넣었을 때(형식과 대략적인 크기, 사진은 첨부 가능) ③ 어떤 버튼을 눌렀고 무엇이 기대와 달랐는지 ④ 브라우저와 기기(예: 크롬 최신, 갤럭시 S23 / 사파리, 아이폰 14) ⑤ 가능하면 화면 캡처.',
              '민감한 사진은 첨부하지 마시고, 같은 문제를 재현할 수 있는 다른 이미지로 바꿔 주세요. 사이트는 파일을 저장하지 않으므로, 오류가 나면 새로고침 후 다시 시도해 보시길 권합니다.'
            ]
          },
          {
            h: '자주 받는 문의',
            p: [
              '<b>파일이 서버에 저장되나요?</b> 아닙니다. 모든 처리는 브라우저 안에서 이루어지고 서버로 전송되지 않습니다. 자세한 내용은 <a href="#/privacy">개인정보처리방침</a>을 봐 주세요.',
              '<b>앱으로 설치할 수 있나요?</b> 네. 상단의 “앱 설치” 버튼을 누르거나, 브라우저 메뉴에서 “홈 화면에 추가”를 선택하면 됩니다.',
              '<b>유료 결제나 회원가입이 있나요?</b> 없습니다. 로그인 없이 모든 툴을 쓸 수 있습니다.',
              '<b>결과물을 상업적으로 써도 되나요?</b> 네, 직접 만든 결과물의 권리는 이용자에게 있습니다. 다만 원본 파일에 대한 권리는 직접 확인해 주세요. 자세한 조건은 <a href="#/terms">이용약관</a>에 있습니다.'
            ]
          },
          {
            h: '운영자 소개',
            p: [
              'CreatorKit은 1인 크리에이터가 만들고 운영합니다. 회사나 고객센터 조직이 아니어서 전화 상담은 하지 않고, 이메일로만 문의를 받습니다. 사이트에 이름·전화번호·주소 같은 개인정보는 게시하지 않습니다.'
            ]
          }
        ]
      },
      en: {
        title: 'Contact',
        lead: 'Bug reports, feature ideas and advertising enquiries are all welcome by email. Every message is read and answered by hand.',
        blocks: [
          {
            h: 'Email us',
            p: [
              '· Support and bug reports: <a href="mailto:hyunjok162@gmail.com?subject=CreatorKit%20support">hyunjok162@gmail.com</a>',
              '· Advertising and partnerships: same address, with “Partnership” in the subject line.',
              '· Privacy questions: same address, with “Privacy” in the subject line.',
              'Replies usually arrive within two to three business days, and may take a little longer at weekends and on public holidays.'
            ]
          },
          {
            h: 'What helps a bug report',
            p: [
              'Include (1) which tool, for example 09 Mosaic; (2) what you loaded — file type and rough size, and a sample image if it is not sensitive; (3) what you pressed and what happened instead; (4) your browser and device, such as current Chrome on a Galaxy S23 or Safari on an iPhone 14; (5) a screenshot if you can.',
              'Please do not attach private photos — use a different image that reproduces the problem. The site stores no files, so if something fails, reloading the page and trying again is often the quickest fix.'
            ]
          },
          {
            h: 'Common questions',
            p: [
              '<b>Are my files stored on a server?</b> No. Everything runs in your browser and is never uploaded; see the <a href="#/privacy">Privacy Policy</a>.',
              '<b>Can I install it as an app?</b> Yes — use the “Install app” button in the header, or “Add to Home Screen” in your browser menu.',
              '<b>Is there a paid plan or an account?</b> No. Every tool works without signing in.',
              '<b>Can I use the output commercially?</b> Yes, what you make belongs to you, though you should confirm your rights to the source material. The <a href="#/terms">Terms of Use</a> explain this.'
            ]
          },
          {
            h: 'Who you are writing to',
            p: [
              'CreatorKit is run by one independent creator, not a company or a support desk, so there is no phone line — email only. No personal information such as a name, phone number or address is published on the site.'
            ]
          }
        ]
      }
    }
  };
})();
