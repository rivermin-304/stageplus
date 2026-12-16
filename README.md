# starty-portfolio

음악 포트폴리오 사이트 (순수 HTML/CSS/JS, 빌드 도구 없음)

## 구조
```
index.html          페이지 구조 (소개글, 연락처, SNS 링크 수정)
css/style.css       디자인 (상단 :root 색상 변수로 테마 변경)
js/tracks.js        트랙 목록 데이터
js/main.js          플레이어·영상·애니메이션 로직
assets/audio/       mp3 파일
assets/images/      profile.jpg, 커버 이미지
```

## 콘텐츠 채우기
- **트랙**: `assets/audio/`에 mp3를 넣고 `js/tracks.js`의 `src`에 경로 입력 (예: `"assets/audio/midnight.mp3"`)
- **프로필 사진**: `assets/images/profile.jpg`
- **영상**: `index.html`의 `<div class="video" data-id="">`에 YouTube 영상 ID 입력
- **연락처/SNS**: `index.html`의 Contact 섹션

## 로컬 실행
```
npx serve .
```
또는 `python -m http.server 8000`
