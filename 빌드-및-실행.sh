#!/bin/bash

# Image Resizer - 한글 스크립트
# 가장 간단한 실행 방법

echo "🚀 이미지 리사이저 시작 중..."

cd "$(dirname "$0")"

# Node.js 확인
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 필요합니다. https://nodejs.org/ 에서 설치해주세요."
    exit 1
fi

# 의존성 설치 (처음 한 번만)
if [ ! -d "node_modules" ]; then
    echo "📦 패키지 설치 중 (처음 실행 시 시간이 걸릴 수 있습니다)..."
    npm install
fi

# 개발 서버 실행
echo ""
echo "✅ 준비 완료!"
echo "📱 브라우저가 자동으로 열립니다..."
echo "🛑 종료하려면 Ctrl+C를 누르세요"
echo ""

sleep 2 && open "http://localhost:5173" 2>/dev/null &
npm run dev

