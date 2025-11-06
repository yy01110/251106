# 🚀 가장 쉬운 GitHub 배포 방법

## ⭐ 추천: Vercel로 배포하기 (5분 완성!)

Vercel은 GitHub와 연동하여 자동으로 배포해주는 무료 서비스입니다.

### 📋 단계별 가이드

#### 1단계: GitHub에 코드 업로드

**방법 A: GitHub Desktop 사용 (가장 쉬움)**

1. **GitHub Desktop 다운로드**
   - https://desktop.github.com 접속
   - 다운로드 및 설치
   - GitHub 계정으로 로그인

2. **프로젝트 추가**
   - `File` → `Add Local Repository` 클릭
   - `/Users/ga-eun/Desktop/today` 폴더 선택
   - "Create a repository" 버튼 클릭
   - Repository name: `multiplication-rain-game` (원하는 이름)
   - `Create Repository` 클릭

3. **GitHub에 업로드**
   - `Publish repository` 버튼 클릭
   - `Keep this code private` 체크 해제 (공개)
   - `Publish Repository` 클릭
   - 완료! 🎉

**방법 B: GitHub 웹사이트에서 직접 업로드**

1. **GitHub 저장소 생성**
   - https://github.com 접속 및 로그인
   - 오른쪽 상단 `+` → `New repository`
   - Repository name: `multiplication-rain-game`
   - Public 선택
   - `Create repository` 클릭

2. **파일 업로드**
   - `uploading an existing file` 클릭
   - `today` 폴더의 **모든 파일**을 드래그 앤 드롭
   - ⚠️ **주의**: `node_modules` 폴더는 **제외**하세요!
   - Commit message: "Initial commit"
   - `Commit changes` 클릭

---

#### 2단계: Vercel로 배포

1. **Vercel 접속**
   - https://vercel.com 접속
   - `Sign Up` 클릭
   - `Continue with GitHub` 선택
   - GitHub 계정으로 로그인

2. **프로젝트 배포**
   - `Add New...` → `Project` 클릭
   - GitHub 저장소 목록에서 `multiplication-rain-game` 찾기
   - `Import` 클릭
   - Framework Preset: `Vite` (자동 감지됨)
   - `Deploy` 클릭

3. **배포 완료!** 🎉
   - 2-3분 후 배포 완료
   - 자동으로 생성된 URL 확인 (예: `https://multiplication-rain-game.vercel.app`)
   - 이 URL을 친구들과 공유하세요!

---

## 🎯 배포 후 업데이트 방법

### GitHub Desktop 사용 중이라면:

1. 코드 수정
2. GitHub Desktop에서 변경사항 확인
3. Commit message 입력
4. `Commit to main` 클릭
5. `Push origin` 클릭
6. Vercel이 자동으로 재배포! ✨

### 웹에서 업로드했다면:

1. GitHub 저장소 페이지 접속
2. 수정할 파일 클릭
3. 연필 아이콘 클릭하여 수정
4. `Commit changes` 클릭
5. Vercel이 자동으로 재배포! ✨

---

## 🔧 다른 배포 옵션

### 옵션 1: Netlify (Vercel과 비슷)

1. https://netlify.com 접속
2. GitHub 계정으로 로그인
3. `Add new site` → `Import an existing project`
4. GitHub 저장소 선택
5. Build command: `npm run build`
6. Publish directory: `dist`
7. `Deploy site` 클릭

### 옵션 2: GitHub Pages

**장점**: GitHub에서 제공하는 무료 호스팅
**단점**: 설정이 조금 더 복잡함

자세한 방법은 `DEPLOY.md` 파일을 참고하세요.

---

## 📱 배포된 사이트 공유하기

배포가 완료되면:

1. **URL 복사**
   - Vercel: `https://your-project.vercel.app`
   - Netlify: `https://your-project.netlify.app`
   - GitHub Pages: `https://username.github.io/repo-name`

2. **공유 방법**
   - 카카오톡, 문자로 URL 전송
   - QR 코드 생성: https://www.qr-code-generator.com
   - SNS에 게시

---

## ❓ 자주 묻는 질문

### Q: 배포 비용이 드나요?
A: 아니요! Vercel, Netlify, GitHub Pages 모두 무료입니다.

### Q: 도메인을 바꿀 수 있나요?
A: 네! Vercel/Netlify 설정에서 커스텀 도메인을 연결할 수 있습니다.

### Q: 모바일에서도 작동하나요?
A: 네! 반응형 디자인으로 모든 기기에서 작동합니다.

### Q: 배포 후 수정하려면?
A: GitHub에 코드를 업데이트하면 자동으로 재배포됩니다.

### Q: 사이트가 안 열려요
A: 배포 후 2-5분 정도 기다려보세요. 여전히 안 되면 빌드 로그를 확인하세요.

---

## 🎉 완료 체크리스트

- [ ] GitHub에 코드 업로드 완료
- [ ] Vercel/Netlify 계정 생성
- [ ] 프로젝트 배포 완료
- [ ] 배포된 URL 확인
- [ ] 게임이 정상 작동하는지 테스트
- [ ] URL을 친구들과 공유!

---

## 💡 팁

1. **커스텀 도메인**: Vercel에서 무료로 `.vercel.app` 도메인 사용 가능
2. **자동 배포**: GitHub에 push하면 자동으로 재배포됨
3. **미리보기**: Pull Request마다 미리보기 URL 자동 생성
4. **분석**: Vercel Analytics로 방문자 수 확인 가능

---

**배포 성공을 기원합니다! 🚀**

문제가 있으면 `DEPLOY.md` 파일의 상세 가이드를 참고하세요.

