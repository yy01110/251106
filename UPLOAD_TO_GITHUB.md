# 🚀 GitHub 저장소에 업로드하기

## 저장소 정보
- **URL**: https://github.com/yy01110/251106.git
- **상태**: 비어있음 (새 저장소)

---

## 방법 1: Git 명령어로 업로드 (추천)

### 1단계: Git 초기화 및 파일 추가

터미널을 열고 다음 명령어를 실행하세요:

```bash
cd /Users/ga-eun/Desktop/today

# Git 초기화
git init

# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: 구구단 산성비 게임"
```

### 2단계: GitHub 저장소 연결

```bash
# 원격 저장소 추가
git remote add origin https://github.com/yy01110/251106.git

# 브랜치 이름 설정
git branch -M main

# GitHub에 업로드
git push -u origin main
```

### 3단계: GitHub 로그인

명령어 실행 중 GitHub 로그인을 요청하면:
- Username: `yy01110`
- Password: Personal Access Token (PAT) 사용

**Personal Access Token 만들기:**
1. GitHub 접속 → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token (classic)
4. 권한 선택: `repo` 전체 체크
5. Generate token
6. 생성된 토큰 복사 (한 번만 표시됨!)

---

## 방법 2: GitHub Desktop 사용 (가장 쉬움)

### 1단계: GitHub Desktop 설치

https://desktop.github.com 에서 다운로드 및 설치

### 2단계: 저장소 추가

1. GitHub Desktop 실행
2. `File` → `Add Local Repository`
3. `/Users/ga-eun/Desktop/today` 선택
4. "Create a repository" 클릭

### 3단계: 저장소 설정

- Name: `251106`
- Description: `초등학생을 위한 구구단 산성비 게임`
- Git Ignore: Node (자동으로 node_modules 제외)
- `Create Repository` 클릭

### 4단계: GitHub에 업로드

1. `Publish repository` 클릭
2. Name: `251106`
3. `Keep this code private` 체크 해제 (공개)
4. `Publish Repository` 클릭

### 5단계: 기존 저장소와 연결

이미 GitHub에 저장소가 있으므로:

1. GitHub Desktop에서 `Repository` → `Repository settings`
2. `Remote` 탭
3. Primary remote repository (origin):
   - URL: `https://github.com/yy01110/251106.git`
4. `Save` 클릭
5. `Push origin` 클릭

---

## 방법 3: GitHub 웹사이트에서 직접 업로드

### 1단계: 저장소 페이지 접속

https://github.com/yy01110/251106 접속

### 2단계: 파일 업로드

1. `uploading an existing file` 클릭
2. `/Users/ga-eun/Desktop/today` 폴더의 모든 파일을 드래그 앤 드롭

**⚠️ 중요: 다음 폴더/파일은 제외하세요:**
- `node_modules/` (너무 큼)
- `dist/` (빌드 파일, 나중에 자동 생성)
- `.DS_Store` (macOS 시스템 파일)

**업로드할 파일:**
- `src/` 폴더 전체
- `public/` 폴더 (있다면)
- `index.html`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `tsconfig.node.json`
- `vite.config.ts`
- `.gitignore`
- `README.md`
- `DEPLOY.md`
- `GITHUB_DEPLOY_GUIDE.md`
- 기타 설정 파일

### 3단계: 커밋

- Commit message: `Initial commit: 구구단 산성비 게임`
- `Commit changes` 클릭

---

## 업로드 후 확인사항

✅ 저장소 페이지에서 파일 확인
✅ `src/` 폴더가 보이는지 확인
✅ `package.json` 파일이 있는지 확인
✅ `node_modules/` 폴더가 없는지 확인

---

## 다음 단계: Vercel로 배포

### 1단계: Vercel 접속

https://vercel.com 접속

### 2단계: GitHub 연동

1. `Sign Up` 또는 `Login`
2. `Continue with GitHub` 선택
3. GitHub 계정으로 로그인

### 3단계: 프로젝트 Import

1. `Add New...` → `Project` 클릭
2. GitHub 저장소 목록에서 `251106` 찾기
3. `Import` 클릭

### 4단계: 빌드 설정 확인

- Framework Preset: `Vite` (자동 감지)
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### 5단계: 배포

1. `Deploy` 클릭
2. 2-3분 대기
3. 배포 완료! 🎉

### 6단계: URL 확인

배포가 완료되면 자동으로 생성된 URL:
```
https://251106.vercel.app
```
또는
```
https://251106-yy01110.vercel.app
```

---

## 문제 해결

### Git 명령어 실행 시 오류

**오류: "git: command not found"**
- Git이 설치되지 않음
- 해결: `xcode-select --install` 실행 또는 GitHub Desktop 사용

**오류: "Permission denied"**
- GitHub 로그인 필요
- 해결: Personal Access Token 생성 및 사용

**오류: "remote origin already exists"**
- 이미 원격 저장소가 설정됨
- 해결: `git remote remove origin` 후 다시 추가

### GitHub Desktop 오류

**오류: "Repository not found"**
- 저장소 이름 확인
- GitHub 로그인 확인

### 웹 업로드 오류

**오류: "File too large"**
- `node_modules/` 폴더를 업로드하려고 함
- 해결: `node_modules/` 제외하고 업로드

---

## 자동 배포 설정

GitHub에 코드를 업로드한 후 Vercel을 연동하면:

✨ **자동 배포 활성화!**
- GitHub에 push할 때마다 자동으로 재배포
- Pull Request마다 미리보기 URL 생성
- 실시간 빌드 로그 확인 가능

---

## 배포 완료 체크리스트

- [ ] GitHub에 코드 업로드 완료
- [ ] `node_modules/` 폴더가 업로드되지 않았는지 확인
- [ ] Vercel 계정 생성
- [ ] GitHub 저장소 연동
- [ ] 프로젝트 배포 완료
- [ ] 배포된 URL 확인
- [ ] 게임 정상 작동 테스트
- [ ] URL 공유!

---

**배포 성공을 기원합니다! 🚀**

