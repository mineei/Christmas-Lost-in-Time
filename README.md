# Christmas Lost in Time

정적 웹게임입니다. 빌드 과정 없이 폴더 그대로 올리면 동작합니다.

## 폴더 구조
```
index.html      ← 진입점(루트에 있어야 함)
style.css
game.js
assets/img/     ← 이미지 30개 (모두 상대 경로로 참조)
.nojekyll       ← GitHub Pages가 파일을 가공하지 않게 함
```

## 배포 (GitHub Pages)
1. 새 저장소를 만들고 이 폴더의 내용(폴더 자체가 아니라 안의 파일)을 저장소 루트에 올립니다.
2. Settings → Pages → Branch를 `main` / `/ (root)`로 지정합니다.
3. `https://<계정>.github.io/<저장소>/`에서 확인합니다.
Netlify / Cloudflare Pages는 폴더를 끌어다 놓으면 됩니다.

## 체크리스트
- [ ] 저장소 루트에 `index.html`이 있다
- [ ] 주소 끝이 `/`로 끝나는 주소로 접속한다 (`.../저장소/`)
- [ ] 파일 이름 대소문자가 그대로다 (호스팅은 대소문자를 구분)
- [ ] `assets/img` 안의 파일이 모두 올라갔다 (30개)
- [ ] 폰트는 Google Fonts를 외부에서 불러온다. 차단된 환경에서는 기본 글꼴로 보인다
- [ ] 소리는 브라우저 정책상 첫 터치/클릭 이후에 나온다
- [ ] 코드에 `/assets/...`처럼 `/`로 시작하는 경로를 새로 넣지 않는다 (하위 경로에서 깨짐)
