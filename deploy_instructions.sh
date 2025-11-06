#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║     🚀 구구단 산성비 게임 - GitHub 자동 배포 스크립트      ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
echo "GitHub 계정: yungaeun33@gmail.com"
echo "저장소: https://github.com/yy01110/251106.git"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 단계 1: Git 설정"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Git 사용자 정보 설정
git config --global user.email "yungaeun33@gmail.com"
git config --global user.name "yy01110"

echo "✅ Git 사용자 정보 설정 완료"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 단계 2: Git 저장소 초기화"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Git 초기화
git init

echo "✅ Git 저장소 초기화 완료"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 단계 3: 파일 추가"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 모든 파일 추가
git add .

echo "✅ 파일 추가 완료"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 단계 4: 커밋"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 커밋
git commit -m "Initial commit: 구구단 산성비 게임"

echo "✅ 커밋 완료"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 단계 5: GitHub 저장소 연결"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 원격 저장소 추가
git remote add origin https://github.com/yy01110/251106.git

# 브랜치 이름 설정
git branch -M main

echo "✅ GitHub 저장소 연결 완료"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 단계 6: GitHub에 업로드"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "⚠️  GitHub 로그인이 필요합니다!"
echo ""
echo "방법 1: GitHub CLI 사용 (권장)"
echo "  gh auth login"
echo ""
echo "방법 2: Personal Access Token 사용"
echo "  Username: yy01110"
echo "  Password: [Personal Access Token]"
echo ""
echo "다음 명령어를 실행하세요:"
echo "  git push -u origin main"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

