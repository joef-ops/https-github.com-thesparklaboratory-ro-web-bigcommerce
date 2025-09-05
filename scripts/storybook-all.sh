#!/bin/bash

# Script to launch all Storybook theme instances
echo "🚀 Starting all Storybook theme instances..."
echo ""
echo "🏠 Rustoleum Home: http://localhost:6006"
echo "🔧 Rust-Oleum: http://localhost:6007"
echo "🧽 Wipe New: http://localhost:6008"
echo "⚡ Rust-O: http://localhost:6009"
echo ""
echo "Press Ctrl+C to stop all instances"
echo ""

# Use yarn since this is a yarn workspace
yarn storybook:all
