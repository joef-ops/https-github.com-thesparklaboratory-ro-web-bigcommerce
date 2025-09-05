#!/bin/bash

echo "🚀 Setting up Rustoleum Home BigCommerce Stencil Theme"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if Yarn is installed
if ! command -v yarn &> /dev/null; then
    echo "❌ Yarn is not installed. Please install Yarn first."
    echo "   npm install -g yarn"
    exit 1
fi

# Check Node version
NODE_VERSION=$(node -v | cut -d 'v' -f 2 | cut -d '.' -f 1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo "✅ Yarn $(yarn -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
yarn install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Check if Stencil CLI is installed globally
if ! command -v stencil &> /dev/null; then
    echo ""
    echo "🔧 Installing Stencil CLI globally..."
    yarn global add @bigcommerce/stencil-cli
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install Stencil CLI globally"
        echo "   You can install it manually with: yarn global add @bigcommerce/stencil-cli"
        exit 1
    fi
    
    echo "✅ Stencil CLI installed globally"
else
    echo "✅ Stencil CLI already installed"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Get your BigCommerce store API token from your store admin"
echo "2. Run 'stencil init' and follow the prompts to configure your store"
echo "3. Run 'stencil start' to begin development"
echo ""
echo "Available commands:"
echo "  yarn start     - Start development server"
echo "  yarn build     - Bundle theme for production"
echo "  yarn push      - Push theme to BigCommerce store"
echo "  yarn pull      - Pull theme from BigCommerce store"
echo ""
echo "📚 See README.md for detailed documentation"
