#!/bin/bash

# Node.js 자동 설치 스크립트
# Homebrew를 사용하여 Node.js를 자동으로 설치합니다

clear
echo ""
echo "╔════════════════════════════════════════╗"
echo "║     📦 Node.js 자동 설치 도구         ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Homebrew 확인
if command -v brew &> /dev/null; then
    echo "✅ Homebrew가 설치되어 있습니다"
    echo ""
    echo "Node.js를 설치하시겠습니까? (y/n)"
    read -p "> " answer
    
    if [ "$answer" = "y" ] || [ "$answer" = "Y" ]; then
        echo ""
        echo "📦 Node.js 설치 중..."
        echo "   (시간이 걸릴 수 있습니다)"
        echo ""
        
        brew install node
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Node.js 설치 완료!"
            echo ""
            echo "설치된 버전:"
            node --version
            npm --version
            echo ""
            echo "이제 '이미지-리사이저-실행.command' 파일을 실행하세요!"
            echo ""
        else
            echo ""
            echo "❌ 설치 중 오류가 발생했습니다"
            echo ""
        fi
    else
        echo ""
        echo "설치가 취소되었습니다"
    fi
else
    echo "❌ Homebrew가 설치되어 있지 않습니다"
    echo ""
    echo "Homebrew를 먼저 설치하시겠습니까? (y/n)"
    read -p "> " answer
    
    if [ "$answer" = "y" ] || [ "$answer" = "Y" ]; then
        echo ""
        echo "📦 Homebrew 설치 중..."
        echo ""
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Homebrew 설치 완료!"
            echo ""
            echo "이제 이 스크립트를 다시 실행하여 Node.js를 설치하세요"
        else
            echo ""
            echo "❌ Homebrew 설치 중 오류가 발생했습니다"
            echo ""
            echo "수동 설치 방법:"
            echo "https://brew.sh/"
        fi
    else
        echo ""
        echo "수동 설치 방법:"
        echo ""
        echo "1. Homebrew 설치:"
        echo "   https://brew.sh/"
        echo ""
        echo "2. Node.js 설치:"
        echo "   https://nodejs.org/"
        echo ""
    fi
fi

echo ""
read -p "계속하려면 Enter를 누르세요..."

