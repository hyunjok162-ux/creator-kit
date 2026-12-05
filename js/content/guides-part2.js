/* =========================================================
   CreatorKit tool guides — part 2 (tools 11–20)
   ========================================================= */
(function () {
  const G = (window.CT.guides = window.CT.guides || {});

  G.convert = {
    ko: {
      lead: 'PNG로 받은 스크린샷, JPG로 저장된 제품 사진, WebP로 내려받은 이미지 — 형식이 섞이면 업로드가 막히는 곳이 생깁니다. 한 번에 통일하세요.',
      sections: [
        {
          t: '어디에 어떤 형식이 안전한가',
          b: '블로그·카페·쇼핑몰 관리자 화면은 JPG와 PNG를 가장 안정적으로 받습니다. 웹사이트를 직접 운영한다면 WebP가 로딩 속도에 유리하지만, 상대방이 파일을 다시 열어야 하는 상황(이메일 첨부, 인쇄소 전달)에서는 JPG나 PNG가 무난합니다. 투명 배경이 필요한 로고·아이콘은 PNG, 사진은 JPG로 정리하면 대부분의 문제가 사라집니다.'
        },
        {
          t: '투명 배경을 잃지 않으려면',
          b: 'PNG의 투명 영역은 JPG로 바꾸는 순간 채워집니다. 흰 배경이면 자연스럽지만, 색이 있는 배경 위에 얹을 로고라면 결과가 어색해집니다. 이때는 WebP(PNG도 가능)를 유지하거나, 변환 전에 배경색을 직접 지정하세요. 변환 후에는 결과 카드에서 용량과 형식을 확인하고, 배경이 의도대로 처리됐는지 미리보기로 확인하는 습관이 좋습니다.'
        },
        {
          t: '아이폰 사진(HEIC)과 일괄 변환',
          b: '아이폰 기본 설정은 사진을 HEIC로 저장하며, 이 형식은 많은 브라우저와 웹 편집기가 읽지 못합니다. 공유할 때 “호환성 우선”으로 바꾸거나, 이 툴에서 JPG로 변환하세요. 여러 장을 한 번에 변환하고 ZIP으로 받을 수 있어, 촬영한 사진을 통째로 정리할 때 편합니다.'
        }
      ],
      faq: [
        { q: '변환하면 화질이 떨어지나요?', a: 'PNG→JPG는 압축 손실이 있고, JPG→PNG는 용량만 커지고 화질이 좋아지지는 않습니다. 원본을 보관하고 필요한 형식만 새로 만드세요.' },
        { q: 'WebP가 안 열린다고 합니다', a: '일부 구형 앱과 편집기가 WebP를 지원하지 않습니다. 상대방 환경을 모르면 JPG로 보내세요.' },
        { q: '투명 PNG를 JPG로 바꾸면?', a: '투명 영역이 흰색으로 채워집니다. 배경색을 지정하거나 WebP로 유지하세요.' }
      ]
    },
    en: {
      lead: 'Screenshots saved as PNG, product shots saved as JPG, downloads in WebP — mixed formats break uploads. Convert a whole folder to one format at once.',
      sections: [
        {
          t: 'Which format is safe where',
          b: 'Blog platforms, community boards and shopping-mall admin pages accept JPG and PNG most reliably. If you run your own site, WebP loads faster, but when the recipient must reopen the file — an email attachment or a print shop — JPG or PNG is safer. Logos and icons that need transparency belong in PNG, photos in JPG, and most format problems disappear.'
        },
        {
          t: 'Keeping a transparent background',
          b: 'A PNG’s transparent area is filled in the moment you convert to JPG. On white that looks fine; over a colored background a logo can end up with an ugly box. Keep WebP (or PNG), or set the background color before converting. After conversion, check each result’s size and format, and look at the preview to confirm the background came out as intended.'
        },
        {
          t: 'iPhone HEIC files and batch conversion',
          b: 'iPhones save photos as HEIC by default, which many browsers and web editors cannot read. Share with “Most Compatible” selected, or convert to JPG here. Batch conversion with a ZIP download makes it easy to tidy a whole shoot at once.'
        }
      ],
      faq: [
        { q: 'Does converting reduce quality?', a: 'PNG→JPG is lossy, and JPG→PNG only grows the file without adding detail. Keep the original and create the format you need.' },
        { q: 'Someone says my WebP will not open', a: 'Older apps and editors often lack WebP support. Send JPG when you do not know the recipient’s setup.' },
        { q: 'What happens to a transparent PNG in JPG?', a: 'Transparency is filled with white. Set a background color, or keep WebP.' }
      ]
    }
  };

  G.palette = {
    ko: {
      lead: '사진 한 장에서 대표 색 여섯 개를 뽑아 HEX 코드로 알려 줍니다. 브랜드 컬러를 정하거나, 다음 카드뉴스의 배경색을 고를 때 유용합니다.',
      sections: [
        {
          t: '팔레트를 브랜드에 쓰는 법',
          b: '추출된 색을 그대로 쓰기보다, 가장 밝은 색을 배경, 가장 어두운 색을 글자, 중간 색 하나를 포인트로 정하면 배색이 안정됩니다. 여섯 색을 모두 쓰면 산만해지므로 세 개 이내로 줄이는 것이 좋습니다. HEX 코드는 복사해 디자인 도구나 사이트의 CSS 변수에 붙여 넣으면 됩니다.'
        },
        {
          t: '원하는 색이 안 나올 때',
          b: '팔레트는 이미지 전체의 평균적인 색을 반영하므로, 배경이 넓게 잡힌 사진은 배경색이 많이 뽑힙니다. 인물이나 제품만 크게 크롭한 이미지를 넣으면 원하는 색이 더 잘 나옵니다. 채도가 낮은 사진에서는 회색 계열이 주를 이루니, 생생한 색을 원하면 채도가 높은 사진을 쓰세요.'
        },
        {
          t: '팔레트 이미지 저장',
          b: '추출한 색을 견본 이미지로 저장해 두면 클라이언트나 팀과 색을 맞출 때 편합니다. 저장한 이미지는 캡션·기획서·썸네일에 붙여도 되고, 나중에 같은 톤의 사진을 고르는 기준으로도 쓸 수 있습니다.'
        }
      ],
      faq: [
        { q: 'HEX와 RGB는 무엇이 다른가요?', a: '같은 색을 적는 방식만 다릅니다. HEX는 #8b5cf6처럼 16진수로, RGB는 139,92,246처럼 세 숫자로 표시합니다.' },
        { q: '색이 탁하게 나와요', a: '사진 전체의 평균색이라 어두운 배경이 섞이면 탁해집니다. 피사체만 크롭해 다시 추출해 보세요.' },
        { q: '몇 개까지 뽑을 수 있나요?', a: '대표 색 6개를 보여 줍니다. 더 필요하면 다른 영역을 크롭해 두 번 추출하세요.' }
      ]
    },
    en: {
      lead: 'Pull six representative colors from a photo as HEX codes — handy for fixing a brand palette or choosing the background for your next card-news set.',
      sections: [
        {
          t: 'Turning a palette into a brand',
          b: 'Rather than using all six, make the lightest color the background, the darkest the text and one mid-tone the accent; the result reads as deliberate. HEX codes copy straight into a design tool or a site’s CSS variables.'
        },
        {
          t: 'When the colors are not what you wanted',
          b: 'The palette reflects the average of the whole image, so a photo with a large background yields mostly background colors. Crop tightly to the subject or product for a more useful set. Low-saturation photos produce mostly greys; use a more vivid source if you want lively color.'
        },
        {
          t: 'Saving the palette as an image',
          b: 'Exporting a swatch image makes it easy to agree on color with a client or team. It can go into a caption, a brief or a thumbnail, and later serve as a reference when choosing photos in the same tone.'
        }
      ],
      faq: [
        { q: 'How is HEX different from RGB?', a: 'They describe the same color differently: HEX as #8b5cf6, RGB as three numbers such as 139, 92, 246.' },
        { q: 'The colors look muddy', a: 'A dark background pulls the average down. Crop to the subject and extract again.' },
        { q: 'How many colors do I get?', a: 'Six. For more, crop a different area and run it a second time.' }
      ]
    }
  };

  G.contrast = {
    ko: {
      lead: '썸네일이나 카드뉴스에서 글자가 배경에 묻히면 내용이 아무리 좋아도 읽히지 않습니다. WCAG 기준으로 대비를 점수화해 확인하세요.',
      sections: [
        {
          t: '점수 읽는 법',
          b: 'WCAG는 본문 글자에 4.5:1, 큰 글자(18pt 또는 14pt 굵게 이상)에 3:1을 최소 기준(AA)으로 둡니다. 더 엄격한 AAA는 7:1과 4.5:1입니다. 점수가 4.5 미만이면 밝은 실내나 작은 화면에서 읽기 어려워집니다. 이 툴은 두 색을 넣으면 비율과 통과 여부를 바로 보여 주고, 자동 보정으로 기준을 넘는 색을 제안합니다.'
        },
        {
          t: '썸네일에서 특히 중요한 이유',
          b: '유튜브·릴스 썸네일은 손바닥만 한 크기로 보입니다. 대비가 낮으면 축소된 순간 글자가 사라지고, 시선은 경쟁 영상으로 갑니다. 배경 사진 위에 글자를 얹을 때는 반투명 검정 박스를 깔거나, 사진 가장 어두운 부분 위에 흰 글자를 두는 방식이 안정적입니다. 색을 바꾸기 어렵다면 글자에 얇은 외곽선을 더하는 것도 방법입니다.'
        },
        {
          t: '색맹과 밝기 모두 고려하기',
          b: '빨강과 초록처럼 밝기가 비슷한 색 조합은 색맹인 사람에게 거의 같은 색으로 보입니다. 색상 대비뿐 아니라 밝기 차이를 크게 두는 것이 중요합니다. 화면 밝기를 낮춘 상태에서도 읽히는지 확인하면 실제 시청 환경에 가까운 검사가 됩니다.'
        }
      ],
      faq: [
        { q: 'AA와 AAA 중 무엇을 목표로?', a: '일반 게시물은 AA(4.5:1)면 충분하고, 본문이 많은 카드뉴스는 7:1에 가깝게 맞추면 편안합니다.' },
        { q: '자동 보정은 무엇을 바꾸나요?', a: '글자색이나 배경색의 밝기를 조정해 기준을 넘도록 제안합니다. 브랜드 컬러는 유지하고 싶다면 배경만 바꿔 보세요.' },
        { q: '점수가 높은데도 안 읽혀요', a: '글자 크기가 너무 작거나 폰트가 얇을 수 있습니다. 크기와 굵기를 함께 조정하세요.' }
      ]
    },
    en: {
      lead: 'If text sinks into the background of a thumbnail or card-news panel, the message is lost. Score the contrast against WCAG and fix it before publishing.',
      sections: [
        {
          t: 'Reading the score',
          b: 'WCAG sets 4.5:1 as the minimum (AA) for body text and 3:1 for large text — 18pt, or 14pt bold and above. The stricter AAA level is 7:1 and 4.5:1. Below 4.5, text becomes hard to read in a bright room or on a small screen. Enter two colors and the tool shows the ratio, whether it passes, and an auto-corrected color that clears the bar.'
        },
        {
          t: 'Why thumbnails need this most',
          b: 'YouTube and Reels thumbnails are seen at palm size. Low contrast makes the words vanish the moment the image shrinks, and the eye moves to a competitor. Over a photo, put text on a semi-transparent black panel or on the darkest part of the image in white; a thin outline around the letters is another reliable fix when the colors cannot change.'
        },
        {
          t: 'Color blindness and brightness',
          b: 'Pairs like red and green at similar lightness are nearly indistinguishable to color-blind viewers. The lightness gap matters as much as the hue difference. Checking with your screen brightness turned down gets closer to how people actually watch.'
        }
      ],
      faq: [
        { q: 'Should I aim for AA or AAA?', a: 'AA (4.5:1) is enough for ordinary posts; text-heavy card-news sets feel better near 7:1.' },
        { q: 'What does auto-correct change?', a: 'It adjusts the lightness of the text or background color to pass. If the brand color must stay, change only the background.' },
        { q: 'It passes but still reads poorly', a: 'The type may be too small or too light. Increase size and weight as well.' }
      ]
    }
  };

  G.pdf = {
    ko: {
      lead: '여러 PDF를 순서대로 합치거나, 필요한 페이지만 뽑아 새 파일로 만듭니다. 계약서·견적서·포트폴리오를 정리할 때 유용합니다.',
      sections: [
        {
          t: '합치기 전에 순서를 정하세요',
          b: '파일을 올린 순서대로 페이지가 이어집니다. 표지, 본문, 부록 순으로 미리 정하고 올리면 나중에 다시 합치는 수고를 줄일 수 있습니다. 합친 뒤에는 페이지 수와 첫·마지막 페이지를 확인해 누락이 없는지 보세요. 파일명은 결과를 구분하기 쉽게 직접 지정할 수 있습니다.'
        },
        {
          t: '페이지 추출 활용법',
          b: '긴 자료에서 필요한 페이지만 뽑아 보내면 상대방이 읽기 편합니다. 예를 들어 30페이지 제안서에서 요약 3장만 보내거나, 계약서에서 서명 페이지와 금액 페이지를 따로 정리할 수 있습니다. 페이지 번호는 1부터 시작하며, “1-3, 7, 10-12”처럼 범위로 지정할 수 있습니다.'
        },
        {
          t: '처리되지 않는 PDF',
          b: '암호가 걸린 PDF는 열 수 없습니다. 소유자 암호만 걸린 경우(복사·인쇄 제한)도 브라우저가 거부할 수 있으니, 원본 프로그램에서 암호를 해제한 뒤 사용하세요. 스캔한 PDF는 이미지 묶음이므로 글자를 검색하거나 편집할 수 없고, 페이지 합치기·추출만 가능합니다.'
        }
      ],
      faq: [
        { q: 'PDF가 서버로 올라가나요?', a: '아니요. 브라우저 안에서 처리되며 파일이 전송되지 않습니다.' },
        { q: '암호 걸린 PDF는 왜 안 열리나요?', a: '브라우저 보안 정책상 암호화된 문서를 열지 못합니다. 원본에서 암호를 해제해 주세요.' },
        { q: '스캔한 문서의 글자를 편집할 수 있나요?', a: '아니요. 이 툴은 페이지 단위 합치기·추출만 지원하며 OCR은 하지 않습니다.' }
      ]
    },
    en: {
      lead: 'Combine PDFs in your own order, or pull just the pages you need into a new file — useful for contracts, quotes and portfolios.',
      sections: [
        {
          t: 'Decide the order first',
          b: 'Pages follow the order in which you add files. Lining up cover, body and appendix before you start saves a second merge later. Afterwards, check the page count and the first and last pages to confirm nothing is missing, and give the output a name you will recognise.'
        },
        {
          t: 'Getting value from page extraction',
          b: 'Sending only the pages someone needs makes a document easier to read: three summary pages from a thirty-page proposal, or the signature and pricing pages of a contract. Pages are numbered from 1 and can be entered as ranges such as “1-3, 7, 10-12”.'
        },
        {
          t: 'When a PDF will not open',
          b: 'Password-protected PDFs cannot be read. Files with only an owner password — restrictions on copying or printing — may also be refused by the browser, so remove protection in the original application first. Scanned PDFs are collections of images, so you can merge or extract pages but not search or edit the text.'
        }
      ],
      faq: [
        { q: 'Is my PDF uploaded?', a: 'No. It is processed in your browser and never transmitted.' },
        { q: 'Why is a password-protected PDF refused?', a: 'Browser security rules prevent opening encrypted documents. Remove the password in the source file.' },
        { q: 'Can I edit text in a scanned document?', a: 'No. This tool merges and extracts pages only; it does not run OCR.' }
      ]
    }
  };

  G.qr = {
    ko: {
      lead: '링크나 글을 QR 코드로 만들어 PNG·SVG로 저장합니다. 만료도, 스캔 횟수 제한도, 워터마크도 없습니다.',
      sections: [
        {
          t: '인쇄용과 화면용은 다르게',
          b: '화면에 띄울 때는 512px면 충분하지만, 명함·전단·포스터처럼 인쇄할 때는 SVG나 1024px 이상을 쓰세요. SVG는 벡터라 확대해도 깨지지 않습니다. 인쇄물에서 코드가 너무 작으면 스캔이 어려우니, 최소 2cm 이상, 주변에 여백(quiet zone)을 넉넉히 두는 것이 좋습니다.'
        },
        {
          t: '색과 대비',
          b: 'QR은 밝은 배경에 어두운 코드가 기본입니다. 브랜드 컬러를 쓰더라도 대비가 충분해야 인식됩니다. 코드를 반투명하게 만들거나 배경 사진 위에 겹치는 것은 피하고, 스캔 테스트를 꼭 해 보세요. 오류 복원 수준을 높이면 일부가 가려져도 읽히지만, 코드가 복잡해져 오히려 인식이 어려울 수 있습니다. 중앙에 로고를 넣을 때는 H 수준을 권합니다.'
        },
        {
          t: '동적 QR이 아니라는 점',
          b: '이 툴이 만드는 QR은 입력한 주소를 그대로 담습니다. 나중에 링크를 바꾸고 싶다면 새 QR을 만들어 교체해야 합니다. 이미 인쇄한 코드의 목적지를 바꿔야 한다면, 중간에 짧은 링크 서비스를 두고 그 주소를 QR에 넣는 방법이 있습니다.'
        }
      ],
      faq: [
        { q: '스캔이 안 될 때는?', a: '코드와 배경의 대비를 높이고, 주변 여백을 넓히고, 크기를 키워 보세요. 인쇄본은 실제 휴대폰으로 테스트하세요.' },
        { q: '코드가 만료되나요?', a: '아니요. 사이트 서버를 거치지 않고 주소를 직접 담기 때문에 만료가 없습니다.' },
        { q: '로고를 넣어도 되나요?', a: '가능하지만 일부가 가려지므로 오류 복원을 H(30%)로 높이고 스캔 테스트를 해야 합니다.' }
      ]
    },
    en: {
      lead: 'Turn a link or a block of text into a QR code and save it as PNG or SVG — no expiry, no scan limit, no watermark.',
      sections: [
        {
          t: 'Print and screen need different settings',
          b: '512 pixels is plenty on screen, but for business cards, flyers and posters use SVG or at least 1024 pixels; SVG is vector and stays crisp at any size. On printed material, keep the code at least 2 cm across with a generous quiet zone around it, or phones will struggle.'
        },
        {
          t: 'Color and contrast',
          b: 'QR codes are designed dark-on-light. Brand colors are fine as long as contrast stays high. Avoid semi-transparent codes or placing one over a photo, and always test with a phone. A higher error-correction level lets part of the code be covered, but makes the pattern denser; if you put a logo in the middle, use level H.'
        },
        {
          t: 'These are static codes',
          b: 'The code contains the address you typed, so changing the destination means generating a new code. If printed codes must be re-pointable, put a short-link service in between and encode that address instead.'
        }
      ],
      faq: [
        { q: 'What if it will not scan?', a: 'Raise the contrast, widen the quiet zone and make it larger. Test printed copies with a real phone.' },
        { q: 'Does the code expire?', a: 'No. It carries the address directly without passing through a server, so it never expires.' },
        { q: 'Can I add a logo?', a: 'Yes, but part of the code is covered — use error correction H (30%) and test the scan.' }
      ]
    }
  };

  G.linebreak = {
    ko: {
      lead: '인스타그램은 연속된 빈 줄을 자동으로 줄여 버립니다. 보이지 않는 문자를 넣어 의도한 줄 간격을 유지하는 방법입니다.',
      sections: [
        {
          t: '왜 빈 줄이 사라지나',
          b: '인스타그램 캡션은 연속 개행을 하나로 합쳐 표시합니다. 그래서 문단을 나누려고 엔터를 두 번 눌러도 붙어 버립니다. 해결은 간단합니다. 빈 줄에 너비가 0인 문자(zero-width space)를 넣으면 인스타그램이 빈 줄로 인식하지 않고 그대로 남깁니다. 이 툴이 그 문자를 자동으로 넣어 줍니다.'
        },
        {
          t: '줄 끝 공백과 겹친 띄어쓰기 정리',
          b: '복사해 온 글에는 줄 끝 공백, 두 칸 이상의 띄어쓰기, 전각 공백이 섞여 있는 경우가 많습니다. 그대로 올리면 문단이 들쭉날쭉해 보입니다. 정리 기능은 이런 불필요한 공백을 한 칸으로 줄이고, 줄 끝의 invisible 문자를 제거해 깔끔한 문단을 만듭니다.'
        },
        {
          t: '스레드·X·블로그에서도',
          b: '스레드와 X는 빈 줄 처리가 인스타그램과 조금 다르고, 블로그 편집기는 HTML을 해석하므로 보이지 않는 문자가 오히려 문제를 일으킬 수 있습니다. 인스타·스레드용으로 만든 글은 그 플랫폼에만 쓰고, 블로그에는 원문 그대로 붙여 넣는 편이 안전합니다.'
        }
      ],
      faq: [
        { q: '보이지 않는 문자가 검색에 걸리나요?', a: '해시태그나 키워드에는 넣지 마세요. 문단 사이 빈 줄에만 쓰는 것이 좋습니다.' },
        { q: '인스타에서 여전히 붙어 보여요', a: '빈 줄마다 문자가 하나씩 들어가야 합니다. 툴의 결과를 그대로 복사해 붙여 넣었는지 확인하세요.' },
        { q: '다른 앱에서 깨져 보여요', a: '일부 앱은 이 문자를 네모로 표시합니다. 인스타·스레드 전용으로만 사용하세요.' }
      ]
    },
    en: {
      lead: 'Instagram collapses consecutive blank lines. This tool inserts an invisible character so the paragraph spacing you intended survives the post.',
      sections: [
        {
          t: 'Why blank lines vanish',
          b: 'Instagram captions merge runs of line breaks into one, so pressing enter twice to separate paragraphs leaves them stuck together. The fix is to place a zero-width space on the empty line: Instagram does not treat it as a blank line, and it stays. This tool inserts that character for you.'
        },
        {
          t: 'Trimming trailing spaces and double spacing',
          b: 'Pasted text often carries trailing spaces, double spaces and full-width spaces, which make paragraphs look ragged once posted. The cleanup pass collapses those to a single space and removes stray invisible characters at the end of lines.'
        },
        {
          t: 'Threads, X and blogs',
          b: 'Threads and X handle blank lines differently, and blog editors parse HTML, where invisible characters can cause trouble rather than help. Keep Instagram-formatted text for Instagram, and paste the original into a blog.'
        }
      ],
      faq: [
        { q: 'Will the invisible character affect search?', a: 'Do not put it in hashtags or keywords — use it only on blank lines between paragraphs.' },
        { q: 'It still looks stuck on Instagram', a: 'Every blank line needs its own character. Make sure you copied the tool’s output rather than the original.' },
        { q: 'It shows as a box in another app', a: 'Some apps render the character as a square. Use it for Instagram and Threads only.' }
      ]
    }
  };

  G.ig = {
    ko: {
      lead: '플랫폼마다 글자 수 제한이 달라, 한 곳에 맞춰 쓴 글을 다른 곳에 올리면 잘리거나 거부됩니다. 넣기 전에 한 번에 확인하세요.',
      sections: [
        {
          t: '플랫폼별 제한',
          b: '인스타그램 캡션은 2,200자, 해시태그는 게시물당 30개까지입니다. 스레드는 500자, X는 일반 계정 기준 280자, 틱톡 캡션은 2,200자, 유튜브 제목은 100자·설명은 5,000자입니다. 이 툴은 입력한 글을 각 플랫폼 기준으로 동시에 세어 주고, 초과하면 빨갛게 표시합니다.'
        },
        {
          t: '한글·이모지는 다르게 세어집니다',
          b: '플랫폼은 대부분 UTF-16 기준으로 글자 수를 셉니다. 한글은 한 글자에 1, 이모지는 2로 계산되는 경우가 많아, 같은 길이라도 이모지가 많으면 더 빨리 한도에 닿습니다. 링크도 실제 길이와 무관하게 일정 글자로 계산되는 경우가 있으니, 여유를 10~15% 남겨 두면 안전합니다.'
        },
        {
          t: '해시태그 전략',
          b: '해시태그는 많다고 항상 좋지 않습니다. 게시물과 직접 관련된 5~10개가 무관한 30개보다 도달에 유리한 경우가 많고, 관련 없는 인기 태그를 붙이면 스팸으로 보일 수 있습니다. 브랜드 태그 하나와 지역·주제 태그를 섞고, 나머지는 캡션 문장에 자연스럽게 녹이는 방식도 좋습니다.'
        }
      ],
      faq: [
        { q: '인스타 해시태그는 30개가 최대인가요?', a: '네, 게시물당 30개를 넘으면 업로드가 제한될 수 있습니다. 이 툴이 개수를 함께 세어 줍니다.' },
        { q: 'X는 280자인가요?', a: '일반 계정 기준입니다. 유료 구독 계정은 더 길게 쓸 수 있지만, 대부분의 시청자는 280자 기준으로 읽습니다.' },
        { q: '줄바꿈도 글자 수에 포함되나요?', a: '네, 개행도 문자로 계산됩니다. 문단이 많으면 실제 글자보다 길어집니다.' }
      ]
    },
    en: {
      lead: 'Each platform counts differently, so a caption written for one gets cut or rejected on another. Check every limit at once before you paste.',
      sections: [
        {
          t: 'The limits',
          b: 'Instagram allows 2,200 characters per caption and 30 hashtags per post. Threads allows 500, X allows 280 on a standard account, TikTok captions run to 2,200, and YouTube gives 100 characters for a title and 5,000 for a description. The counter measures your text against each platform at the same time and turns red when you go over.'
        },
        {
          t: 'Korean, emoji and links count differently',
          b: 'Most platforms count in UTF-16 units: a Korean syllable usually counts as one, an emoji often as two, so an emoji-heavy post hits the limit sooner than its visible length suggests. Links are sometimes charged a fixed length regardless of their real size. Leave 10–15% headroom to stay safe.'
        },
        {
          t: 'A hashtag strategy',
          b: 'More is not better. Five to ten hashtags tied directly to the post often reach further than thirty unrelated ones, and irrelevant popular tags can read as spam. Pair one brand tag with topic and local tags, and work the rest into the caption as sentences.'
        }
      ],
      faq: [
        { q: 'Is 30 the Instagram hashtag limit?', a: 'Yes — beyond 30 per post, uploads can be restricted. The counter tracks the number for you.' },
        { q: 'Is X still 280 characters?', a: 'On a standard account. Paid accounts can post longer, but most readers still see the 280-character version.' },
        { q: 'Do line breaks count?', a: 'Yes, each newline is a character, so a paragraph-heavy caption is longer than it looks.' }
      ]
    }
  };

  G.vault = {
    ko: {
      lead: '매번 새로 쓰는 해시태그 세트와 마무리 멘트를 묶음으로 저장해 두고, 클릭 한 번으로 복사합니다. 보관함은 이 브라우저에만 저장됩니다.',
      sections: [
        {
          t: '묶음을 어떻게 나누면 좋나',
          b: '주제별로 나누는 방식이 가장 실용적입니다. 예를 들어 “릴스 기본”, “여행”, “제품 리뷰”, “협찬 고지”처럼 목적이 분명한 묶음을 만들어 두면, 게시물 성격에 맞는 세트를 골라 붙이면 됩니다. 묶음마다 태그 개수가 표시되므로, 인스타그램 30개 한도를 넘지 않는지 바로 확인할 수 있습니다.'
        },
        {
          t: '멘트도 함께 저장하세요',
          b: '“저장해 두고 나중에 보세요”, “궁금한 점은 댓글로” 같은 마무리 문장은 매번 새로 쓰기 번거롭습니다. 협찬 고지 문구(“이 게시물은 ○○의 지원을 받아 제작했습니다”)처럼 정확한 문장이 필요한 경우에도 보관함이 유용합니다. 복사 형식은 줄바꿈과 띄어쓰기 중에서 고를 수 있습니다.'
        },
        {
          t: '백업과 주의점',
          b: '보관함은 서버가 아니라 브라우저의 localStorage에 저장됩니다. 브라우저 기록이나 사이트 데이터를 지우면 함께 사라지고, 다른 기기·다른 브라우저와 자동으로 동기화되지 않습니다. 중요한 세트는 메모 앱에 한 번 더 복사해 두세요. 공용 컴퓨터에서는 저장하지 않는 편이 안전합니다.'
        }
      ],
      faq: [
        { q: '다른 기기에서도 보이나요?', a: '아니요. 이 브라우저에만 저장됩니다. 기기를 바꾸면 다시 입력해야 합니다.' },
        { q: '저장한 묶음이 사라졌어요', a: '브라우저 데이터를 지웠거나 시크릿 모드에서 저장했을 수 있습니다. 중요한 내용은 따로 백업하세요.' },
        { q: '태그 개수를 왜 표시하나요?', a: '인스타그램은 게시물당 30개를 넘으면 제한될 수 있어, 붙이기 전에 개수를 확인하도록 돕습니다.' }
      ]
    },
    en: {
      lead: 'Save the hashtag sets and sign-off lines you retype every week as groups, then copy any group in one click. The vault stays in this browser.',
      sections: [
        {
          t: 'How to split your groups',
          b: 'Group by purpose: “Reels basics”, “Travel”, “Product review”, “Disclosure”. Each group shows how many tags it holds, so you can see at a glance whether it fits Instagram’s 30-tag ceiling. Copy format can be new lines or spaces, depending on where the text is going.'
        },
        {
          t: 'Store your phrases too',
          b: 'Lines like “Save this for later” or “Questions? Ask in the comments” are tedious to rewrite. The vault also helps when the wording must be exact, as with a paid-partnership disclosure. Copying a group takes one click.'
        },
        {
          t: 'Backup and caveats',
          b: 'The vault lives in browser localStorage, not on a server. Clearing history or site data removes it, and it does not sync between devices or browsers. Copy important sets into a notes app as a backup, and avoid saving on shared computers.'
        }
      ],
      faq: [
        { q: 'Can I see this on another device?', a: 'No. It is stored in this browser only; moving devices means entering it again.' },
        { q: 'My saved groups disappeared', a: 'Browser data may have been cleared, or it was saved in private mode. Keep a separate backup of anything important.' },
        { q: 'Why show the tag count?', a: 'Instagram can restrict posts over 30 hashtags, so the count helps you check before pasting.' }
      ]
    }
  };

  G.timing = {
    ko: {
      lead: '대본을 붙여넣으면 느림·보통·빠름 속도로 읽었을 때의 영상 길이와 필요한 컷 수를 계산합니다. 촬영 전에 분량을 정하는 데 쓰세요.',
      sections: [
        {
          t: '속도별 길이 읽기',
          b: '한국어 낭독은 보통 분당 300~350자 정도이고, 또박또박 말하면 250자, 빠르게 몰아가면 400자에 가깝습니다. 같은 대본도 속도에 따라 20~30% 차이가 나므로, 세 가지 값을 함께 보고 중간을 목표로 잡으세요. 숏폼은 15~60초가 가장 반응이 좋고, 60초를 넘으면 이탈이 늘어납니다.'
        },
        {
          t: '컷 수 계산',
          b: '컷 수는 영상 길이를 평균 컷 길이로 나눈 값입니다. 말하는 장면은 2~4초, 제품 클로즈업은 1~2초, 자막만 있는 설명 화면은 3~5초가 일반적입니다. 계산된 컷 수보다 20% 정도 더 찍어 두면 편집할 때 숨 쉴 공간이 생깁니다.'
        },
        {
          t: '대본을 다듬는 기준',
          b: '화면에 글자로 보여 줄 내용은 대본에서 빼도 됩니다. 반대로 숫자·고유명사·인용문은 말로만 전달하면 놓치기 쉬우니 자막으로 보강하세요. 첫 문장이 길면 이탈이 빨라지므로, 3초 안에 끝나는 훅으로 시작하는 것이 좋습니다.'
        }
      ],
      faq: [
        { q: '글자 수 기준이 맞나요?', a: '개인차가 큽니다. 내 목소리로 한 번 녹음해 실제 속도를 재 보면 계산이 훨씬 정확해집니다.' },
        { q: '숏폼은 몇 초가 좋나요?', a: '15~60초가 일반적이며, 내용이 짧게 끝난다면 억지로 늘리지 않는 편이 좋습니다.' },
        { q: '영어 대본도 되나요?', a: '됩니다. 다만 영어는 분당 단어 수 기준(약 130~160단어)이라 결과를 참고용으로만 쓰세요.' }
      ]
    },
    en: {
      lead: 'Paste a script to see its runtime at slow, normal and fast pace, plus how many shots that implies. Decide the length before you shoot.',
      sections: [
        {
          t: 'Reading the three speeds',
          b: 'Korean narration runs around 300–350 characters a minute, closer to 250 when spoken deliberately and 400 when rushed. The same script varies by 20–30%, so aim between the three numbers. Short-form performs best at 15–60 seconds; beyond a minute, drop-off grows.'
        },
        {
          t: 'Estimating shots',
          b: 'Shot count is runtime divided by average shot length. Talking heads run 2–4 seconds, product close-ups 1–2, text-only explainers 3–5. Shooting about 20% more than the number suggests leaves room to breathe in the edit.'
        },
        {
          t: 'What to cut from the script',
          b: 'Anything that will appear on screen as text can leave the spoken script. Numbers, proper nouns and quotations are easy to miss by ear, so reinforce them with captions. A long first sentence loses viewers fast — open with a hook that lands within three seconds.'
        }
      ],
      faq: [
        { q: 'Are the character rates reliable?', a: 'People vary a lot. Record one take in your own voice and measure it; the estimate gets much closer.' },
        { q: 'How long should a short be?', a: '15–60 seconds is typical. If the idea finishes sooner, do not stretch it.' },
        { q: 'Does it work for English scripts?', a: 'Yes, though English is measured in words per minute (roughly 130–160), so treat the result as a guide.' }
      ]
    }
  };

  G.subtitle = {
    ko: {
      lead: '자동 생성 자막이 0.3초만 어긋나도 말과 글자가 따로 놉니다. 전체 자막을 한 번에 밀고 당겨 싱크를 맞추세요.',
      sections: [
        {
          t: '싱크가 어긋나는 흔한 이유',
          b: '영상 앞부분을 잘라내면 자막은 그대로 남아 늦게 나옵니다. 반대로 인트로를 붙이면 자막이 먼저 나옵니다. 편집 프로그램에서 컷을 옮긴 뒤 자막 파일을 다시 내보내지 않았다면, 전체를 ±초 단위로 이동해 맞추는 것이 가장 빠른 해결입니다. 이 툴은 모든 큐의 시작·끝 시간을 같은 값으로 밀거나 당깁니다.'
        },
        {
          t: 'SRT와 VTT의 차이',
          b: 'SRT는 가장 널리 쓰이는 자막 형식이고, VTT는 웹 표준으로 브라우저·유튜브에서 잘 읽힙니다. 두 형식을 모두 읽고 저장할 수 있으므로, 편집 프로그램이 요구하는 형식으로 변환해 쓰면 됩니다. 시간 표기는 밀리초 단위까지 유지되며, 음수로 내려가면 0에 맞춰 잘라냅니다.'
        },
        {
          t: '대본만 뽑아 쓰기',
          b: '자막 파일에서 시간 코드와 번호를 제거하면 그대로 대본이 됩니다. 영상 설명란, 블로그 글, 쇼츠 대본으로 재활용할 때 유용합니다. 다만 자동 생성 자막은 오탈자가 많으므로, 게시 전에 문장을 한 번 읽어 보세요.'
        }
      ],
      faq: [
        { q: '몇 초까지 밀 수 있나요?', a: '소수점 단위로 조정할 수 있으며, 전체 자막에 같은 값이 적용됩니다. 특정 구간만 다르면 그 부분을 따로 잘라 두 번 조정하세요.' },
        { q: 'VTT를 SRT로 바꿀 수 있나요?', a: '네, 형식을 선택해 저장하면 됩니다. 반대 방향도 지원합니다.' },
        { q: '자막이 사라졌어요', a: '음수 시간이 0으로 잘렸을 수 있습니다. 이동 값을 줄여 다시 시도하세요.' }
      ]
    },
    en: {
      lead: 'Automatic captions that are off by 0.3 seconds read as out of sync. Shift the whole file at once instead of editing every cue.',
      sections: [
        {
          t: 'Why captions drift',
          b: 'Trimming the head of a video leaves captions late; adding an intro makes them early. If the subtitle file was not re-exported after the edit, shifting everything by a fixed amount is the quickest fix. This tool moves the start and end of every cue by the same value.'
        },
        {
          t: 'SRT and VTT',
          b: 'SRT is the most widely supported subtitle format; VTT is the web standard and reads well in browsers and on YouTube. Both can be opened and saved here, so convert to whatever your editor expects. Times are kept to the millisecond, and cues that would go negative are clamped to zero.'
        },
        {
          t: 'Reusing the text as a script',
          b: 'Strip the numbers and time codes and the subtitle file becomes a transcript, ready for a video description, a blog post or a Shorts script. Automatic captions carry plenty of typos, though, so read the text once before publishing.'
        }
      ],
      faq: [
        { q: 'How far can I shift?', a: 'Adjustments are fractional and apply to every cue. If one section differs, split it out and shift that part separately.' },
        { q: 'Can I convert VTT to SRT?', a: 'Yes — choose the output format. The reverse works too.' },
        { q: 'My subtitles disappeared', a: 'Negative times may have been clamped to zero. Reduce the shift and try again.' }
      ]
    }
  };
})();
