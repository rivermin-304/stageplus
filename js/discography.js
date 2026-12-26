// Discography 목록 — 작업물을 추가하려면 이 배열에 항목을 하나 더 넣으면 됩니다.
// 위에 있는 항목부터 화면에 먼저 나옵니다. 연도 탭은 지금 꺼져 있고, js/config.js의 showYearTabs로 켤 수 있습니다.
//
//   artist : 아티스트명 (커버 위 상단 작은 글씨)
//   album  : 앨범/싱글 제목
//   tracks : 참여 트랙 번호 (예: "Tr.3,4,6" / 전체면 "전곡" / 싱글이면 "" / 유튜브는 "캐릭터송" 등 구분)
//   role   : 담당 작업 (예: "Mix & Master", "Digital Edit")
//   year   : 발매 연도 (선택, 비우면 표시 안 함)
//   cover  : 커버 이미지 경로 (assets/images/covers/ 에 넣고 경로 입력, 비우면 임시 커버)
//   link   : 클릭 시 열 음원 링크 (선택, 비우면 클릭 동작 없음)
window.DISCOGRAPHY = [
  // 먼저 보여 줄 아티스트 — 순서: 장한음, 위재연, ROYA, REDA, Dive, KYSB, 새빛, 9001, 오이스터 (같은 아티스트는 최신순)
  { artist: "장한음", album: "DAYDREAM", tracks: "EP Tr.3,8,9", role: "Mix", year: 2026, cover: "assets/images/covers/janghaneum-daydream.jpg", link: "" },
  { artist: "위재연", album: "조금만 기다려줘", tracks: "", role: "REC, Digital Edit, Mix & Master", year: 2026, cover: "assets/images/covers/wijaeyeon-wait-for-me.jpg", link: "" },
  { artist: "위재연, 김정래", album: "No words needed in love", tracks: "", role: "REC, Digital Edit, Mix & Master", year: 2025, cover: "assets/images/covers/wijaeyeon-no-words-needed.jpg", link: "" },
  { artist: "위재연, 기리보이", album: "폴라로이드", tracks: "Tr.3 · 위재연 파트", role: "REC, Digital Edit", year: 2023, cover: "assets/images/covers/wijaeyeon-polaroid.jpg", link: "" },
  { artist: "조곤, 위재연", album: "Single (With 원슈타인)", tracks: "Tr.5 · 위재연 파트", role: "REC, Digital Edit", year: 2023, cover: "assets/images/covers/wijaeyeon-single.jpg", link: "" },
  { artist: "ROYA (로야)", album: "Luck U (Feat. LAVEEN)", tracks: "", role: "Master", year: 2024, cover: "assets/images/covers/roya-luck-u.jpg", link: "" },
  { artist: "REDA (레다)", album: "LoveLorn", tracks: "Tr.2", role: "Mix", year: 2025, cover: "assets/images/covers/reda-lovelorn.jpg", link: "" },
  { artist: "Dive (다이브)", album: "I'm Fine (Feat. BIGONE, 도한세)", tracks: "", role: "Mix & Master", year: 2024, cover: "assets/images/covers/dive-im-fine.jpg", link: "" },
  { artist: "Dive (다이브)", album: "Blah Blah", tracks: "", role: "Mix & Master", year: 2024, cover: "assets/images/covers/dive-blah-blah.jpg", link: "" },
  { artist: "김영석밴드 (KYSB)", album: "애원", tracks: "EP 전곡", role: "Mix & Master", year: 2026, cover: "assets/images/covers/kysb-aewon.jpg", link: "" },
  { artist: "새빛", album: "겨울아이", tracks: "", role: "Mix & Master", year: 2025, cover: "assets/images/covers/saebit-winter-child.jpg", link: "" },
  { artist: "9001", album: "Digital Hello", tracks: "EP Tr.1", role: "Digital Edit", year: 2024, cover: "assets/images/covers/9001-digital-hello.jpg", link: "" },
  { artist: "오이스터", album: "O.Y.S.T.E.R", tracks: "", role: "REC, Digital Edit", year: 2025, cover: "assets/images/covers/oyster-oyster.jpg", link: "" },

  // 그 외 작업물 (최신순, 유튜브 작업물 포함)
  { artist: "TYVE", album: "How I love is", tracks: "EP 전곡", role: "Mix & Master", year: 2026, cover: "assets/images/covers/tyve-how-i-love-is.jpg", link: "" },
  { artist: "두근두근 !! 미소녀밴드 ♡", album: "비밀일기 Chapter 4 : 라임 위스키", tracks: "", role: "Digital Edit, Mix & Master", year: 2026, cover: "assets/images/covers/dkdk-chapter-4.jpg", link: "" },
  { artist: "두근두근 !! 미소녀밴드 ♡", album: "비밀일기 Chapter 3 : ACT", tracks: "Tr.1,2", role: "Digital Edit, Mix & Master", year: 2026, cover: "assets/images/covers/dkdk-chapter-3.jpg", link: "" },
  { artist: "TYVE", album: "Disposable (Feat. Blueday)", tracks: "", role: "Master", year: 2026, cover: "assets/images/covers/tyve-disposable.jpg", link: "" },
  { artist: "DH", album: "1 to 1", tracks: "", role: "Mix & Master", year: 2026, cover: "assets/images/covers/dh-1-to-1.jpg", link: "" },
  { artist: "TYVE", album: "Insecure", tracks: "", role: "Master", year: 2026, cover: "assets/images/covers/tyve-insecure.jpg", link: "" },
  { artist: "두근두근 !! 미소녀밴드 ♡", album: "비밀일기 Chapter 2 : 시간아 멈춰라!", tracks: "Tr.1,2", role: "Digital Edit, Mix & Master", year: 2026, cover: "assets/images/covers/dkdk-chapter-2.jpg", link: "" },
  { artist: "두근두근 !! 미소녀밴드 ♡", album: "비밀일기 Chapter 1 : 우린 더 가까워진거야", tracks: "", role: "Digital Edit, Mix & Master", year: 2026, cover: "assets/images/covers/dkdk-chapter-1.jpg", link: "" },
  { artist: "TYVE", album: "Wherever You Go", tracks: "", role: "Mix & Master", year: 2026, cover: "assets/images/covers/tyve-wherever-you-go.jpg", link: "" },
  { artist: "yeRm", album: "hazy", tracks: "", role: "Mix & Master", year: 2025, cover: "assets/images/covers/yerm-hazy.jpg", link: "" },
  { artist: "TYVE", album: "I still", tracks: "", role: "Mix & Master", year: 2025, cover: "assets/images/covers/tyve-i-still.jpg", link: "" },
  { artist: "Zior", album: "그날 그 순간 그곳에서 (feat. 무제)", tracks: "", role: "Mix & Master", year: 2025, cover: "assets/images/covers/zior-that-day.jpg", link: "" },
  { artist: "naxbon", album: "A Lazy Song", tracks: "", role: "REC", year: 2025, cover: "assets/images/covers/naxbon-a-lazy-song.jpg", link: "" },
  { artist: "timid mood", album: "Miracle", tracks: "", role: "REC, Mix", year: 2024, cover: "assets/images/covers/timidmood-miracle.jpg", link: "" },
  { artist: "Loeyn (로엔)", album: "Silhouette (Feat. 박현진)", tracks: "", role: "INST Mix", year: 2024, cover: "assets/images/covers/loeyn-silhouette.jpg", link: "" },
  { artist: "연님", album: "그날 그 밤", tracks: "", role: "Master", year: 2024, cover: "assets/images/covers/yeonnim-that-night.jpg", link: "" },
  { artist: "도한세 (HANSE)", album: "WATERFALL (Feat. BIGONE, Dive)", tracks: "Tr.1", role: "Digital Edit", year: 2024, cover: "assets/images/covers/hanse-waterfall.jpg", link: "" },
  { artist: "Zior", album: "잠시만 (Feat. 박현우)", tracks: "", role: "Mix & Master", year: 2024, cover: "assets/images/covers/zior-wait.jpg", link: "" },
  { artist: "timid mood", album: "Furnace", tracks: "", role: "REC, Mix", year: 2024, cover: "assets/images/covers/timidmood-furnace.jpg", link: "" },
  { artist: "4step", album: "Ilovemy3yes", tracks: "EP 전곡", role: "Mix & Master", year: 2024, cover: "assets/images/covers/4step-ilovemy3yes.jpg", link: "" },
  { artist: "Anke (안케)", album: "Dance or Not", tracks: "", role: "Mix & Master", year: 2024, cover: "assets/images/covers/anke-dance-or-not.jpg", link: "" },
  { artist: "고여름 (GOSUMMER)", album: "SUMMER PAGE", tracks: "공식 MV", role: "Digital Edit", year: 2024, cover: "assets/images/covers/gosummer-summer-page.jpg", link: "" },
  { artist: "timid mood", album: "우산", tracks: "", role: "REC, Mix", year: 2024, cover: "assets/images/covers/timidmood-umbrella.jpg", link: "" },
  { artist: "timid mood", album: "Wi-Fi", tracks: "", role: "REC, Mix & Master", year: 2024, cover: "assets/images/covers/timidmood-wifi.jpg", link: "" },
  { artist: "timid mood", album: "TEEN MOOD", tracks: "EP 전곡", role: "REC, Mix & Master", year: 2024, cover: "assets/images/covers/timidmood-teen-mood.jpg", link: "" },
  { artist: "딥샤워, 펀치넬로", album: "조금 돌아왔어 (Feat. Skinny Brown)", tracks: "Tr.1", role: "Vocal Mix", year: 2024, cover: "assets/images/covers/deepshower-punchnello.jpg", link: "" },
  { artist: "장예나", album: "My muse is you", tracks: "캐릭터송", role: "Digital Edit", year: 2023, cover: "assets/images/covers/jangyena-my-muse.jpg", link: "" },
  { artist: "timid mood", album: "Profile", tracks: "", role: "Mix", year: 2023, cover: "assets/images/covers/timidmood-profile.jpg", link: "" },
  { artist: "박한음", album: "ㅇㅅㅋ(ASK)", tracks: "", role: "Mix & Master", year: 2023, cover: "assets/images/covers/parkhaneum-osk.jpg", link: "" },
  { artist: "효일 (Hyoil)", album: "Love Sensation", tracks: "EP Tr.2,3", role: "Mix & Master", year: 2023, cover: "assets/images/covers/hyoil-love-sensation.jpg", link: "" },
  { artist: "비라 (BIRA)", album: "letters", tracks: "EP 전곡", role: "Master", year: 2023, cover: "assets/images/covers/bira-letters.jpg", link: "" },
  { artist: "레볼루션 하트", album: "Energetic", tracks: "커버 MV", role: "Mix & Master", year: 2023, cover: "assets/images/covers/revolutionheart-energetic.jpg", link: "" },
  { artist: "레볼루션 하트", album: "흰 눈이 내려와", tracks: "공식 오디오", role: "Digital Edit", year: 2022, cover: "assets/images/covers/revolutionheart-white-snow.jpg", link: "" },
  { artist: "장미", album: "Only You", tracks: "캐릭터송", role: "Mix & Master", year: 2022, cover: "assets/images/covers/jangmi-only-you.jpg", link: "" },
  { artist: "상명대학교 졸업작품", album: "CUPIDO", tracks: "애니메이션 OP", role: "Mix & Master", year: 2022, cover: "assets/images/covers/smu-cupido.jpg", link: "" },
  { artist: "진영 (B1A4)", album: "Let me know (Prod.by 진영)", tracks: "공식 영상", role: "Master", year: 2022, cover: "assets/images/covers/jinyoung-let-me-know.jpg", link: "" },
  { artist: "오르", album: "편지", tracks: "", role: "REC, Digital Edit, Mix & Master", year: 2022, cover: "assets/images/covers/or-letter.jpg", link: "" },
];
