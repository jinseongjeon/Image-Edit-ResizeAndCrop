#!/bin/bash

# Image Resizer - 더블클릭 실행 파일
# 이 파일을 더블클릭하면 자동으로 웹앱이 실행됩니다

# 현재 스크립트의 디렉토리로 이동
cd "$(dirname "$0")"

# 터미널 창 제목 설정
echo -n -e "\033]0;Image Resizer\007"

# 색상 출력
clear
echo ""
echo "╔════════════════════════════════════════╗"
echo "║     🚀 Image Resizer 시작 중...      ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Node.js 확인
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 설치되어 있지 않습니다."
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  Node.js 설치 방법"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "방법 1: 자동 설치 (추천)"
    echo "  'Node.js-자동설치.command' 파일을 실행하세요"
    echo ""
    echo "방법 2: 수동 설치"
    echo "  1. https://nodejs.org/ 방문"
    echo "  2. LTS 버전 다운로드 및 설치"
    echo "  3. 설치 후 이 파일을 다시 실행"
    echo ""
    echo "방법 3: Homebrew 사용 (터미널)"
    echo "  brew install node"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    
    # 현재 디렉토리에 자동 설치 파일이 있는지 확인
    if [ -f "$(dirname "$0")/Node.js-자동설치.command" ]; then
        echo "💡 자동 설치 파일을 지금 실행하시겠습니까? (y/n)"
        read -p "> " answer
        if [ "$answer" = "y" ] || [ "$answer" = "Y" ]; then
            open "$(dirname "$0")/Node.js-자동설치.command"
            echo ""
            echo "자동 설치 창이 열렸습니다."
            echo "설치 완료 후 이 파일을 다시 실행하세요."
        fi
    fi
    
    echo ""
    read -p "계속하려면 Enter를 누르세요..."
    exit 1
fi

echo "✅ Node.js 확인됨: $(node --version)"
echo ""

# 의존성 설치 (처음 한 번만)
if [ ! -d "node_modules" ]; then
    echo "📦 패키지 설치 중..."
    echo "   (처음 실행 시 시간이 걸릴 수 있습니다)"
    echo ""
    npm install
    
    if [ $? -ne 0 ]; then
        echo ""
        echo "❌ 패키지 설치 실패"
        read -p "계속하려면 Enter를 누르세요..."
        exit 1
    fi
    echo ""
    echo "✅ 패키지 설치 완료"
    echo ""
fi

# 개발 서버 실행
echo "🌐 웹 서버 시작 중..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  브라우저가 자동으로 열립니다"
echo "  서버 주소: http://localhost:5173"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🛑 종료하려면 이 창을 닫거나 Ctrl+C를 누르세요"
echo ""

# 2초 후 브라우저 자동 열기
(sleep 2 && open "http://localhost:5173" 2>/dev/null) &

# Vite 개발 서버 실행
npm run dev

# 서버 종료 시 메시지
echo ""
echo "서버가 종료되었습니다."
read -p "계속하려면 Enter를 누르세요..."

