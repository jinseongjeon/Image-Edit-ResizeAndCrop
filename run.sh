#!/bin/bash

# Image Resizer - 실행 스크립트
# Mac OS용 즉시 실행 가능한 스크립트

echo "🚀 Image Resizer 시작 중..."

# 현재 디렉토리 확인
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Node.js 설치 확인
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 설치되어 있지 않습니다."
    echo "다음 링크에서 Node.js를 설치해주세요: https://nodejs.org/"
    exit 1
fi

# npm 설치 확인
if ! command -v npm &> /dev/null; then
    echo "❌ npm이 설치되어 있지 않습니다."
    exit 1
fi

echo "✅ Node.js 버전: $(node --version)"
echo "✅ npm 버전: $(npm --version)"

# node_modules 확인 및 설치
if [ ! -d "node_modules" ]; then
    echo "📦 의존성 패키지 설치 중..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 패키지 설치 실패"
        exit 1
    fi
    echo "✅ 패키지 설치 완료"
else
    echo "✅ 의존성 패키지 확인됨"
fi

# 빌드 확인
if [ ! -d "dist" ]; then
    echo "🔨 프로젝트 빌드 중..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ 빌드 실패"
        exit 1
    fi
    echo "✅ 빌드 완료"
else
    echo "✅ 빌드된 파일 확인됨"
fi

# 개발 서버 실행
echo ""
echo "🌐 개발 서버 시작 중..."
echo "📱 브라우저에서 자동으로 열립니다..."
echo "🛑 종료하려면 Ctrl+C를 누르세요"
echo ""

# 기본 포트 확인 및 사용
PORT=${PORT:-5173}

# 브라우저 자동 열기 (Mac OS)
sleep 2 && open "http://localhost:$PORT" &

# Vite 개발 서버 실행
npm run dev

