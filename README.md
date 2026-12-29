# 레벨업

숙제와 복습으로 매일 한 단계씩 올라가는 중학생 학습 앱. 휴대폰 홈 화면에 설치해서 써요(PWA, 아이폰·안드로이드 공통).

- 학생용: https://choibulli.github.io/grammar-step/ (`index.html`)
- 선생님용: https://choibulli.github.io/grammar-step/parent.html (`parent.html`)

숙제는 선생님용에서 골라 카톡으로 보내고, 학생용의 '숙제 받기'에 붙여넣어요. 결과는 학습 리포트 코드로 돌아와요.
학습 기록은 이 저장소에 올라가지 않아요.

두 폰 자동 연결은 `index.html`의 `SYNC`에 Firebase 프로젝트 정보를 넣으면 켜져요. 비워 두면 카톡 방식만 써요. 보안 규칙은 `firestore.rules`에 있어요.

'매일 단어 숙제'는 책 이름, 시작 번호, 하루 개수, 쉬는 요일을 한 번 보내면 아이 앱이 날짜를 보고 그날 분량을 보여줘요. 시판 교재의 단어 목록은 저작권 때문에 이 저장소에 넣지 않아요.

'방학 계획표'의 기본 일정은 `planBase()`에 있고, 선생님이 고친 줄과 체크만 두 폰 사이에 오가요. 보안 규칙은 그대로예요.

## 고칠 때

- `planBase()`가 만드는 줄의 순서를 바꾸지 마세요. 저장된 체크가 다른 줄에 붙어요.
- `parent.html`은 `index.html`에서 만들어요. `index.html`을 고친 뒤 `node build-parent.mjs`를 실행하세요.
- 배포할 때 `sw.js`의 `CACHE` 번호를 하나 올리세요.
- 종합 레벨 테스트(`PLACE`)는 문제 순서를 바꾸거나 끼워 넣지 말고 문장만 고치세요. 예전 결과가 어긋나요.
- `localStorage` 키 `grammar-step-v3`와 주제 id(`t1` 등)를 바꾸면 기존 기록이 사라져요.
