/* =========================================================
   CreatorKit tool guides — part 3 (tools 21–30)
   ========================================================= */
(function () {
  const G = (window.CT.guides = window.CT.guides || {});

  G.chapters = {
    ko: {
      lead: '메모처럼 적어 둔 타임스탬프를 유튜브 설명란에 붙여 넣을 수 있는 챕터 형식으로 정리합니다. 시간순 정렬과 규칙 검사까지 함께 합니다.',
      sections: [
        {
          t: '유튜브 챕터가 생기는 조건',
          b: '첫 타임스탬프가 반드시 0:00이어야 하고, 챕터가 세 개 이상이어야 하며, 각 챕터는 10초 이상이어야 합니다. 형식은 “0:00 시작”처럼 시각과 제목을 한 줄에 쓰고, 시각과 제목 사이는 공백으로 구분합니다. 이 조건을 하나라도 어기면 챕터가 표시되지 않습니다.'
        },
        {
          t: '챕터를 나누는 감각',
          b: '챕터는 “찾아보기 위한 목차”입니다. 시청자가 특정 정보를 다시 보고 싶을 때 눌러야 하는 지점마다 넣으세요. 10분 영상이면 5~8개, 30분이면 10~15개가 적당합니다. 너무 잘게 나누면 목차가 복잡해지고, 너무 크게 나누면 챕터의 의미가 없어집니다. 제목은 15자 안팎으로 짧게 쓰는 것이 모바일에서 잘 보입니다.'
        },
        {
          t: '정렬과 검사',
          b: '대충 적은 메모는 시간이 뒤섞여 있는 경우가 많습니다. 이 툴은 시간을 기준으로 자동 정렬하고, 0:00 누락·10초 미만 구간·중복 시각을 표시해 줍니다. 결과는 복사해 설명란 맨 위나 아래에 붙이면 됩니다. 설명란 맨 위에 두면 시청자가 가장 먼저 보게 됩니다.'
        }
      ],
      faq: [
        { q: '쇼츠에도 챕터를 쓸 수 있나요?', a: '쇼츠에서는 챕터가 표시되지 않습니다. 롱폼 영상 설명란에만 적용됩니다.' },
        { q: '챕터가 안 보여요', a: '0:00 시작, 3개 이상, 각 10초 이상 조건을 확인하세요. 하나라도 어긋나면 전체가 표시되지 않습니다.' },
        { q: '시간 형식은 어떻게 쓰나요?', a: '“1:05 제목”, 한 시간이 넘으면 “1:02:30 제목”처럼 씁니다. 시와 분은 콜론으로 구분합니다.' }
      ]
    },
    en: {
      lead: 'Turn rough timestamp notes into YouTube chapters you can paste into the description — sorted, validated and formatted.',
      sections: [
        {
          t: 'What makes chapters appear',
          b: 'The first timestamp must be 0:00, there must be at least three chapters, and each must run at least ten seconds. Write the time and title on one line, like “0:00 Intro”, separated by a space. Break any of these and YouTube shows no chapters at all.'
        },
        {
          t: 'How finely to split',
          b: 'Chapters are a table of contents for people looking something up. Add one at every point a viewer might want to jump back to. A ten-minute video takes five to eight; a thirty-minute one, ten to fifteen. Too many makes the list unwieldy, too few defeats the purpose. Keep titles to a dozen characters or so for mobile readability.'
        },
        {
          t: 'Sorting and checking',
          b: 'Hand-written notes usually have times out of order. The tool sorts by time and flags a missing 0:00, segments under ten seconds and duplicate times. Copy the result to the top or bottom of the description — the top is where viewers see it first.'
        }
      ],
      faq: [
        { q: 'Do Shorts support chapters?', a: 'No, chapters are not shown on Shorts. They apply to long-form descriptions only.' },
        { q: 'My chapters do not show up', a: 'Check for a 0:00 start, at least three chapters and ten seconds or more each. One failure hides them all.' },
        { q: 'What is the time format?', a: '“1:05 Title”, or “1:02:30 Title” past an hour, with colons between hours, minutes and seconds.' }
      ]
    }
  };

  G.titles = {
    ko: {
      lead: '제목 하나를 넣으면 Title Case, 대문자, 그리고 여섯 가지 후킹 문장으로 바꿔 줍니다. 유튜브 100자 제한도 바로 확인합니다.',
      sections: [
        {
          t: '후킹 패턴을 쓰는 법',
          b: '같은 내용도 “~하는 방법”, “~하면 생기는 일”, “~를 그만두세요”처럼 문장 구조를 바꾸면 클릭률이 달라집니다. 여섯 가지 패턴을 한 번에 만들어 비교해 보고, 가장 자연스러운 것을 고르세요. 억지스러운 제목은 초반 이탈을 부르므로, 내용과 맞지 않으면 버리는 것이 낫습니다.'
        },
        {
          t: '글자 수와 잘리는 지점',
          b: '유튜브 제목은 100자까지 가능하지만, 모바일에서는 40~50자 정도에서 잘립니다. 핵심 단어를 앞쪽에 두고, 뒤쪽은 보충 설명으로 채우세요. 검색을 노린다면 사람들이 실제로 검색하는 단어를 앞에 두는 것이 유리합니다.'
        },
        {
          t: '한국어와 Title Case',
          b: 'Title Case는 영어 제목에서 각 단어의 첫 글자를 대문자로 쓰는 규칙이라, 한국어 제목에는 효과가 없습니다. 영어 채널을 함께 운영하거나 해외 시청자를 노린다면 유용하고, 한국어 제목은 띄어쓰기와 문장 부호를 정리하는 용도로 쓰세요.'
        }
      ],
      faq: [
        { q: '클릭베이트는 괜찮나요?', a: '내용과 다른 제목은 정책 위반이나 신뢰 하락으로 이어집니다. 호기심은 자극하되 내용으로 답해야 합니다.' },
        { q: '설명란 첫 줄도 바꿀 수 있나요?', a: '이 툴은 제목용입니다. 설명란 문구는 직접 작성하는 것이 좋습니다.' },
        { q: '해시태그도 만들어 주나요?', a: '아니요. 해시태그는 카운터와 보관함 툴을 사용하세요.' }
      ]
    },
    en: {
      lead: 'One title becomes Title Case, uppercase and six hook patterns — with the YouTube 100-character limit checked as you type.',
      sections: [
        {
          t: 'Using hook patterns',
          b: 'The same idea framed as “how to”, “what happens when” or “stop doing this” changes click-through. Generate all six and pick the one that reads naturally. A title that exaggerates beyond the content costs you viewers in the first seconds, so discard the ones that do not fit.'
        },
        {
          t: 'Length and truncation',
          b: 'YouTube allows 100 characters, but mobile cuts the title around 40–50. Put the key words first and use the tail for supporting detail. If search traffic matters, lead with the words people actually type.'
        },
        {
          t: 'Korean and Title Case',
          b: 'Title Case capitalizes each English word, so it does nothing for Korean titles. It helps on English channels or when targeting overseas viewers; for Korean, use the other patterns to tidy spacing and punctuation instead.'
        }
      ],
      faq: [
        { q: 'Is clickbait acceptable?', a: 'A title that misrepresents the content hurts trust and can break platform rules. Create curiosity, then answer it.' },
        { q: 'Does it write the description line too?', a: 'This tool is for titles. Write the description opening yourself.' },
        { q: 'Will it make hashtags?', a: 'No. Use the counter and vault tools for hashtags.' }
      ]
    }
  };

  G.utm = {
    ko: {
      lead: '어느 채널에서 들어온 방문인지 GA4에서 구분되게 링크에 표시를 붙입니다. 채널 프리셋과 최근 기록을 함께 제공합니다.',
      sections: [
        {
          t: '세 가지 값만 이해하면 됩니다',
          b: 'utm_source는 유입원(instagram, naver, newsletter), utm_medium은 방식(social, email, cpc), utm_campaign은 캠페인 이름(2026-12-launch)입니다. 이 세 개를 일관되게 쓰면 GA4 보고서에서 채널별 성과가 깔끔하게 나뉩니다. utm_content는 같은 캠페인 안에서 소재 A/B를 구분할 때, utm_term은 검색 광고 키워드를 표시할 때 씁니다.'
        },
        {
          t: '일관성이 전부입니다',
          b: 'source를 어떤 날은 “Instagram”, 어떤 날은 “insta”로 쓰면 GA4가 서로 다른 채널로 인식합니다. 소문자와 하이픈으로 통일하는 규칙을 정해 두세요. 이미 물음표가 붙은 링크에 UTM을 추가할 때는 &로 이어야 하며, 이 툴이 자동으로 처리합니다.'
        },
        {
          t: '줄이지 말고 그대로 쓰기',
          b: 'UTM이 붙은 링크를 짧은 주소로 줄이면 일부 서비스에서 파라미터가 사라질 수 있습니다. 짧게 보여야 한다면 리다이렉트 방식이 아니라 원본 링크를 유지하는 단축 서비스를 쓰세요. 최근 만든 링크는 이 브라우저에 저장되어 다시 꺼내 쓸 수 있습니다.'
        }
      ],
      faq: [
        { q: 'UTM 링크가 GA4에 안 보여요', a: '보고서 반영에 몇 시간이 걸릴 수 있고, 필터나 동의 설정에 따라 수집되지 않을 수도 있습니다. 링크를 새로 열어 테스트해 보세요.' },
        { q: '인스타 프로필 링크에도 붙이나요?', a: '붙일 수 있지만, 프로필 링크는 한 번만 설정되므로 캠페인마다 링크를 바꾸기 어렵습니다. 링크 인 바이오 페이지에 UTM을 붙이는 방법이 낫습니다.' },
        { q: '한글 캠페인 이름도 되나요?', a: '동작하지만 인코딩되어 길어집니다. 영문 소문자와 하이픈을 권합니다.' }
      ]
    },
    en: {
      lead: 'Tag links so GA4 can tell which channel sent each visit, with channel presets and a short history of what you built.',
      sections: [
        {
          t: 'Three values do most of the work',
          b: 'utm_source is where the visit came from (instagram, naver, newsletter), utm_medium is how (social, email, cpc) and utm_campaign is the campaign name (2026-12-launch). Used consistently, these three split performance cleanly in GA4 reports. utm_content distinguishes creative A/B inside one campaign, and utm_term records paid-search keywords.'
        },
        {
          t: 'Consistency is everything',
          b: 'Writing “Instagram” one day and “insta” the next makes GA4 treat them as separate channels. Settle on lowercase with hyphens. When a link already has a query string, a UTM tag must be joined with & — the builder handles that for you.'
        },
        {
          t: 'Do not shorten the result',
          b: 'Running a tagged link through a shortener can drop parameters. If it must look short, use a shortener that keeps the original URL rather than masking it behind a redirect. Recent links are saved in this browser so you can reuse them.'
        }
      ],
      faq: [
        { q: 'My UTM link does not appear in GA4', a: 'Reports can lag by hours, and collection may be blocked by filters or consent settings. Open the link fresh and test.' },
        { q: 'Can I tag my Instagram bio link?', a: 'You can, but a bio link is set once, so switching per campaign is awkward. Tagging links inside a link-in-bio page works better.' },
        { q: 'Can campaign names be Korean?', a: 'They work but get encoded and long. Lowercase English with hyphens is safer.' }
      ]
    }
  };

  G.linkbio = {
    ko: {
      lead: '프로필에 하나만 넣을 수 있는 링크 자리에, 여러 링크를 모은 모바일 카드를 만듭니다. 미리보기 그대로 HTML 파일로 받아 어디든 올릴 수 있습니다.',
      sections: [
        {
          t: '링크를 고르는 순서',
          b: '방문자가 가장 많이 눌러야 하는 링크를 맨 위에 두세요. 최근 영상, 대표 상품, 협업 문의, 뉴스레터 순으로 정리하는 경우가 많습니다. 링크가 열 개를 넘으면 아무도 끝까지 보지 않으므로, 4~6개로 줄이고 나머지는 페이지 안의 페이지로 묶으세요.'
        },
        {
          t: '모바일에서의 모양',
          b: '카드는 세로 화면을 기준으로 만들어집니다. 버튼 높이와 글자 크기가 작으면 손가락으로 누르기 어려우니, 버튼은 충분히 크게, 설명은 한 줄로 짧게 쓰세요. 프로필 사진과 이름, 한 줄 소개를 넣으면 신뢰가 생깁니다.'
        },
        {
          t: 'HTML로 받아 호스팅하기',
          b: '결과는 단일 HTML 파일이라 GitHub Pages, Netlify, Vercel 같은 정적 호스팅에 올리면 바로 공개됩니다. 이미 운영 중인 사이트의 하위 경로에 두어도 됩니다. 공개 주소에는 이름·전화번호 같은 개인정보를 넣지 말고, 필요한 연락은 이메일이나 폼 링크로 받으세요.'
        }
      ],
      faq: [
        { q: '인스타그램과 자동으로 연동되나요?', a: '아니요. 링크와 문구를 직접 입력하고, 완성된 HTML을 직접 호스팅해야 합니다.' },
        { q: '도메인 없이도 되나요?', a: '됩니다. GitHub Pages 같은 무료 정적 호스팅에 올리면 주소가 발급됩니다.' },
        { q: '방문자 수를 볼 수 있나요?', a: '페이지 자체에는 분석 기능이 없습니다. GA4 태그를 넣거나 호스팅 서비스의 통계를 사용하세요.' }
      ]
    },
    en: {
      lead: 'Build a mobile card that gathers all your links behind the single URL your profile allows — previewed live and exported as HTML you can host anywhere.',
      sections: [
        {
          t: 'Ordering the links',
          b: 'Put the link you most want pressed at the top: latest video, main product, collaboration enquiries, newsletter. Past ten links nobody reads to the end, so trim to four to six and group the rest on an inner page.'
        },
        {
          t: 'How it looks on a phone',
          b: 'The card is designed for a vertical screen. Small buttons and small type are hard to tap, so keep buttons generous and descriptions to one line. A profile image, a name and a one-line intro make the page feel trustworthy.'
        },
        {
          t: 'Exporting and hosting',
          b: 'The output is a single HTML file that goes live on any static host — GitHub Pages, Netlify, Vercel — or under a subfolder of a site you already run. Keep names and phone numbers off the public page; take contact through email or a form link instead.'
        }
      ],
      faq: [
        { q: 'Does it connect to Instagram?', a: 'No. You enter the links and text, then host the finished HTML yourself.' },
        { q: 'Do I need a domain?', a: 'No. Free static hosting such as GitHub Pages provides an address.' },
        { q: 'Can I see visitor counts?', a: 'The page has no analytics of its own. Add a GA4 tag or use your host’s statistics.' }
      ]
    }
  };

  G.er = {
    ko: {
      lead: '팔로워·조회수·좋아요·댓글을 넣으면 참여율과 예상 협찬 단가를 계산합니다. 브랜드와 협상하기 전에 내 기준을 잡아 두세요.',
      sections: [
        {
          t: '참여율이 말해 주는 것',
          b: '팔로워 기준 참여율은 (좋아요+댓글)÷팔로워×100입니다. 팔로워가 많아도 조회가 적으면 이 값이 낮게 나오고, 규모가 작아도 충성도가 높으면 높게 나옵니다. 조회 기준 참여율은 실제로 본 사람 중 얼마나 반응했는지를 보여 주므로, 두 값을 함께 보는 것이 정확합니다. 업계에서는 1~3%를 보통, 6% 이상을 상위권으로 보는 경우가 많지만 플랫폼과 분야에 따라 크게 다릅니다.'
        },
        {
          t: '단가는 어떻게 계산되나',
          b: '조회 기반(CPM)은 1,000회 노출당 브랜드가 지불하는 금액을 기준으로 하고, 참여 기반(CPE)은 반응 1건당 단가로 계산합니다. 실제 협상에서는 독점 여부, 제작 난이도, 사용 기간, 2차 활용 범위가 가격을 크게 바꿉니다. 계산 결과는 “출발선”으로 쓰고, 촬영·편집 공수를 더해 최종 견적을 만드세요.'
        },
        {
          t: '협상할 때 챙길 것',
          b: '단가만 말하지 말고 도달·저장·공유 같은 근거를 함께 제시하세요. 광고 표시 의무(대가성 문구)를 계약에 명시하고, 수정 횟수와 납기, 2차 사용 기간도 문서로 남기는 것이 안전합니다. 계산 요약은 복사해 제안서에 붙일 수 있습니다.'
        }
      ],
      faq: [
        { q: '참여율 몇 %가 좋은가요?', a: '플랫폼마다 다르지만 팔로워 기준 3% 이상이면 안정적, 6% 이상이면 상위권으로 보는 경우가 많습니다.' },
        { q: '팔로워가 적으면 단가가 낮나요?', a: '조회와 참여가 높다면 팔로워 수보다 유리하게 협상할 수 있습니다. 조회 기반 계산을 함께 제시하세요.' },
        { q: '원화로도 보이나요?', a: '네, 환율을 입력하면 달러와 원화를 함께 보여 줍니다.' }
      ]
    },
    en: {
      lead: 'Enter followers, views, likes and comments to get engagement rate and an estimated sponsorship rate — your own baseline before you negotiate.',
      sections: [
        {
          t: 'What engagement rate tells you',
          b: 'ER by followers is (likes + comments) ÷ followers × 100. A large following with low views scores low; a small, loyal audience scores high. ER by reach shows how many of the people who actually saw the post responded, so read both together. Industry shorthand often treats 1–3% as average and 6% or more as strong, but it varies widely by platform and niche.'
        },
        {
          t: 'How the rate is built',
          b: 'The view-based method starts from what a brand pays per thousand impressions (CPM); the engagement-based method prices each reaction (CPE). In a real negotiation, exclusivity, production effort, license period and secondary usage rights move the number far more than follower count. Treat the output as a floor and add your shooting and editing time.'
        },
        {
          t: 'What to bring to the negotiation',
          b: 'Rather than quoting a number, support it with reach, saves and shares. Put the paid-partnership disclosure requirement in the agreement, and record revision rounds, delivery dates and secondary usage terms in writing. The summary copies straight into a proposal.'
        }
      ],
      faq: [
        { q: 'What engagement rate is good?', a: 'It varies by platform, but 3% or more by followers is usually solid and 6% or more is strong.' },
        { q: 'Does a small following mean a low rate?', a: 'If views and engagement are high you can argue above your follower count. Show the view-based figure too.' },
        { q: 'Can I see it in won?', a: 'Yes — enter an exchange rate and both dollars and won are shown.' }
      ]
    }
  };

  G.rpm = {
    ko: {
      lead: '조회수와 RPM으로 월·연 예상 수익을 계산합니다. 롱폼과 쇼츠를 따로 넣어 어느 쪽이 실제로 돈이 되는지 비교하세요.',
      sections: [
        {
          t: 'RPM과 CPM은 다릅니다',
          b: 'CPM은 광고주가 1,000회 노출에 지불하는 금액이고, RPM은 유튜브 몫을 떼고 크리에이터에게 실제로 남는 1,000회당 수익입니다. 여기에 멤버십·슈퍼챗 같은 광고 외 수익이 일부 섞이기도 합니다. 그래서 CPM이 높아도 RPM은 그보다 낮은 것이 정상입니다.'
        },
        {
          t: '쇼츠는 왜 단가가 낮나',
          b: '쇼츠는 광고가 영상 사이가 아니라 피드에 섞여 붙고, 조회 한 건이 짧게 끝나기 때문에 1,000회당 수익이 롱폼보다 크게 낮습니다. 조회수가 수십 배라도 수익은 비슷하거나 적을 수 있습니다. 두 값을 나란히 넣어 보면 채널 전략을 정하는 데 도움이 됩니다.'
        },
        {
          t: '숫자를 믿기 전에',
          b: 'RPM은 시청자 국가, 주제, 광고주 수요, 시즌에 따라 크게 달라집니다. 계산기는 참고용이며, 실제 수익은 유튜브 스튜디오의 수익 분석에서 확인해야 합니다. 세금과 환율도 별도로 고려하세요.'
        }
      ],
      faq: [
        { q: 'RPM은 어디서 확인하나요?', a: '유튜브 스튜디오의 수익 분석에서 채널 평균 RPM을 볼 수 있습니다. 최근 28일 값을 넣으면 가장 현실적입니다.' },
        { q: '쇼츠만으로 수익이 되나요?', a: '가능하지만 단가가 낮아 조회수가 매우 커야 의미 있는 금액이 됩니다. 협찬·제품 판매와 함께 보는 것이 현실적입니다.' },
        { q: '세금도 계산하나요?', a: '아니요. 이 툴은 세전 추정치입니다. 세금과 수수료는 별도로 계산하세요.' }
      ]
    },
    en: {
      lead: 'Estimate monthly and yearly earnings from views and RPM, with long-form and Shorts entered separately so you can see which actually pays.',
      sections: [
        {
          t: 'RPM is not CPM',
          b: 'CPM is what an advertiser pays per thousand impressions; RPM is what reaches the creator per thousand views after YouTube’s share, sometimes blended with non-ad revenue such as memberships and Super Chat. A high CPM with a lower RPM is normal.'
        },
        {
          t: 'Why Shorts pay less',
          b: 'Shorts ads sit in the feed rather than between videos, and each view is brief, so revenue per thousand views is much lower than long-form. Even with many times the views, the money can be similar or less. Entering both side by side makes the trade-off clear.'
        },
        {
          t: 'Before you trust the number',
          b: 'RPM swings with audience country, topic, advertiser demand and season. This is an estimate; check YouTube Studio’s revenue analytics for the real figure, and account for tax and exchange rates separately.'
        }
      ],
      faq: [
        { q: 'Where do I find my RPM?', a: 'YouTube Studio’s revenue analytics shows channel-average RPM. The last 28 days is the most realistic input.' },
        { q: 'Can Shorts alone be profitable?', a: 'It is possible, but at low rates it takes enormous view counts. Pairing Shorts with sponsorships or product sales is more realistic.' },
        { q: 'Does it include tax?', a: 'No — the estimate is pre-tax. Calculate tax and fees separately.' }
      ]
    }
  };

  G.fx = {
    ko: {
      lead: '해외 결제 전에 실제 청구액을 미리 확인합니다. 환율과 카드 수수료, 직구 관세·부가세까지 한 화면에서 계산하세요.',
      sections: [
        {
          t: '카드 청구액이 표시 가격과 다른 이유',
          b: '해외 결제는 ① 결제 시점의 기준 환율, ② 카드사가 적용하는 환전 수수료(보통 1~2%), ③ 해외 이용 수수료가 더해져 청구됩니다. 결제일과 청구일의 환율이 달라 환차가 생기기도 합니다. 이 툴에서 환율과 수수료를 직접 넣어 보면, 광고에 보이는 달러 가격이 실제로 얼마인지 감이 잡힙니다.'
        },
        {
          t: '직구 관세와 부가세',
          b: '목록통관 기준은 미국에서 보낸 물품이 200달러, 그 외 국가는 150달러 이하일 때 면세입니다. 이를 넘으면 상품 가격과 배송비를 합한 금액에 관세율을 적용하고, 여기에 부가세 10%가 더해집니다. 관세율은 품목마다 달라서 정확한 값은 관세청에서 확인해야 하며, 이 계산기는 대략적인 예산을 잡는 용도입니다.'
        },
        {
          t: '환율을 직접 고쳐 쓰기',
          b: '기본 환율은 참고용이므로, 결제 직전 카드사 고시 환율에 가깝게 수정해 쓰세요. 수정한 값은 이 브라우저에 저장되어 다음 방문에도 유지됩니다. 여행 중이라면 현지 통화로 결제할 때와 원화로 결제할 때의 차이를 비교해 보는 것도 도움이 됩니다.'
        }
      ],
      faq: [
        { q: '면세 한도는 얼마인가요?', a: '미국발 200달러, 그 외 국가 150달러입니다. 정책이 바뀔 수 있으니 결제 전 관세청 안내를 확인하세요.' },
        { q: '관세율은 어떻게 알나요?', a: '품목별로 다릅니다. 관세청 유니패스에서 상품명으로 조회하거나, 판매처의 안내를 참고하세요.' },
        { q: '카드 수수료는 얼마로 넣나요?', a: '카드사마다 다르지만 보통 1~2%입니다. 내 카드의 해외 이용 수수료를 확인해 입력하세요.' }
      ]
    },
    en: {
      lead: 'See what a foreign purchase will really cost: exchange rate, card fee, and import duty and VAT on a single screen.',
      sections: [
        {
          t: 'Why the card charge differs from the listed price',
          b: 'An overseas payment combines the reference rate at the time of purchase, the card issuer’s conversion fee (usually 1–2%) and an overseas usage fee. The rate on the settlement date can differ again. Entering a rate and fee here turns a dollar price in an ad into a number you can budget for.'
        },
        {
          t: 'Import duty and VAT',
          b: 'Korea’s de minimis is 200 USD for goods shipped from the United States and 150 USD from elsewhere. Above that, duty applies to the item price plus shipping, and 10% VAT is added on top. Duty rates depend on the category, so confirm the exact figure with Korea Customs; this calculator is for rough budgeting.'
        },
        {
          t: 'Editing the rate',
          b: 'The default rates are a reference, so adjust them to match your card issuer’s rate before you pay. Edited values are saved in this browser for next time. While travelling, comparing payment in local currency against payment in won is also worth doing.'
        }
      ],
      faq: [
        { q: 'What is the duty-free limit?', a: '200 USD from the US and 150 USD from other countries. Rules can change, so check Korea Customs before paying.' },
        { q: 'How do I find the duty rate?', a: 'It depends on the product category. Look it up by product name on the Korea Customs UNIPASS service, or check the seller’s guidance.' },
        { q: 'What card fee should I enter?', a: 'It varies by issuer, typically 1–2%. Check your card’s overseas fee and enter that.' }
      ]
    }
  };

  G.fancy = {
    ko: {
      lead: '프로필이나 캡션에 쓸 굵은 글씨, 필기체, 동그라미 글자를 만듭니다. 유니코드 문자라 이미지가 아니라 텍스트로 붙여 넣을 수 있습니다.',
      sections: [
        {
          t: '어디에 쓰면 좋은가',
          b: '프로필 이름, 하이라이트 제목, 캡션의 소제목처럼 짧은 강조에 어울립니다. 긴 문장에 쓰면 읽기 피로가 커지고, 일부 앱에서는 글자가 깨져 보입니다. 브랜드 이름이나 핵심 키워드 한두 단어에만 쓰는 것이 가장 안전합니다.'
        },
        {
          t: '검색과 접근성 주의',
          b: '이 글자들은 일반 알파벳이 아니라 별도의 유니코드 문자라, 검색으로 찾아지지 않고 화면 읽기 프로그램이 제대로 읽지 못합니다. 해시태그나 계정 아이디에 쓰면 검색 노출이 사라지므로 절대 피하세요. 시각적 장식이지 정보 전달 수단이 아니라는 점을 기억하면 됩니다.'
        },
        {
          t: '복사해서 쓰기',
          b: '원하는 스타일을 클릭하면 클립보드에 복사됩니다. 붙여 넣은 뒤 글자가 네모로 보이면 해당 앱의 폰트가 그 문자를 지원하지 않는 것이니, 다른 스타일로 바꾸세요. 같은 문장을 여러 스타일로 만들어 두고 상황에 맞게 골라 쓰면 편합니다.'
        }
      ],
      faq: [
        { q: '해시태그에 써도 되나요?', a: '안 됩니다. 검색에 잡히지 않고 스팸으로 보일 수 있습니다.' },
        { q: '일부 기기에서 네모로 보여요', a: '해당 문자의 폰트 지원이 없는 경우입니다. 더 흔한 스타일로 바꾸세요.' },
        { q: '원문으로 되돌릴 수 있나요?', a: '이 툴은 변환만 합니다. 원문을 따로 보관하고 필요할 때 다시 복사하세요.' }
      ]
    },
    en: {
      lead: 'Make bold, script and circled text for profiles and captions — real Unicode characters you can paste as text, not an image.',
      sections: [
        {
          t: 'Where it works',
          b: 'Short emphasis: a profile name, a highlight title, a caption subhead. Long passages in these styles are tiring to read, and some apps render them poorly. Keep it to a word or two of a brand name or key phrase.'
        },
        {
          t: 'Search and accessibility',
          b: 'These are separate Unicode characters, not ordinary letters, so search engines and screen readers do not treat them as text. Never use them in hashtags or handles, where they would remove you from search. Treat them as decoration, not as a way to carry information.'
        },
        {
          t: 'Copy and paste',
          b: 'Click a style to copy it. If it pastes as empty boxes, that app’s font does not include the characters — choose another style. Keeping a few versions of the same phrase ready makes it easy to match the context.'
        }
      ],
      faq: [
        { q: 'Can I use these in hashtags?', a: 'No. They will not be searchable and can look like spam.' },
        { q: 'It shows as boxes on some devices', a: 'That font lacks the characters. Switch to a more common style.' },
        { q: 'Can I convert back to plain text?', a: 'This tool only converts forward. Keep the original and copy it when needed.' }
      ]
    }
  };

  G.raffle = {
    ko: {
      lead: '댓글 참여자 명단을 붙여넣으면 중복을 걸러 공정하게 추첨합니다. 결과를 복사해 바로 공지할 수 있습니다.',
      sections: [
        {
          t: '공정한 추첨을 위해',
          b: '추첨은 암호학적 난수로 순서를 섞기 때문에 사람이 결과를 예측하거나 조작할 수 없습니다. 명단은 서버로 전송되지 않고 브라우저 안에서만 처리됩니다. 추첨 전에 중복 제거를 켜면 같은 사람이 여러 번 응모한 경우 한 번만 계산되어 공정성이 높아집니다.'
        },
        {
          t: '이벤트를 공지할 때',
          b: '인스타그램·유튜브 등 플랫폼은 추첨 이벤트가 해당 플랫폼과 무관하며 후원받지 않았음을 명시하도록 권장합니다. “이 이벤트는 인스타그램과 무관합니다” 같은 문구를 게시물에 넣으세요. 당첨자 발표 방법과 기한, 경품 수령 방법도 미리 공지하면 분쟁을 줄일 수 있습니다.'
        },
        {
          t: '응모 조건 정리',
          b: '좋아요·저장·댓글·팔로우 중 무엇을 조건으로 했는지 명확히 적고, 중복 댓글 허용 여부도 밝히세요. 당첨자에게는 개인정보를 공개 댓글로 받지 말고 DM이나 별도 폼으로 받는 것이 안전합니다. 주소를 받아야 한다면 수령 후 삭제하겠다는 안내를 함께 하세요.'
        }
      ],
      faq: [
        { q: '추첨 결과를 조작할 수 있나요?', a: '난수 기반이라 결과를 미리 알 수 없고, 같은 명단이라도 매번 순서가 달라집니다.' },
        { q: '몇 명까지 추첨할 수 있나요?', a: '명단 크기와 무관하게 원하는 인원수를 지정할 수 있습니다.' },
        { q: '당첨자에게 개인정보를 받아도 되나요?', a: '공개 댓글로는 받지 말고 DM·폼을 이용하세요. 수집 목적과 보관 기간을 안내해야 합니다.' }
      ]
    },
    en: {
      lead: 'Paste your comment entries and draw fairly with duplicates removed — then copy the winners straight into your announcement.',
      sections: [
        {
          t: 'Keeping the draw fair',
          b: 'Entries are shuffled with cryptographic randomness, so nobody can predict or steer the result, and the list never leaves your browser. Turning on duplicate removal counts each person once, which matters when people enter more than once.'
        },
        {
          t: 'Announcing the winner',
          b: 'Platforms such as Instagram and YouTube ask that you state the promotion is not sponsored or endorsed by them. Add a line like “This giveaway is not affiliated with Instagram.” Publishing the draw date, how winners are announced and how prizes are claimed prevents most disputes.'
        },
        {
          t: 'Clear entry rules',
          b: 'Say whether likes, saves, comments or follows are required, and whether repeated comments count. Never collect a winner’s personal details in a public comment — use DM or a form and state why you need the data and how long you will keep it.'
        }
      ],
      faq: [
        { q: 'Can the result be rigged?', a: 'The shuffle is random, so the outcome cannot be known in advance, and the same list produces a different order each time.' },
        { q: 'How many winners can I draw?', a: 'Any number you choose, regardless of the list size.' },
        { q: 'Should I collect winner details?', a: 'Not in public comments. Use DM or a form, and explain the purpose and retention period.' }
      ]
    }
  };

  G.og = {
    ko: {
      lead: '링크를 카톡·X·스레드에 붙였을 때 어떻게 보일지 미리 확인하고, 필요한 메타태그를 복사합니다. 공유 화면이 곧 첫인상입니다.',
      sections: [
        {
          t: 'OG 태그의 기본',
          b: 'og:title은 제목, og:description은 두 줄 설명, og:image는 미리보기 이미지입니다. 카카오톡과 X는 이미지가 없으면 링크만 덩그러니 보여 주므로, 1200×630px 비율의 이미지를 준비하는 것이 좋습니다. 이미지 주소는 상대 경로가 아니라 https로 시작하는 절대 주소여야 다른 사람에게 공유했을 때도 보입니다.'
        },
        {
          t: '미리보기가 바뀌지 않을 때',
          b: '한 번 공유한 링크는 플랫폼이 캐시에 저장합니다. 태그를 고쳐도 예전 이미지가 계속 보인다면, 카카오는 카카오 디벨로퍼스의 캐시 삭제 도구, X는 포스트 미리보기 갱신, 페이스북은 공유 디버거를 사용해 캐시를 비워야 합니다. 주소에 임시 파라미터를 붙여 새 링크로 테스트하는 방법도 있습니다.'
        },
        {
          t: '블로그·사이트에 붙이기',
          b: '생성된 태그를 페이지의 head 안에 넣으면 됩니다. 네이버 블로그처럼 태그를 직접 수정할 수 없는 플랫폼에서는 대표 이미지와 제목을 플랫폼 설정에서 지정해야 합니다. 태그를 붙인 뒤에는 실제로 링크를 공유해 미리보기를 확인하세요.'
        }
      ],
      faq: [
        { q: '이미지가 안 보여요', a: '절대 주소인지, https인지, 크기가 1200×630에 가까운지 확인하세요. 캐시가 남아 있을 수도 있습니다.' },
        { q: '태그를 어디에 넣나요?', a: 'HTML 문서의 <head> 안에 넣습니다. 블로그 플랫폼은 대표 이미지 설정을 사용하세요.' },
        { q: '여러 장 중 하나를 고를 수 있나요?', a: 'og:image는 하나만 지정하는 것이 일반적입니다. 나머지는 twitter:image 같은 보조 태그로 둘 수 있습니다.' }
      ]
    },
    en: {
      lead: 'Preview how a link appears in KakaoTalk, X and Threads, and copy the meta tags that make it look that way. The share card is the first impression.',
      sections: [
        {
          t: 'The basics of OG tags',
          b: 'og:title is the headline, og:description the two-line summary, og:image the preview picture. KakaoTalk and X show a bare link when no image is set, so prepare a 1200×630 image. The image URL must be absolute and start with https, or it breaks when someone else shares the link.'
        },
        {
          t: 'When the preview will not update',
          b: 'Once a link has been shared, platforms cache it. If an old image persists after you change the tags, clear the cache with Kakao’s developer cache tool, X’s card validator, or Facebook’s sharing debugger. Adding a temporary parameter to the URL is another way to test a fresh link.'
        },
        {
          t: 'Adding the tags to a site',
          b: 'Paste the generated tags inside the page’s head element. On platforms where you cannot edit the head, such as Naver Blog, set the representative image and title in the platform’s own settings, then share the link to check the result.'
        }
      ],
      faq: [
        { q: 'The image does not show', a: 'Check that it is an absolute https URL close to 1200×630. A cached preview may also be in the way.' },
        { q: 'Where do the tags go?', a: 'Inside the HTML document’s head. Blog platforms use their own representative-image setting.' },
        { q: 'Can I specify several images?', a: 'One og:image is the norm; extras can go in supporting tags such as twitter:image.' }
      ]
    }
  };
})();
