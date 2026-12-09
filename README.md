# 크리스마스 상자 100

크리스마스 놀이 100가지를 담은 정적 사이트예요. 빌드도 서버도 없이 GitHub Pages에 올리면 바로 열려요.

## 배포
1. 새 저장소를 만들고 이 폴더 안의 파일을 전부 올려요(`index.html`이 저장소 맨 위에 오게).
2. 저장소 Settings → Pages → Branch를 `main` / `(root)`로 저장해요.
3. 1~2분 뒤 `https://아이디.github.io/저장소이름/`에서 열려요.
4. `index.html`, `play.html`의 `og:image` 주소를 실제 주소로 바꾸면 카톡 미리보기 그림이 떠요.

## 방문 수, 공유 수
`config.js`의 `---`를 GoatCounter 코드로 바꾸면 집계돼요. 이 주소는 공개값이라 `.env`가 필요 없어요.

- 페이지: `/`(홈), `/play/상자이름`
- 이벤트: `상자이름-done`(끝까지 함), `-share`(링크 보냄), `-from-link`(받은 링크로 들어옴), `-image`(이미지 저장), `-bingo`(빙고 완성), `-made`(카드 만듦), `home-lucky`

## 상자 추가하기
`data/` 파일에 한 줄씩 추가하면 홈에 자동으로 생겨요. 번호는 종류가 고루 섞이도록 자동으로 매겨져요.

| 종류 | 파일 | 형식 |
|---|---|---|
| 유형 테스트 | data/tests.js | 축 2~4개, 축마다 질문 홀수 개, 유형은 2^축 개 |
| 월드컵 | data/cups.js | 후보 16개(2의 거듭제곱) |
| 뽑기 | data/picks.js | `결과\|설명` 한 줄씩, mode: daily / name / random |
| 퀴즈 | data/quiz.js | [질문, 보기, 정답 번호, 해설] |
| 밸런스, 이름 짓기, 빙고, 카드 | data/more.js | 파일 안 설명 참고 |

## 공유 방식
결과는 주소의 `#` 뒤에 담겨요. `#` 뒤는 서버로 전송되지 않아서 DB 없이도 친구가 결과를 열어 볼 수 있어요. 카드 메시지도 링크 안에만 있어요.

## 글꼴
Jua, Nanum Pen Script, IBM Plex Sans KR(모두 SIL OFL 1.1, 상업적 사용 가능)을 Google Fonts에서 불러와요.
