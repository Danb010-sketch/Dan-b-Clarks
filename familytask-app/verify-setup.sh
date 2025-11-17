#!/bin/bash

# FamilyTask Setup Verification Script
echo "🎯 FamilyTask Setup Verification"
echo "================================"
echo ""

# Check Node.js
echo "Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install Node.js 18+"
fi
echo ""

# Check PostgreSQL
echo "Checking PostgreSQL..."
if command -v psql &> /dev/null; then
    PSQL_VERSION=$(psql --version | head -n1)
    echo "✅ PostgreSQL installed: $PSQL_VERSION"
else
    echo "❌ PostgreSQL not found. Please install PostgreSQL"
fi
echo ""

# Check Xcode (macOS only)
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "Checking Xcode..."
    if command -v xcodebuild &> /dev/null; then
        XCODE_VERSION=$(xcodebuild -version | head -n1)
        echo "✅ Xcode installed: $XCODE_VERSION"
    else
        echo "⚠️  Xcode not found. Required for iOS development"
    fi
    echo ""
fi

# Check project structure
echo "Checking project structure..."
DIRS=("landing-page" "dashboard" "ios-app" "android-app" "backend")
ALL_EXIST=true

for dir in "${DIRS[@]}"; do
    if [ -d "$dir" ]; then
        echo "✅ $dir/ exists"
    else
        echo "❌ $dir/ missing"
        ALL_EXIST=false
    fi
done
echo ""

# Check key files
echo "Checking key files..."
FILES=(
    "landing-page/index.html"
    "dashboard/package.json"
    "backend/package.json"
    "ios-app/FamilyTask/FamilyTaskApp.swift"
    "android-app/app/build.gradle.kts"
)

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "❌ $file missing"
        ALL_EXIST=false
    fi
done
echo ""

# Summary
echo "================================"
if [ "$ALL_EXIST" = true ]; then
    echo "✅ Project structure looks good!"
    echo ""
    echo "Next steps:"
    echo "1. Read QUICKSTART.md for setup instructions"
    echo "2. Set up your database (PostgreSQL)"
    echo "3. Configure environment variables"
    echo "4. Start development servers"
else
    echo "⚠️  Some files or directories are missing"
    echo "Please check the project structure"
fi
echo ""

