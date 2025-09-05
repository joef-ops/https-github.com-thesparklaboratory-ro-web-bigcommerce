#!/bin/bash

# Script to launch a single Storybook theme instance
# Usage: ./scripts/storybook-single.sh [theme-name]
# Available themes: rustoleum-home, rust-oleum, wipenew, rust-o

THEME=${1:-rustoleum-home}

case $THEME in
  "rustoleum-home")
    PORT=6006
    ;;
  "rust-oleum")
    PORT=6007
    ;;
  "wipenew")
    PORT=6008
    ;;
  "rust-o")
    PORT=6009
    ;;
  *)
    echo "❌ Unknown theme: $THEME"
    echo "Available themes: rustoleum-home, rust-oleum, wipenew, rust-o"
    exit 1
    ;;
esac

echo "🚀 Starting Storybook for theme: $THEME"
echo "🌐 URL: http://localhost:$PORT"
echo "Press Ctrl+C to stop"
echo ""

yarn storybook:$THEME
