// Discography 목록 — 작업물을 추가하려면 이 배열에 항목을 하나 더 넣으면 됩니다.
// 최신 작업을 위에 두세요. 연도 탭은 지금 꺼져 있고, js/config.js의 showYearTabs로 켤 수 있습니다.
//
//   artist : 아티스트명 (커버 위 상단 작은 글씨)
//   album  : 앨범/싱글 제목
//   tracks : 참여 트랙 번호 (예: "Tr.3,4,6" / 싱글이면 "")
//   role   : 담당 작업 (예: "Mix & Master", "Digital Edit")
//   year   : 발매 연도
//   cover  : 커버 이미지 경로 (assets/images/covers/ 에 넣고 경로 입력, 비우면 임시 커버)
//   link   : 클릭 시 열 음원 링크 (선택, 비우면 클릭 동작 없음)
//
// ※ 아래 항목은 화면 확인용 샘플입니다. 실제 작업물로 바꿔 주세요.
window.DISCOGRAPHY = [
  { artist: "SAMPLE ARTIST", album: "First Light EP", tracks: "Tr.1,2,4", role: "Mix & Master", year: 2026, cover: "", link: "" },
  { artist: "SAMPLE ARTIST", album: "Night Drive", tracks: "", role: "Mixing", year: 2026, cover: "", link: "" },
  { artist: "SAMPLE ARTIST", album: "Paper Moon", tracks: "Tr.3", role: "Vocal Edit", year: 2026, cover: "", link: "" },
  { artist: "SAMPLE ARTIST", album: "Afterglow", tracks: "", role: "Mastering", year: 2025, cover: "", link: "" },
  { artist: "SAMPLE ARTIST", album: "Blue Hour", tracks: "Tr.2,5", role: "Recording & Mix", year: 2025, cover: "", link: "" },
  { artist: "SAMPLE ARTIST", album: "Small Talk", tracks: "", role: "Digital Edit", year: 2025, cover: "", link: "" },
  { artist: "SAMPLE ARTIST", album: "Echoes", tracks: "Tr.1", role: "Mixing", year: 2024, cover: "", link: "" },
];
