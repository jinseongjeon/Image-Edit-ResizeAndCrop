#!/bin/bash

# GitHub에 코드 업로드하는 스크립트

echo "🚀 GitHub에 코드 업로드 시작..."
echo ""

# 현재 디렉토리로 이동
cd "$(dirname "$0")"

# Git 설치 확인
if ! command -v git &> /dev/null; then
    echo "❌ Git이 설치되어 있지 않습니다."
    echo "   다음 링크에서 Git을 설치해주세요: https://git-scm.com/"
    exit 1
fi

echo "✅ Git 확인됨: $(git --version)"
echo ""

# 저장소 URL 입력
echo "📝 GitHub 저장소 URL을 입력해주세요:"
echo "   예: https://github.com/jinseongjeon/Image-Edit-ResizeAndCrop.git"
read -p "> " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ 저장소 URL이 입력되지 않았습니다."
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  저장소 URL: $REPO_URL"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Git 초기화 (이미 되어있으면 스킵)
if [ ! -d ".git" ]; then
    echo "📦 Git 저장소 초기화 중..."
    git init
else
    echo "✅ Git 저장소 이미 초기화됨"
fi

# 파일 추가
echo "📁 파일 추가 중..."
git add .

# 커밋
echo "💾 커밋 중..."
git commit -m "Initial commit: Image Resizer web app" || {
    echo "⚠️  변경사항이 없거나 이미 커밋되어 있습니다."
}

# 브랜치 설정
echo "🌿 브랜치 설정 중..."
git branch -M main

# 원격 저장소 설정
echo "🔗 원격 저장소 연결 중..."
git remote remove origin 2>/dev/null
git remote add origin "$REPO_URL"

# 푸시
echo ""
echo "📤 GitHub에 업로드 중..."
echo "   (인증 정보를 입력하라는 메시지가 나올 수 있습니다)"
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 업로드 완료!"
    echo ""
    echo "🌐 저장소 주소: $REPO_URL"
    echo "   브라우저에서 확인해보세요!"
else
    echo ""
    echo "❌ 업로드 실패"
    echo ""
    echo "💡 문제 해결:"
    echo "   1. 저장소 URL이 올바른지 확인"
    echo "   2. GitHub 인증 정보 확인"
    echo "   3. Personal Access Token 사용 권장"
    echo ""
    echo "   자세한 내용은 GitHub-업로드-가이드.md 참고"
fi

