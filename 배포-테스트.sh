#!/bin/bash

# 배포 전 빌드 테스트 스크립트

echo "🔨 배포 전 빌드 테스트 시작..."
echo ""

cd "$(dirname "$0")"

# Node.js 확인
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 설치되어 있지 않습니다."
    exit 1
fi

# 의존성 확인
if [ ! -d "node_modules" ]; then
    echo "📦 의존성 설치 중..."
    npm install
fi

# 빌드 실행
echo "🔨 프로덕션 빌드 실행 중..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 빌드 성공!"
    echo ""
    echo "📁 빌드된 파일 위치: dist/"
    echo ""
    echo "🌐 미리보기 실행 중..."
    echo "   브라우저에서 http://localhost:4173 을 열어주세요"
    echo ""
    echo "🛑 종료하려면 Ctrl+C를 누르세요"
    echo ""
    
    npm run preview
else
    echo ""
    echo "❌ 빌드 실패"
    echo "   오류를 확인하고 수정해주세요"
    exit 1
fi

