#!/bin/bash

# Image Resizer - 프로덕션 빌드 실행 스크립트
# 빌드 후 정적 파일 서버 실행

echo "🚀 Image Resizer (프로덕션 빌드) 시작 중..."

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
fi

# 빌드 실행
echo "🔨 프로젝트 빌드 중..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ 빌드 실패"
    exit 1
fi
echo "✅ 빌드 완료"

# Python 확인 (http.server 사용)
if command -v python3 &> /dev/null; then
    PORT=${PORT:-8000}
    echo ""
    echo "🌐 정적 파일 서버 시작 중..."
    echo "📱 브라우저에서 http://localhost:$PORT 를 열어주세요"
    echo "🛑 종료하려면 Ctrl+C를 누르세요"
    echo ""
    
    # 브라우저 자동 열기 (Mac OS)
    sleep 2 && open "http://localhost:$PORT" &
    
    # Python HTTP 서버 실행
    cd dist
    python3 -m http.server $PORT
elif command -v python &> /dev/null; then
    PORT=${PORT:-8000}
    echo ""
    echo "🌐 정적 파일 서버 시작 중..."
    echo "📱 브라우저에서 http://localhost:$PORT 를 열어주세요"
    echo "🛑 종료하려면 Ctrl+C를 누르세요"
    echo ""
    
    # 브라우저 자동 열기 (Mac OS)
    sleep 2 && open "http://localhost:$PORT" &
    
    # Python HTTP 서버 실행
    cd dist
    python -m SimpleHTTPServer $PORT
else
    # Vite preview 사용
    echo ""
    echo "🌐 Vite Preview 서버 시작 중..."
    echo "📱 브라우저에서 자동으로 열립니다..."
    echo "🛑 종료하려면 Ctrl+C를 누르세요"
    echo ""
    
    sleep 2 && open "http://localhost:4173" &
    npm run preview
fi

