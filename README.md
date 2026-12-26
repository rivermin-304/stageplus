# StagePlus+ SoundLab

*Studio precision, Stage emotion*

작업 소개·홍보용 웹사이트. 순수 HTML/CSS/JS라 빌드 도구 없이 그대로 호스팅할 수 있습니다.

## 구성
| 섹션 | 내용 |
|---|---|
| Intro | 슬로건 → 로고 순차 등장, 움직이는 파형, 반짝이는 + 배경 |
| Philosophy | 가치관 소개 문구 |
| Discography | 작업물 그리드, 커버에 커서를 올리면 참여 트랙·담당 작업 표시 |
| Contact | 사이트 내 문의 양식 |

## 파일
```
index.html              페이지 구조 (Philosophy 문구 등)
css/style.css           디자인 (맨 위 :root 에서 색상 변경)
js/config.js            이메일, 문의 양식 전송 주소, SNS 링크
js/discography.js       작업물 목록 ← 업데이트는 주로 여기
js/main.js              동작 로직
assets/images/covers/   앨범 커버 이미지
```

## 작업물 추가하기
1. 커버 이미지를 `assets/images/covers/`에 넣습니다 (정사각형 권장, 600px 이상).
2. `js/discography.js` 배열 맨 위에 항목을 추가합니다.
   ```js
   { artist: "LOCO", album: "앨범명", tracks: "Tr.3,4", role: "Mix & Master", year: 2026, cover: "assets/images/covers/파일명.jpg", link: "" },
   ```
   연도 탭은 꺼져 있으며, `js/config.js`의 `showYearTabs`를 `true`로 바꾸면 연도별로 나뉩니다.

## 수정 후 올리기 전에
`css`나 `js` 파일을 고쳤다면 `index.html`에 있는 `?v=20261226-1` 4곳의 번호를 새로 바꿔 주세요. 그래야 방문자 브라우저에 저장된 예전 파일 대신 새 내용이 보입니다.

## 문의 양식
- `js/config.js`의 `formEndpoint`가 비어 있으면, 제출 시 작성 내용이 채워진 메일 앱이 열립니다.
- [Formspree](https://formspree.io) 등에서 무료 폼을 만들고 주소를 `formEndpoint`에 넣으면 사이트에서 바로 접수되어 메일로 전달됩니다.

## 로컬 실행
```
python -m http.server 8000
```
