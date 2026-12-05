/* =========================================================
   CreatorKit tool guides — part 1 (tools 01–10)
   Each tool gets a short lead, 2–3 reading sections and a FAQ
   in both Korean and English. Content is the long-form text
   that sits under the tool so the page is useful, not just UI.
   ========================================================= */
(function () {
  const G = (window.CT.guides = window.CT.guides || {});

  G.crop = {
    ko: {
      lead: '릴스·피드·썸네일 규격이 제각각이라 사진을 올릴 때마다 잘리는 위치가 달라집니다. 이 툴은 여러 장을 정해진 비율로 한 번에 맞춰 그 문제를 없앱니다.',
      sections: [
        {
          t: '플랫폼별로 어떤 비율을 써야 하나',
          b: '인스타그램 릴스, 유튜브 쇼츠, 틱톡은 9:16(1080×1920)이 기본입니다. 인스타그램 피드 세로 사진은 4:5(1080×1350)가 화면을 가장 넓게 쓰고, 정사각형 피드와 캐러셀은 1:1(1080×1080)입니다. 유튜브 썸네일과 블로그 대표 이미지는 16:9(1280×720)를 씁니다. 같은 사진을 여러 채널에 올린다면 세 가지 비율로 각각 뽑아 두는 편이 다시 자르는 수고를 줄입니다.'
        },
        {
          t: '꽉 채우기(cover)와 여백 채우기(contain)',
          b: '꽉 채우기는 프레임을 이미지로 가득 채우고 넘치는 부분을 잘라냅니다. 인물이 화면에 크게 보이는 피드 사진에 어울립니다. 여백 채우기는 이미지 전체를 살리고 남는 공간을 배경색으로 메웁니다. 제품 사진처럼 잘리면 안 되는 컷, 로고가 가장자리에 있는 이미지에 맞습니다. 배경색은 흰색·검은색뿐 아니라 브랜드 컬러로 지정할 수 있어 카드뉴스 세트를 만들 때도 유용합니다.'
        },
        {
          t: '화질과 파일 정리',
          b: '출력 긴 변은 1080px, 1440px, 2160px 중에서 고릅니다. 원본이 1080px보다 작다면 큰 값을 골라도 실제 디테일이 늘어나지는 않으므로 원본 크기에 맞추는 편이 좋습니다. 변환이 끝나면 결과를 하나씩 내려받거나 ZIP으로 한 번에 받을 수 있고, 파일명은 원본 이름을 따라가서 정리가 쉽습니다.'
        }
      ],
      faq: [
        { q: '원본 사진이 흐려지나요?', a: '같은 비율이면 화질 손실 없이 크기만 조정되고, 비율이 다르면 잘라내거나 여백을 더합니다. 원본보다 크게 늘리는 업스케일은 하지 않는 것을 권합니다.' },
        { q: '수십 장도 한 번에 되나요?', a: '됩니다. 여러 파일을 선택하거나 끌어다 놓으면 같은 설정으로 일괄 처리하고, 결과는 ZIP으로 묶어 받을 수 있습니다.' },
        { q: '세로 사진의 얼굴이 잘려요', a: '맞춤 방식을 “잘리지 않게(contain)”로 바꾸고 배경색을 지정해 보세요. 잘라내지 않고 전체를 살립니다.' }
      ]
    },
    en: {
      lead: 'Every platform wants a different aspect ratio, so the same photo gets cropped differently each time you post it. This tool fixes many photos to the right ratio in one pass.',
      sections: [
        {
          t: 'Which ratio belongs where',
          b: 'Instagram Reels, YouTube Shorts and TikTok use 9:16 (1080×1920). Instagram feed portraits look best at 4:5 (1080×1350), while square feed posts and carousels use 1:1 (1080×1080). YouTube thumbnails and blog headers use 16:9 (1280×720). If one photo goes to several channels, export it once per ratio instead of re-cropping it later.'
        },
        {
          t: 'Cover versus contain',
          b: 'Cover fills the frame with your image and trims whatever overflows — good for portraits that should fill a feed post. Contain keeps the whole image and pads the leftover space with a background color, which suits product shots and images with a logo near the edge. You can set the padding to white, black or a brand color, which also helps when building a matching card-news set.'
        },
        {
          t: 'Output size and tidy files',
          b: 'Choose a long side of 1080, 1440 or 2160 pixels. If the original is smaller than 1080, a larger setting adds no real detail, so match the original instead. Results can be downloaded one by one or as a single ZIP, and file names follow the originals so nothing gets lost.'
        }
      ],
      faq: [
        { q: 'Will my photo get blurry?', a: 'At the same ratio it is only resized, with no loss. At a different ratio it is cropped or padded. Avoid upscaling beyond the original size.' },
        { q: 'Can it handle dozens of files?', a: 'Yes. Select or drop as many as you like, and every file is processed with the same settings and delivered as one ZIP.' },
        { q: 'Faces in my portrait get cut off', a: 'Switch the fit mode to “Contain (pad)” and pick a background color. Nothing is cropped away.' }
      ]
    }
  };

  G.compress = {
    ko: {
      lead: '업로드 한도에 걸리거나 로딩이 느린 이미지는 대부분 용량 때문입니다. 품질을 조금만 낮춰도 눈으로 구분하기 어려운 경우가 많습니다.',
      sections: [
        {
          t: '품질 숫자를 어떻게 고르나',
          b: 'JPG와 WebP는 품질 100에 가까울수록 원본에 가깝고, 60~80 구간에서 용량이 크게 줄면서 차이를 알아채기 어렵습니다. 사진이 많은 피드라면 75~85, 배경이 단순한 제품 컷이라면 80~90이 무난합니다. 변환 후 원본과 결과의 용량, 줄어든 비율이 카드에 함께 표시되니 몇 번 시험해 보고 내 기준을 잡아 두면 다음부터 빠릅니다.'
        },
        {
          t: '형식 선택: JPG, WebP, PNG',
          b: '사진은 JPG나 WebP가 유리합니다. WebP는 같은 화질에서 JPG보다 20~30% 작은 경우가 많지만, 일부 카페·블로그 편집기와 구형 앱에서는 인식되지 않습니다. 어디에 올릴지 모르겠다면 JPG가 가장 안전합니다. PNG는 글자·로고·스크린샷처럼 선이 또렷한 이미지나 투명 배경이 필요할 때 쓰고, 사진에는 용량이 크게 나옵니다.'
        },
        {
          t: '압축하면 사라지는 것들',
          b: '브라우저에서 이미지를 다시 그려 저장하는 과정에서 촬영 위치(GPS)·카메라 기종 같은 EXIF 정보가 제거됩니다. 개인정보를 줄이는 데는 도움이 되지만, 촬영 정보를 보존해야 하는 원본은 따로 보관하세요. 여러 장을 한 번에 처리하고 ZIP으로 받을 수 있습니다.'
        }
      ],
      faq: [
        { q: '품질을 얼마나 낮춰야 하나요?', a: '릴스 커버나 피드용은 75~85면 충분한 경우가 많습니다. 원본과 결과를 나란히 놓고 확인한 뒤 조금씩 조정해 보세요.' },
        { q: '투명 배경이 사라졌어요', a: 'JPG는 투명도를 지원하지 않아 배경이 채워집니다. 투명 배경이 필요하면 PNG를 유지하거나 WebP로 저장하세요.' },
        { q: '아이폰 HEIC 파일이 안 열려요', a: '브라우저가 HEIC를 직접 읽지 못하는 경우가 있습니다. 먼저 형식 변환 툴로 JPG로 바꾼 뒤 압축해 주세요.' }
      ]
    },
    en: {
      lead: 'Most images that hit an upload limit or load slowly are simply too heavy. Dropping quality a little often makes no visible difference.',
      sections: [
        {
          t: 'Choosing a quality value',
          b: 'JPG and WebP get closer to the original as quality approaches 100, while the 60–80 range cuts size sharply with little visible change. For photo-heavy feeds 75–85 works well; for simple product shots 80–90 is safe. After processing you see the original size, the new size and the percentage saved, so a couple of test runs quickly establish your own baseline.'
        },
        {
          t: 'Choosing a format: JPG, WebP or PNG',
          b: 'Photos do best as JPG or WebP. WebP is often 20–30% smaller than JPG at the same quality, but some community editors and older apps cannot read it. When unsure where an image will be posted, JPG is the safest choice. Use PNG for text, logos and screenshots with crisp edges, or when you need transparency — photos saved as PNG are much heavier.'
        },
        {
          t: 'What compression removes',
          b: 'Re-encoding an image in the browser strips EXIF data such as GPS location and camera model. That helps privacy, but keep a separate copy of originals whose shooting data you need. Batch processing and a single ZIP download are supported.'
        }
      ],
      faq: [
        { q: 'How low should I set quality?', a: 'For covers and feed posts, 75–85 is usually plenty. Compare the original with the result and adjust from there.' },
        { q: 'My transparent background disappeared', a: 'JPG cannot store transparency, so the background is filled in. Keep PNG, or save as WebP, when you need transparency.' },
        { q: 'My iPhone HEIC file will not open', a: 'Browsers often cannot read HEIC directly. Convert it to JPG with the format converter first, then compress.' }
      ]
    }
  };

  G.blurbg = {
    ko: {
      lead: '가로로 찍은 사진을 세로 릴스 커버로 쓰려면 위아래가 비어 버립니다. 원본을 잘라내지 않고, 배경만 늘려 흐리게 채우는 방식으로 해결합니다.',
      sections: [
        {
          t: '어떤 사진이 잘 어울리나',
          b: '하늘·바다·벽처럼 단순한 배경이 넓게 잡힌 가로 사진은 블러 배경이 자연스럽습니다. 인물이 화면 가운데에 있고 위아래 여백이 충분한 사진도 좋습니다. 반대로 복잡한 무늬가 화면 끝까지 이어지면 흐린 배경과 원본 경계가 어색해 보일 수 있으니, 흐림 강도를 높이거나 배경을 단색으로 바꿔 보세요.'
        },
        {
          t: '릴스 커버에서 글자 자리 확보하기',
          b: '세로로 바꾸면 위아래에 여백이 생기는데, 이 공간이 제목을 얹기 좋은 자리입니다. 다만 인스타그램 릴스는 오른쪽에 버튼, 아래쪽에 캡션과 음악 정보가 겹치므로 글자를 넣기 전에 안전영역 미리보기 툴로 가려지는 위치를 확인하세요. 제목은 위쪽 1/3 안에 두는 것이 가장 안전합니다.'
        },
        {
          t: '해상도와 저장',
          b: '출력은 9:16 세로 규격으로 저장되며, 원본 해상도를 유지하려고 노력합니다. 가로 원본이 1080px보다 작으면 세로로 늘릴 때 흐려질 수 있으니, 가능하면 긴 변 1920px 이상으로 찍은 사진을 쓰세요. 결과는 JPG 또는 PNG로 받아 바로 업로드할 수 있습니다.'
        }
      ],
      faq: [
        { q: '영상에도 쓸 수 있나요?', a: '이 툴은 이미지 기준입니다. 영상은 프레임 추출 툴로 원하는 장면을 캡처한 뒤 이 툴에 넣으면 같은 결과를 만들 수 있습니다.' },
        { q: '배경 흐림이 부자연스러워요', a: '흐림 강도를 높이거나 배경 밝기를 낮춰 보세요. 단색 배경으로 바꾸면 훨씬 깔끔해집니다.' },
        { q: '원본이 잘리나요?', a: '아니요. 원본은 세로 프레임 안에 전체가 들어가고, 남는 위아래 공간만 블러 배경으로 채웁니다.' }
      ]
    },
    en: {
      lead: 'A landscape photo used as a vertical Reels cover leaves empty bands above and below. This tool keeps the whole photo and fills those bands with a blurred enlargement of it.',
      sections: [
        {
          t: 'Which photos suit this best',
          b: 'Landscapes with plenty of simple background — sky, sea, a wall — blur naturally. Photos with the subject centered and room above and below also work well. If a busy pattern runs to the edges, the seam between the sharp photo and the blurred background can look odd; raise the blur strength or switch the background to a solid color.'
        },
        {
          t: 'Leaving room for a title',
          b: 'Going vertical creates space above and below the photo, which is where a title belongs. Instagram Reels overlays buttons on the right and caption and audio info at the bottom, so check the safe-zone preview before placing text. Keeping the title inside the top third is the safest choice.'
        },
        {
          t: 'Resolution and export',
          b: 'The output is a 9:16 vertical file that preserves as much of the original resolution as possible. If the landscape original is smaller than 1080 pixels wide, stretching it vertically can look soft, so start with a photo at least 1920 pixels on the long side where you can. Results download as JPG or PNG, ready to upload.'
        }
      ],
      faq: [
        { q: 'Does it work with video?', a: 'This tool takes images. Grab the frame you want with the video frame tool, then bring that still here for the same result.' },
        { q: 'The blurred background looks unnatural', a: 'Increase the blur or darken the background, or switch to a solid color for a cleaner look.' },
        { q: 'Is the original cropped?', a: 'No. The whole photo sits inside the vertical frame and only the leftover space is filled with the blurred background.' }
      ]
    }
  };

  G.safezone = {
    ko: {
      lead: '같은 커버라도 플랫폼마다 버튼이 덮는 위치가 다릅니다. 업로드한 뒤에 “글자가 버튼에 가렸네”를 반복하지 않도록, 올리기 전에 실제 UI를 얹어 확인하세요.',
      sections: [
        {
          t: '가려지는 곳은 정해져 있다',
          b: '릴스·쇼츠·틱톡은 오른쪽 아래에 좋아요·댓글·공유 버튼이 세로로 쌓이고, 아래쪽에는 계정명과 캡션이, 위쪽에는 상태 표시줄이 겹칩니다. 그래서 중요한 글자와 얼굴은 화면 가운데의 안전영역 안에 두는 것이 좋습니다. 가장자리에서 약 10~15%씩 여백을 두면 대부분의 기기에서 잘리지 않습니다.'
        },
        {
          t: '미리보기를 보는 순서',
          b: '사진이나 영상의 한 장면을 올리고, 상단에서 플랫폼을 고른 뒤 오버레이를 켜면 실제 버튼 모양이 겹쳐 보입니다. 제목·자막·워터마크를 놓을 자리를 정한 다음, 필요하면 캡처해서 편집 프로그램에서 참고 이미지로 쓰세요. 세이프존은 플랫폼이 UI를 바꾸면 함께 달라지므로, 중요한 캠페인 전에는 최신 기기에서 한 번 더 확인하는 편이 안전합니다.'
        },
        {
          t: '커버와 자막에 함께 적용하기',
          b: '릴스 커버는 피드에서 4:5로 잘려 보이기도 합니다. 세로 9:16으로 만들었더라도 가운데 4:5 영역에 핵심 요소가 들어오도록 배치하면 피드와 릴스 양쪽에서 읽힙니다. 자막을 넣을 때도 아래쪽 20%는 피하고, 두 줄 이상이면 중앙에서 조금 위로 올리세요.'
        }
      ],
      faq: [
        { q: '기기마다 위치가 다른가요?', a: '화면 비율과 앱 버전에 따라 조금씩 다릅니다. 이 미리보기는 일반적인 배치를 기준으로 하니, 여유를 두고 배치하는 것이 안전합니다.' },
        { q: '영상 파일을 직접 올릴 수 있나요?', a: '영상의 특정 장면을 캡처해 이미지로 확인하는 방식입니다. 재생 중 화면을 캡처하거나 프레임 추출 툴을 쓰세요.' },
        { q: '오버레이가 실제와 달라 보여요', a: '플랫폼이 UI를 개편하면 달라질 수 있습니다. 실제 앱에서 한 번 확인하고, 중요한 요소는 안쪽으로 더 옮기세요.' }
      ]
    },
    en: {
      lead: 'Buttons cover different parts of the screen on each platform. Check before you upload instead of discovering afterwards that your text sits under a like button.',
      sections: [
        {
          t: 'The covered areas are predictable',
          b: 'Reels, Shorts and TikTok stack like, comment and share buttons down the right side, put the account name and caption along the bottom, and overlay the status bar at the top. Keep faces and important text inside the central safe area; roughly 10–15% of margin from each edge survives on almost every device.'
        },
        {
          t: 'How to read the preview',
          b: 'Load a photo or a still from your video, pick the platform, and switch the overlay on to see the real button shapes on top. Decide where the title, captions or watermark go, then capture the screen as a reference for your editor if you like. Platform interfaces change, so for an important campaign check once more on a current device.'
        },
        {
          t: 'Covers and captions together',
          b: 'A Reels cover is also shown cropped to 4:5 in the feed. Even if you design at 9:16, keep the essential elements inside the central 4:5 area so the cover reads in both places. With captions, avoid the bottom 20% and lift two-line captions slightly above center.'
        }
      ],
      faq: [
        { q: 'Does the layout differ by device?', a: 'Slightly, depending on screen ratio and app version. This preview uses the common layout, so leave a margin.' },
        { q: 'Can I load a video file?', a: 'The tool works from a still. Capture the frame while playing, or use the video frame tool first.' },
        { q: 'The overlay looks different from my app', a: 'Platforms redesign their UI periodically. Check once in the real app and move important elements further inward.' }
      ]
    }
  };

  G.grid = {
    ko: {
      lead: '인스타그램 피드는 3열이라, 한 장만 순서가 틀어져도 아래 줄 전체가 어긋나 보입니다. 올리기 전에 배치를 미리 보고 순서를 정하세요.',
      sections: [
        {
          t: '3의 배수로 묶어 계획하기',
          b: '피드는 한 줄에 3장씩 쌓이므로, 3·6·9장 단위로 세트를 만들면 줄이 깔끔하게 맞습니다. 신제품 공개처럼 여러 장을 연속으로 올릴 때는 9장을 한 세트로 잡고, 가운데 줄에 핵심 컷을 두는 구성이 시선을 잡기 좋습니다. 세로 사진(4:5)과 정사각형(1:1)을 섞으면 줄마다 높이가 달라 보이니 한 세트 안에서는 비율을 통일하는 편이 안정적입니다.'
        },
        {
          t: '순서 바꾸기와 미리보기',
          b: '사진을 올린 뒤 카드를 끌어 순서를 바꾸고, 필요 없는 컷은 삭제하세요. 실제 피드처럼 위에서 아래로 쌓인 모습을 보여 주기 때문에, 첫 줄에 어떤 사진이 오는지가 프로필 방문자의 첫인상을 좌우한다는 점을 확인할 수 있습니다. 완성된 배치는 이미지로 저장해 두면 다음 게시 때 참고가 됩니다.'
        },
        {
          t: '브랜드 톤 맞추기',
          b: '한 줄에 색이 비슷한 사진만 모이면 밋밋하고, 너무 튀는 색이 섞이면 산만합니다. 밝은 컷과 어두운 컷을 번갈아 배치하거나, 같은 색 계열을 대각선으로 이어 보세요. 제품 사진과 일상 컷을 2:1로 섞으면 광고 느낌을 줄이면서도 메시지를 전달할 수 있습니다.'
        }
      ],
      faq: [
        { q: '실제 인스타그램과 연동되나요?', a: '아니요. 업로드 전 배치를 확인하는 미리보기 도구이며, 계정에 로그인하지 않습니다.' },
        { q: '사진이 몇 장까지 되나요?', a: '화면에 배치할 수 있는 만큼 올릴 수 있습니다. 보통 9~12장 단위로 계획하면 관리하기 쉽습니다.' },
        { q: '저장한 이미지는 어디에 쓰나요?', a: '다음 게시 순서를 정할 때 참고 이미지로 쓰거나, 팀과 공유해 승인을 받는 용도로 활용하세요.' }
      ]
    },
    en: {
      lead: 'An Instagram feed is three columns wide, so one photo out of order throws off every row below it. Plan the arrangement before you post.',
      sections: [
        {
          t: 'Plan in groups of three',
          b: 'Because the feed stacks three across, sets of 3, 6 or 9 line up cleanly. For a launch posted as a run, treat nine photos as one set and put the key shot in the middle row where the eye lands. Mixing 4:5 portraits with 1:1 squares makes rows look uneven, so keep one ratio per set.'
        },
        {
          t: 'Reordering and previewing',
          b: 'Upload the photos, drag the cards into order and remove the ones you do not need. The preview stacks them the way the real feed does, which makes it obvious that the top row sets a visitor’s first impression. Save the finished layout as an image to refer to when you post.'
        },
        {
          t: 'Keeping a consistent tone',
          b: 'A row of near-identical colors looks flat, while one loud image among quiet ones looks messy. Alternate light and dark shots, or carry one color family diagonally. A two-to-one mix of product shots and everyday moments keeps a set from feeling like an advert while still making the point.'
        }
      ],
      faq: [
        { q: 'Does it connect to Instagram?', a: 'No. It is a planning preview that never signs in to your account.' },
        { q: 'How many photos can I add?', a: 'As many as fit on the board; planning in sets of 9–12 keeps it manageable.' },
        { q: 'What is the saved image for?', a: 'Use it as a reference when posting, or share it with a team to get approval on the order.' }
      ]
    }
  };

  G.carousel = {
    ko: {
      lead: '가로로 길게 만든 카드뉴스 한 장을 인스타그램 캐러셀용 여러 장으로 자릅니다. 넘길 때 그림이 이어지도록 경계를 맞추는 것이 핵심입니다.',
      sections: [
        {
          t: '분할 방식 이해하기',
          b: '파노라마 이미지를 2~5장으로 나누고, 각 장의 비율을 1:1 또는 4:5로 맞춥니다. 4:5가 화면을 더 크게 쓰지만, 분할 지점에서 잘리는 양이 달라지므로 중요한 글자는 경계에 걸치지 않게 배치해야 합니다. 결과는 순서대로 이름이 붙어 ZIP으로 내려받아, 인스타그램에 올린 순서 그대로 이어집니다.'
        },
        {
          t: '경계에서 잘리지 않게 만드는 법',
          b: '원본을 만들 때 각 칸의 폭을 실제 분할 비율과 같게 잡고, 칸 사이에 30~60px 정도의 여백을 두세요. 인물 얼굴이나 큰 제목은 한 칸 안에 완전히 들어오게 하고, 배경 그라데이션이나 선으로 이어지는 요소만 경계를 넘게 두면 자연스럽습니다. 업로드 후에도 인스타그램은 이미지를 다시 압축하므로, 선이 너무 얇으면 이어짐이 끊겨 보일 수 있습니다.'
        },
        {
          t: '캐러셀 구성 팁',
          b: '첫 장은 결론이나 가장 강한 한 문장, 마지막 장은 저장·팔로우를 부탁하는 카드로 두는 구성이 일반적입니다. 전체 장수가 6장을 넘으면 이탈이 늘어나므로, 정보는 4~6장 안에 담고 자세한 내용은 캡션으로 넘기세요.'
        }
      ],
      faq: [
        { q: '캐러셀은 몇 장까지 올릴 수 있나요?', a: '인스타그램 기준 최대 20장까지 가능하지만, 이 툴은 한 장의 긴 이미지를 2~5장으로 나누는 데 초점을 둡니다.' },
        { q: '분할된 이미지가 어긋나 보여요', a: '원본에서 칸 사이 여백을 조금 더 두고, 경계에 걸친 요소를 안쪽으로 옮긴 뒤 다시 나눠 보세요.' },
        { q: '순서가 섞이지 않나요?', a: '파일명에 순번이 붙어 ZIP으로 저장됩니다. 업로드할 때 이름순으로 선택하면 순서가 유지됩니다.' }
      ]
    },
    en: {
      lead: 'Slice one long panorama into several Instagram carousel panels, with the boundary placed so the artwork continues when a reader swipes.',
      sections: [
        {
          t: 'How the split works',
          b: 'The panorama is divided into 2–5 panels at 1:1 or 4:5. A 4:5 panel uses more of the screen, but each split removes a different amount at the seam, so keep important text away from boundaries. Panels are named in order and delivered as a ZIP, so they post in the sequence you designed.'
        },
        {
          t: 'Designing across the seam',
          b: 'When you build the original, make each cell the same width as the real split and leave 30–60 pixels of breathing room between cells. Keep faces and large headings fully inside one panel, and let only gradients or continuing lines cross a boundary. Instagram recompresses images on upload, so very thin lines can break visually at the join.'
        },
        {
          t: 'A carousel that keeps people swiping',
          b: 'A common structure is a first panel with the conclusion or the strongest single line, and a last panel asking for a save or follow. Beyond six panels, drop-off climbs, so keep the argument in four to six and move the detail into the caption.'
        }
      ],
      faq: [
        { q: 'How many carousel images can I post?', a: 'Instagram allows up to 20, but this tool focuses on splitting one long image into 2–5 panels.' },
        { q: 'The panels look misaligned', a: 'Leave slightly more space between cells in the original, move anything on the boundary inward and split again.' },
        { q: 'Will the order get mixed up?', a: 'File names carry the sequence and the ZIP keeps it. Select them in name order when uploading.' }
      ]
    }
  };

  G.frame = {
    ko: {
      lead: '영상에서 가장 잘 나온 순간을 원본 해상도 그대로 썸네일로 뽑습니다. 화면 캡처보다 선명하고, 여러 장을 모아 비교하기도 쉽습니다.',
      sections: [
        {
          t: '썸네일로 쓸 장면 고르기',
          b: '유튜브 썸네일은 16:9(1280×720 이상), 릴스 커버는 9:16입니다. 영상에서 인물의 표정이 살아 있는 프레임, 자막이 완전히 표시된 프레임을 고르세요. 클릭을 부르는 썸네일은 대비가 강하고 요소가 세 개 이하인 경우가 많으니, 프레임을 뽑은 뒤 대비 검사 툴로 글자 가독성을 확인하면 좋습니다.'
        },
        {
          t: '원본 화질로 저장하기',
          b: '영상의 실제 해상도로 캡처하므로, 4K 영상이면 4K 프레임이 나옵니다. JPG는 용량이 작아 업로드에 유리하고, PNG는 압축 손실이 없어 후보정에 적합합니다. 여러 장을 뽑아 ZIP으로 받아 두고 그중에서 고르는 방식이 가장 빠릅니다.'
        },
        {
          t: '브라우저가 읽는 형식',
          b: 'MP4(H.264)와 WebM은 대부분의 브라우저에서 재생됩니다. 아이폰의 HEVC 코덱 MOV 파일이나 일부 고속 촬영 영상은 브라우저가 열지 못할 수 있습니다. 이 경우 휴대폰 기본 편집 앱이나 다른 프로그램에서 MP4로 내보낸 뒤 사용하세요.'
        }
      ],
      faq: [
        { q: '영상이 열리지 않아요', a: '브라우저가 해당 코덱을 지원하지 않는 경우입니다. MP4(H.264)로 변환해 다시 시도해 주세요.' },
        { q: '썸네일 규격을 맞추려면?', a: '뽑은 프레임을 비율 크롭 툴로 16:9 또는 9:16에 맞추면 됩니다.' },
        { q: '프레임이 흐릿해요', a: '움직임이 큰 장면은 블러가 섞입니다. 재생을 잠시 멈춘 상태에서 뽑거나, 원본 해상도가 높은 파일을 사용하세요.' }
      ]
    },
    en: {
      lead: 'Pull the best moment of a video as a thumbnail at the video’s own resolution — sharper than a screen capture, and easy to compare side by side.',
      sections: [
        {
          t: 'Choosing a frame that works as a thumbnail',
          b: 'YouTube thumbnails are 16:9 at 1280×720 or larger; Reels covers are 9:16. Pick frames where the face is expressive and any caption is fully drawn. Thumbnails that earn clicks usually have strong contrast and three or fewer elements, so after grabbing frames, check the text contrast with the WCAG tool.'
        },
        {
          t: 'Saving at full quality',
          b: 'Frames are captured at the video’s real resolution, so a 4K source yields 4K stills. JPG keeps the file small for uploads; PNG avoids compression loss and suits further retouching. Grab several frames, download the ZIP and choose from the set — that is the fastest route to a good cover.'
        },
        {
          t: 'Formats a browser can read',
          b: 'MP4 (H.264) and WebM play in nearly every browser. iPhone MOV files using HEVC, and some high-frame-rate clips, may not open. Export them as MP4 from the phone’s editor or another app first.'
        }
      ],
      faq: [
        { q: 'My video will not load', a: 'The browser probably cannot decode that codec. Convert to MP4 (H.264) and try again.' },
        { q: 'How do I hit thumbnail dimensions?', a: 'Run the still through the crop tool to 16:9 or 9:16.' },
        { q: 'The frame looks blurry', a: 'Fast-moving scenes carry motion blur. Pause on a calmer moment, or use a higher-resolution source file.' }
      ]
    }
  };

  G.gif = {
    ko: {
      lead: '짧은 구간을 반복 재생되는 움짤로 만듭니다. 외부 서비스에 올리지 않고 브라우저에서 직접 인코딩하며, 워터마크가 붙지 않습니다.',
      sections: [
        {
          t: 'GIF는 짧고 작게',
          b: 'GIF는 프레임마다 색상 정보를 저장하는 방식이라 같은 길이의 MP4보다 훨씬 무겁습니다. 5~10초, 가로 480~640px 정도가 게시물에 붙이기 좋은 크기입니다. 더 길거나 고화질이 필요하다면 GIF 대신 MP4나 WebM을 쓰는 편이 로딩과 화질 모두 낫습니다.'
        },
        {
          t: '사진 여러 장으로 만들기',
          b: '연속 촬영한 사진이나 손그림처럼 프레임을 직접 준비한 경우, 사진을 순서대로 올리고 프레임 간격(딜레이)을 정하면 애니메이션이 됩니다. 딜레이는 0.05초 단위로 조정할 수 있어, 빠른 동작은 짧게, 강조 장면은 길게 두는 식으로 리듬을 만들 수 있습니다. 반복 횟수는 무한 반복이 기본입니다.'
        },
        {
          t: '색상과 용량 줄이기',
          b: 'GIF는 256색까지만 표현하므로 그라데이션이 띠처럼 보일 수 있습니다. 배경이 단순한 장면을 고르고, 필요하면 크기를 줄이는 것이 가장 효과적인 용량 절감 방법입니다. 결과 파일은 바로 다운로드되며, 카톡·슬랙·블로그 어디에나 붙일 수 있습니다.'
        }
      ],
      faq: [
        { q: '용량이 너무 커요', a: '길이를 줄이고 가로 크기를 480px 정도로 낮춰 보세요. 그래도 크면 MP4로 대체하는 것이 좋습니다.' },
        { q: '색이 띠처럼 보여요', a: 'GIF의 256색 제한 때문입니다. 단순한 배경의 장면을 고르거나 짧게 잘라 쓰세요.' },
        { q: '영상 대신 사진으로도 되나요?', a: '됩니다. 여러 장을 순서대로 올리고 프레임 간격을 정하면 그 자체로 애니메이션이 됩니다.' }
      ]
    },
    en: {
      lead: 'Turn a short clip into a looping GIF, encoded in your browser with no third-party service and no watermark.',
      sections: [
        {
          t: 'Keep GIFs short and small',
          b: 'A GIF stores color information for every frame, so it is far heavier than an MP4 of the same length. Five to ten seconds at 480–640 pixels wide is a comfortable size for a post. If you need longer or sharper, MP4 or WebM will load faster and look better.'
        },
        {
          t: 'Building one from photos',
          b: 'For stop-motion, burst shots or hand-drawn frames, upload the images in order and set the delay between them. Delay is adjustable in hundredths of a second, so quick action can be tight and a key moment can linger. Looping is on by default.'
        },
        {
          t: 'Color and file size',
          b: 'GIF is limited to 256 colors, which can make gradients band. Choosing scenes with simple backgrounds and reducing dimensions are the most effective ways to cut size. The file downloads immediately and drops into KakaoTalk, Slack or a blog post.'
        }
      ],
      faq: [
        { q: 'The file is too large', a: 'Shorten it and reduce the width to around 480 pixels. If it is still heavy, use MP4 instead.' },
        { q: 'Colors look banded', a: 'That is the 256-color limit. Pick a scene with a simpler background or trim it shorter.' },
        { q: 'Can I use photos instead of video?', a: 'Yes — upload several in order and set the frame delay to animate them.' }
      ]
    }
  };

  G.mosaic = {
    ko: {
      lead: '게시 전에 얼굴, 번호판, 아이디, 주소를 가리는 작업입니다. 드래그 한 번으로 모자이크나 블러를 얹고, 원본 해상도로 저장합니다.',
      sections: [
        {
          t: '무엇을 가려야 하나',
          b: '타인의 얼굴은 초상권 문제가 되고, 차량 번호판·현관 비밀번호·택배 송장·명찰·아이디는 개인정보 노출로 이어집니다. 매장 간판에 찍힌 전화번호, 지도 앱 화면의 현재 위치, 병원 진료 내역도 마찬가지입니다. “이 정도는 괜찮겠지” 싶은 작은 글자가 확대되면 읽히는 경우가 많으니, 원본 크기로 확대해 확인하세요.'
        },
        {
          t: '모자이크와 블러의 차이',
          b: '모자이크는 픽셀을 큰 사각형으로 뭉개 정보를 없애고, 블러는 주변색을 섞어 흐리게 만듭니다. 모자이크가 복원하기 더 어렵지만, 블러는 강도가 낮으면 윤곽으로 인물을 짐작할 수 있습니다. 얼굴·번호판은 모자이크를, 배경 분위기를 살리고 싶은 사람은 강한 블러를 쓰세요. 강도를 바꿔 가며 결과를 확인하고, 만족스러우면 원본 해상도로 저장합니다.'
        },
        {
          t: '한 번에 여러 장 처리하기',
          b: '같은 인물이 여러 컷에 나오면 장마다 같은 위치를 가려야 합니다. 결과를 저장하기 전에 확대해 가려진 영역이 충분한지 확인하고, 원본은 따로 보관하세요. 가린 뒤에는 되돌릴 수 없으므로, 게시용 사본에만 적용하는 습관이 안전합니다.'
        }
      ],
      faq: [
        { q: '가린 부분을 다시 되돌릴 수 있나요?', a: '저장하기 전에는 되돌리기로 취소할 수 있지만, 저장된 파일의 픽셀 정보는 이미 바뀌어 복원되지 않습니다.' },
        { q: '얼굴을 자동으로 찾아 주나요?', a: '아니요. 직접 드래그해 영역을 지정합니다. 여러 명이 있으면 한 명씩 지정해 주세요.' },
        { q: '번호판 글자가 살짝 보여요', a: '영역을 조금 더 크게 잡고 강도를 높이세요. 확대했을 때 읽히지 않아야 합니다.' }
      ]
    },
    en: {
      lead: 'Hide faces, license plates, IDs and addresses before posting — draw once, choose mosaic or blur, and save at the original resolution.',
      sections: [
        {
          t: 'What needs covering',
          b: 'Other people’s faces raise likeness issues; plates, door codes, shipping labels, name badges and account names expose personal information. The same goes for a phone number on a shop sign, a current location on a map screen and anything readable on a medical form. Small print that seems harmless often becomes legible when someone zooms in, so check at full size.'
        },
        {
          t: 'Mosaic or blur',
          b: 'Mosaic destroys detail by collapsing pixels into blocks; blur mixes surrounding color and softens the area. Mosaic is harder to reverse, while light blur can still leave a recognizable outline. Use mosaic for faces and plates, and strong blur where you want to keep the texture of a background. Adjust the strength, check the result, then save at original resolution.'
        },
        {
          t: 'Working across several photos',
          b: 'When the same person appears in several shots, cover the same area in each. Zoom in before saving to be sure the coverage is complete, and keep the untouched original separate. Once a file is saved the pixels are gone, so apply the treatment to a copy meant for publishing.'
        }
      ],
      faq: [
        { q: 'Can I undo the mosaic later?', a: 'Before saving you can undo it. Once saved, the pixel data is already changed and cannot be restored.' },
        { q: 'Does it detect faces automatically?', a: 'No — you drag over each area yourself, one person at a time.' },
        { q: 'A plate is still partly readable', a: 'Draw a slightly larger area and increase the strength until it cannot be read when zoomed.' }
      ]
    }
  };

  G.watermark = {
    ko: {
      lead: '내 사진이 다른 계정에 그대로 올라가는 일을 줄이는 가장 간단한 방법입니다. 여러 장에 같은 핸들·로고를 한 번에 얹습니다.',
      sections: [
        {
          t: '워터마크는 어디에, 얼마나 크게',
          b: '오른쪽 아래 모서리에 작게 넣는 방식이 가장 흔합니다. 사진을 방해하지 않으면서 출처를 남길 수 있습니다. 다만 모서리만 잘라내면 사라지므로, 사진 전체에 아주 옅게 반복하는 패턴형 워터마크를 함께 쓰는 크리에이터도 많습니다. 크기는 긴 변의 8~12%, 투명도는 50~70%가 자연스럽습니다.'
        },
        {
          t: '로고 파일 준비하기',
          b: 'PNG로 배경을 투명하게 만든 로고를 쓰면 사진 위에 깔끔하게 얹힙니다. 흰색과 검정 두 가지 버전을 준비해 두면 밝은 사진과 어두운 사진 모두에 대응할 수 있습니다. 텍스트만 쓸 때는 핸들 앞에 @를 붙이고, 폰트는 사진의 분위기와 맞는 것을 고르세요.'
        },
        {
          t: '저작권 표시와 주의점',
          b: '워터마크는 저작권을 완전히 보호하지는 않습니다. 게시 시 저작권 표시(© 연도, 이름 또는 핸들)를 캡션에도 적어 두면 분쟁 때 도움이 됩니다. 반대로 다른 사람 사진에 내 워터마크를 넣는 것은 절대 해서는 안 됩니다. 결과는 JPG 또는 PNG로 저장되며, 여러 장을 ZIP으로 받을 수 있습니다.'
        }
      ],
      faq: [
        { q: '워터마크를 제거하는 기능도 있나요?', a: '없습니다. 이 툴은 워터마크를 넣는 용도만 지원합니다.' },
        { q: '투명 PNG가 검게 나와요', a: 'JPG는 투명도를 지원하지 않습니다. PNG 출력을 선택하세요.' },
        { q: '위치를 한 번에 바꿀 수 있나요?', a: '위치·크기·투명도를 먼저 정한 뒤 일괄 처리하면 모든 사진에 같은 설정이 적용됩니다.' }
      ]
    },
    en: {
      lead: 'The simplest way to discourage other accounts from reposting your photos unchanged: stamp the same handle or logo across a whole batch.',
      sections: [
        {
          t: 'Where and how large',
          b: 'A small mark in the bottom-right corner is the common choice — visible without competing with the photo. A corner mark disappears if someone crops the edge, so many creators also use a faint repeating pattern across the frame. Around 8–12% of the long side at 50–70% opacity usually looks natural.'
        },
        {
          t: 'Preparing a logo file',
          b: 'A PNG with a transparent background sits cleanly over a photo. Keep white and black versions so you are ready for both light and dark images. For text marks, put @ before the handle and pick a typeface that matches the photo rather than fighting it.'
        },
        {
          t: 'Copyright notices and limits',
          b: 'A watermark does not secure copyright on its own. Adding a notice in the caption — © year and name or handle — helps if a dispute arises. Never place your watermark on someone else’s photo. Results save as JPG or PNG, and a batch can be downloaded as one ZIP.'
        }
      ],
      faq: [
        { q: 'Can it remove watermarks?', a: 'No. This tool only adds them.' },
        { q: 'My transparent PNG turns black', a: 'JPG cannot store transparency. Choose PNG output instead.' },
        { q: 'Can I change the position for all photos at once?', a: 'Set position, size and opacity first, then batch process — the same settings apply to every file.' }
      ]
    }
  };
})();
