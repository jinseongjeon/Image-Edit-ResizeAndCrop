#!/bin/bash

# Image Resizer - Double-click to run
# This file will automatically open the web app when double-clicked

# Navigate to script directory
cd "$(dirname "$0")"

# Set terminal window title
echo -n -e "\033]0;Image Resizer\007"

# Clear and show header
clear
echo ""
echo "╔════════════════════════════════════════╗"
echo "║     🚀 Image Resizer Starting...      ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo ""
    echo "Please install Node.js from:"
    echo "https://nodejs.org/"
    echo ""
    echo "Then run this file again."
    echo ""
    read -p "Press Enter to continue..."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Install dependencies (first time only)
if [ ! -d "node_modules" ]; then
    echo "📦 Installing packages..."
    echo "   (This may take a while on first run)"
    echo ""
    npm install
    
    if [ $? -ne 0 ]; then
        echo ""
        echo "❌ Package installation failed"
        read -p "Press Enter to continue..."
        exit 1
    fi
    echo ""
    echo "✅ Packages installed"
    echo ""
fi

# Start development server
echo "🌐 Starting web server..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Browser will open automatically"
echo "  Server URL: http://localhost:5173"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🛑 Close this window or press Ctrl+C to stop"
echo ""

# Open browser after 2 seconds
(sleep 2 && open "http://localhost:5173" 2>/dev/null) &

# Run Vite dev server
npm run dev

# Message when server stops
echo ""
echo "Server stopped."
read -p "Press Enter to continue..."

