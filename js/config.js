// 사이트 기본 설정 — 연락처와 문의 양식 전송 방식
window.SITE_CONFIG = {
  // 문의를 받을 이메일 주소
  email: "starfy938@naver.com",

  // 문의 양식 전송 주소 (Formspree 등). 예: "https://formspree.io/f/xxxxxxx"
  // 비워 두면 '문의 보내기'를 눌렀을 때 작성 내용이 채워진 메일 앱이 열립니다.
  formEndpoint: "https://formspree.io/f/moewyldn",

  // Discography 연도 탭 표시 여부 (작업물이 많아지면 true로 바꾸면 다시 나타남)
  showYearTabs: false,

  // 푸터에 표시할 링크 (url을 비워 두면 표시되지 않음)
  links: [
    { label: "Instagram", url: "" },
    { label: "YouTube", url: "" },
    { label: "SoundCloud", url: "" },
  ],
};
