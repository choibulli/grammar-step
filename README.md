# 레벨업

숙제와 복습으로 매일 한 단계씩 올라가는 중학생 학습 앱. 휴대폰 홈 화면에 설치해서 써요(PWA, 아이폰·안드로이드 공통).

- 학생용: https://choibulli.github.io/grammar-step/ (`index.html`)
- 선생님용: https://choibulli.github.io/grammar-step/parent.html (`parent.html`)

숙제는 선생님용에서 골라 카톡으로 보내고, 학생용의 '숙제 받기'에 붙여넣어요. 결과는 학습 리포트 코드로 돌아와요.
학습 기록은 각 기기에만 저장되고, 이 저장소에는 올라가지 않아요.

## 고칠 때

- `parent.html`은 `index.html`에서 만들어요. `index.html`을 고친 뒤 `node build-parent.mjs`를 실행하세요.
- 배포할 때 `sw.js`의 `CACHE` 번호를 하나 올리세요.
- `localStorage` 키 `grammar-step-v3`와 주제 id(`t1` 등)를 바꾸면 기존 기록이 사라져요.
