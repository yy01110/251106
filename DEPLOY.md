# 🚀 GitHub Pages 배포 가이드

## 방법 1: GitHub 웹사이트에서 배포 (Git 없이)

### 1단계: 프로젝트 빌드

터미널에서 다음 명령어를 실행하세요:

```bash
cd /Users/ga-eun/Desktop/today
npm run build
```

빌드가 완료되면 `dist` 폴더가 생성됩니다.

### 2단계: GitHub 저장소 생성

1. https://github.com 접속 및 로그인
2. 오른쪽 상단 `+` 버튼 클릭 → `New repository` 선택
3. 저장소 이름 입력 (예: `multiplication-rain-game`)
4. `Public` 선택
5. `Create repository` 클릭

### 3단계: 파일 업로드

#### 옵션 A: GitHub 웹에서 직접 업로드

1. 생성된 저장소 페이지에서 `uploading an existing file` 클릭
2. `today` 폴더의 모든 파일을 드래그 앤 드롭
   - **주의**: `node_modules` 폴더는 제외!
   - `.gitignore` 파일이 자동으로 제외해줍니다
3. `Commit changes` 클릭

#### 옵션 B: GitHub Desktop 사용 (권장)

1. GitHub Desktop 다운로드: https://desktop.github.com
2. GitHub Desktop 실행 및 로그인
3. `File` → `Add Local Repository` 선택
4. `today` 폴더 선택
5. `Publish repository` 클릭

### 4단계: GitHub Pages 설정

1. 저장소 페이지에서 `Settings` 탭 클릭
2. 왼쪽 메뉴에서 `Pages` 클릭
3. `Source` 섹션에서:
   - `Deploy from a branch` 선택
   - Branch: `main` (또는 `master`) 선택
   - Folder: `/ (root)` 선택
4. `Save` 클릭

### 5단계: dist 폴더 배포

**중요**: GitHub Pages는 루트 폴더나 `docs` 폴더만 배포할 수 있습니다.

#### 방법 A: dist 폴더를 docs로 변경

```bash
cd /Users/ga-eun/Desktop/today
npm run build
mv dist docs
```

그 다음 GitHub에 업로드하고, Pages 설정에서 Folder를 `/docs`로 선택

#### 방법 B: gh-pages 브랜치 사용 (자동화)

아래 "방법 2" 참조

---

## 방법 2: 명령어로 자동 배포 (Git 설치 필요)

### 1단계: Git 설치 확인

터미널에서:

```bash
git --version
```

Git이 없다면 설치:
- macOS: Xcode Command Line Tools 설치 메시지가 나타나면 설치
- 또는 https://git-scm.com 에서 다운로드

### 2단계: Git 초기화

```bash
cd /Users/ga-eun/Desktop/today
git init
git add .
git commit -m "Initial commit: 구구단 산성비 게임"
```

### 3단계: GitHub 저장소 연결

GitHub에서 저장소를 만든 후:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 4단계: gh-pages 패키지 설치

```bash
npm install --save-dev gh-pages
```

### 5단계: 자동 배포

```bash
npm run deploy
```

이 명령어는:
1. 프로젝트를 빌드하고
2. `gh-pages` 브랜치를 생성하고
3. 빌드된 파일을 자동으로 배포합니다

### 6단계: GitHub Pages 설정

1. 저장소 Settings → Pages
2. Source: `gh-pages` 브랜치 선택
3. Folder: `/ (root)` 선택
4. Save

### 배포 완료!

5-10분 후 다음 주소에서 게임을 플레이할 수 있습니다:

```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

---

## 방법 3: Vercel/Netlify 배포 (가장 쉬움)

### Vercel 배포

1. https://vercel.com 접속 및 GitHub 계정으로 로그인
2. `New Project` 클릭
3. GitHub 저장소 선택
4. Framework Preset: `Vite` 자동 감지
5. `Deploy` 클릭
6. 완료! 자동으로 URL이 생성됩니다

### Netlify 배포

1. https://netlify.com 접속 및 GitHub 계정으로 로그인
2. `Add new site` → `Import an existing project`
3. GitHub 저장소 선택
4. Build command: `npm run build`
5. Publish directory: `dist`
6. `Deploy site` 클릭
7. 완료!

---

## 🎯 추천 방법

### 초보자라면:
→ **Vercel 또는 Netlify** (가장 쉽고 자동화)

### Git을 사용할 수 있다면:
→ **방법 2 (gh-pages 자동 배포)**

### Git이 없다면:
→ **방법 1 (수동 업로드)** 또는 **Vercel/Netlify**

---

## 📝 배포 후 업데이트 방법

### Vercel/Netlify
- GitHub에 push하면 자동으로 재배포됩니다

### gh-pages
```bash
npm run deploy
```

### 수동 업로드
1. `npm run build`
2. `dist` 폴더의 파일을 GitHub에 다시 업로드

---

## 🔧 문제 해결

### 페이지가 비어있어요
- `vite.config.ts`의 `base` 설정 확인
- 저장소 이름과 일치하는지 확인

### 404 에러가 나요
- GitHub Pages 설정에서 올바른 브랜치와 폴더 선택 확인
- 5-10분 정도 기다려보세요

### CSS가 안 먹혀요
- `base: './'` 설정이 되어있는지 확인
- 빌드를 다시 해보세요

---

## 📞 도움이 필요하면

1. GitHub Pages 공식 문서: https://pages.github.com
2. Vite 배포 가이드: https://vitejs.dev/guide/static-deploy.html
3. Vercel 문서: https://vercel.com/docs
4. Netlify 문서: https://docs.netlify.com

---

**행운을 빕니다! 🚀**

