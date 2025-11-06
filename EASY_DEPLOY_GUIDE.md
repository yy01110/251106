# 🚀 가장 쉬운 배포 방법 (Git 설치 없이)

## 현재 상황
- ❌ Git이 설치되어 있지 않음 (Xcode Command Line Tools 필요)
- ✅ 프로젝트 코드는 준비 완료
- ✅ GitHub 저장소 생성 완료: https://github.com/yy01110/251106.git
- ✅ GitHub 계정: yungaeun33@gmail.com

---

## 🎯 추천 방법: GitHub Desktop (5분 완성!)

### 왜 GitHub Desktop?
- ✅ Git 설치 불필요
- ✅ 클릭 몇 번으로 업로드
- ✅ 시각적으로 쉬움
- ✅ 무료

---

## 📋 단계별 가이드

### STEP 1: GitHub Desktop 다운로드 및 설치

1. **다운로드**
   - 브라우저에서 접속: https://desktop.github.com
   - `Download for macOS` 클릭
   - 다운로드 완료 대기

2. **설치**
   - 다운로드한 파일 실행
   - GitHub Desktop을 Applications 폴더로 드래그
   - 설치 완료!

3. **실행**
   - Applications 폴더에서 GitHub Desktop 실행
   - 처음 실행 시 보안 경고가 나오면 `열기` 클릭

---

### STEP 2: GitHub 로그인

1. **Sign in to GitHub.com** 클릭

2. **브라우저에서 로그인**
   - Email: `yungaeun33@gmail.com`
   - Password: [GitHub 비밀번호 입력]

3. **권한 승인**
   - `Authorize desktop` 클릭

4. **설정 완료**
   - Name: `yy01110` (또는 원하는 이름)
   - Email: `yungaeun33@gmail.com`
   - `Continue` 클릭

---

### STEP 3: 로컬 저장소 추가

1. **메뉴 선택**
   - `File` → `Add Local Repository...` 클릭

2. **폴더 선택**
   - `Choose...` 버튼 클릭
   - `/Users/ga-eun/Desktop/today` 폴더 선택
   - `Add Repository` 클릭

3. **저장소 생성 (처음이라면)**
   - "This directory does not appear to be a Git repository" 메시지가 나오면
   - `Create a Repository` 클릭
   - Name: `251106`
   - Description: `초등학생을 위한 구구단 산성비 게임`
   - Git Ignore: `Node` 선택 (중요!)
   - `Create Repository` 클릭

---

### STEP 4: GitHub에 업로드

1. **Publish Repository**
   - 상단의 `Publish repository` 버튼 클릭

2. **저장소 설정**
   - Name: `251106`
   - Description: `초등학생을 위한 구구단 산성비 게임`
   - ⚠️ **중요**: `Keep this code private` 체크 **해제** (공개로 설정)
   - Organization: `yy01110` 선택

3. **업로드**
   - `Publish Repository` 클릭
   - 업로드 진행... (1-2분 소요)
   - ✅ 완료!

---

### STEP 5: GitHub에서 확인

1. **브라우저에서 확인**
   - https://github.com/yy01110/251106 접속
   - 파일들이 업로드되었는지 확인
   - `src/` 폴더, `package.json` 등이 보이면 성공!

---

## 🚀 다음 단계: Vercel로 배포

### STEP 1: Vercel 접속

1. 브라우저에서 https://vercel.com 접속
2. `Sign Up` 클릭

### STEP 2: GitHub 연동

1. `Continue with GitHub` 클릭
2. GitHub 계정으로 로그인 (`yungaeun33@gmail.com`)
3. `Authorize Vercel` 클릭

### STEP 3: 프로젝트 Import

1. `Add New...` → `Project` 클릭
2. `Import Git Repository` 섹션에서 `251106` 찾기
3. `Import` 클릭

### STEP 4: 빌드 설정

자동으로 감지되지만, 확인하세요:
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### STEP 5: 배포!

1. `Deploy` 버튼 클릭
2. 빌드 진행 중... (2-3분 소요)
3. 🎉 배포 완료!

### STEP 6: URL 확인

배포가 완료되면 자동으로 생성된 URL:
```
https://251106.vercel.app
```
또는
```
https://251106-yy01110.vercel.app
```

이 URL을 친구들과 공유하세요! 🎮

---

## 🔄 코드 수정 후 업데이트 방법

### 1. 코드 수정
- VSCode나 다른 에디터에서 코드 수정

### 2. GitHub Desktop에서 확인
- GitHub Desktop을 열면 변경사항이 자동으로 표시됨

### 3. Commit
- 왼쪽 하단에 Commit message 입력
  - 예: "게임 난이도 조정"
- `Commit to main` 클릭

### 4. Push
- 상단의 `Push origin` 버튼 클릭

### 5. 자동 재배포
- Vercel이 자동으로 새 버전을 배포! ✨
- 2-3분 후 변경사항이 반영됨

---

## 📱 모바일에서 테스트

배포된 게임은 모바일에서도 작동합니다!

1. 스마트폰에서 배포된 URL 접속
2. 홈 화면에 추가 (PWA처럼 사용 가능)
3. 친구들에게 QR 코드로 공유

**QR 코드 생성:**
- https://www.qr-code-generator.com
- 배포된 URL 입력
- QR 코드 다운로드

---

## ❓ 문제 해결

### Q: GitHub Desktop이 저장소를 인식하지 못해요
**A:** 
1. `File` → `Add Local Repository` 대신
2. `Create a Repository` 선택
3. 폴더 선택 후 생성

### Q: "Keep this code private"를 체크했는데 공개하고 싶어요
**A:**
1. https://github.com/yy01110/251106/settings 접속
2. 맨 아래 `Change visibility` → `Change to public`

### Q: Vercel에서 빌드 에러가 나요
**A:**
1. Vercel 대시보드에서 빌드 로그 확인
2. `node_modules/`가 GitHub에 업로드되었는지 확인
3. `.gitignore` 파일이 제대로 설정되었는지 확인

### Q: 배포된 사이트가 비어있어요
**A:**
1. 브라우저 캐시 삭제 (Cmd + Shift + R)
2. 5분 정도 기다린 후 다시 접속
3. Vercel 대시보드에서 배포 상태 확인

---

## ✅ 완료 체크리스트

- [ ] GitHub Desktop 설치 완료
- [ ] GitHub 로그인 완료
- [ ] 로컬 저장소 추가 완료
- [ ] GitHub에 코드 업로드 완료
- [ ] GitHub에서 파일 확인 완료
- [ ] Vercel 계정 생성 완료
- [ ] GitHub-Vercel 연동 완료
- [ ] 프로젝트 배포 완료
- [ ] 배포된 URL 확인 완료
- [ ] 게임 정상 작동 테스트 완료
- [ ] URL 친구들과 공유! 🎉

---

## 🎊 배포 완료 후

### 공유하기
- 카카오톡으로 URL 전송
- SNS에 게시
- QR 코드 생성하여 공유

### 통계 확인
- Vercel 대시보드에서 방문자 수 확인
- 어느 나라에서 접속했는지 확인 가능

### 도메인 연결 (선택사항)
- Vercel에서 커스텀 도메인 연결 가능
- 예: `gugudangame.com` → `251106.vercel.app`

---

**배포 성공을 기원합니다! 🚀**

문제가 있으면 언제든 질문하세요!

