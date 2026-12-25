// Discography 목록 — 작업물을 추가하려면 이 배열에 항목을 하나 더 넣으면 됩니다.
// 위에 있는 항목부터 화면에 먼저 나옵니다. 연도 탭은 지금 꺼져 있고, js/config.js의 showYearTabs로 켤 수 있습니다.
//
//   artist : 아티스트명 (커버 위 상단 작은 글씨)
//   album  : 앨범/싱글 제목
//   tracks : 참여 트랙 번호 (예: "Tr.3,4,6" / 전체면 "전곡" / 싱글이면 "")
//   role   : 담당 작업 (예: "Mix & Master", "Digital Edit")
//   year   : 발매 연도 (선택, 비우면 표시 안 함)
//   cover  : 커버 이미지 경로 (assets/images/covers/ 에 넣고 경로 입력, 비우면 임시 커버)
//   link   : 클릭 시 열 음원 링크 (선택, 비우면 클릭 동작 없음)
window.DISCOGRAPHY = [
  // 먼저 보여 줄 아티스트 — 순서: 장한음, 위재연, ROYA, REDA, DIVE, KYSB, 새빛, 9001, 오이스터
  // (장한음, DIVE, KYSB는 자료를 받으면 이 순서에 맞춰 추가. 박한음은 장한음과 다른 사람)
  { artist: "위재연, 기리보이", album: "폴라로이드", tracks: "위재연 part", role: "REC, Digital Edit", year: "", cover: "assets/images/covers/wijaeyeon-polaroid.jpg", link: "" },
  { artist: "위재연, 조곤, 원슈타인", album: "Single", tracks: "위재연 part", role: "REC, Digital Edit", year: "", cover: "assets/images/covers/wijaeyeon-single.jpg", link: "" },
  { artist: "로야 (ROYA)", album: "Luck U (feat. LAVEEN)", tracks: "", role: "Master", year: "", cover: "assets/images/covers/roya-luck-u.jpg", link: "" },
  { artist: "REDA", album: "LoveLorn EP", tracks: "Tr.2", role: "Mix", year: "", cover: "assets/images/covers/reda-lovelorn.jpg", link: "" },
  { artist: "새빛", album: "겨울아이", tracks: "", role: "Mix & Master", year: "", cover: "assets/images/covers/saebit-winter-child.jpg", link: "" },
  { artist: "9001", album: "Digital Hello EP", tracks: "Tr.1", role: "Digital Edit", year: "", cover: "assets/images/covers/9001-digital-hello.jpg", link: "" },
  { artist: "오이스터", album: "O.Y.S.T.E.R", tracks: "", role: "REC, Digital Edit", year: "", cover: "assets/images/covers/oyster-oyster.jpg", link: "" },

  // 그 외 작업물
  { artist: "4step", album: "Ilovemy3yes EP", tracks: "전곡", role: "Mix & Master", year: "", cover: "assets/images/covers/4step-ilovemy3yes.jpg", link: "" },
  { artist: "Anke", album: "Dance or Not", tracks: "", role: "Mix & Master", year: "", cover: "assets/images/covers/anke-dance-or-not.jpg", link: "" },
  { artist: "Bira (비라)", album: "Letters EP", tracks: "전곡", role: "Master", year: "", cover: "assets/images/covers/bira-letters.jpg", link: "" },
  { artist: "DH", album: "1 to 1", tracks: "", role: "Mix & Master", year: "", cover: "assets/images/covers/dh-1-to-1.jpg", link: "" },
  { artist: "Hyoil", album: "Love Sensation EP", tracks: "Tr.2,3", role: "Mix & Master", year: "", cover: "assets/images/covers/hyoil-love-sensation.jpg", link: "" },
  { artist: "Naxbon", album: "A Lazy Song", tracks: "", role: "REC", year: "", cover: "assets/images/covers/naxbon-a-lazy-song.jpg", link: "" },
  { artist: "Zior", album: "그날 그 순간 그곳에서 (feat. 무제)", tracks: "", role: "Mix & Master", year: "", cover: "assets/images/covers/zior-that-day.jpg", link: "" },
  { artist: "Zior", album: "잠시만 (feat. 박현우)", tracks: "", role: "Mix & Master", year: "", cover: "assets/images/covers/zior-wait.jpg", link: "" },
  { artist: "yeRm", album: "hazy", tracks: "", role: "Mix & Master", year: "", cover: "assets/images/covers/yerm-hazy.jpg", link: "" },
  { artist: "로엔 (Loeyn)", album: "Silhouette (feat. 박현진)", tracks: "", role: "INST Mix", year: "", cover: "assets/images/covers/loeyn-silhouette.jpg", link: "" },
  { artist: "박한음", album: "ㅇㅅㅋ", tracks: "", role: "Mix & Master", year: "", cover: "assets/images/covers/parkhaneum-osk.jpg", link: "" },
  { artist: "연님", album: "그날 그 밤", tracks: "", role: "Master", year: "", cover: "assets/images/covers/yeonnim-that-night.jpg", link: "" },
  { artist: "오르", album: "편지", tracks: "", role: "REC, Digital Edit, Mix & Master", year: "", cover: "assets/images/covers/or-letter.jpg", link: "" },
];
