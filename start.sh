#!/bin/bash

echo "Starting WorkOS..."

# Start Docker containers
echo "Starting Docker containers..."
docker compose up -d

# Wait for Piston API to be ready
echo "Waiting for Piston API to be ready..."
until curl -s http://localhost:2000/api/v2/runtimes > /dev/null 2>&1; do
  sleep 2
done
echo "Piston API is ready!"

# Install language runtimes via API
echo "Installing language runtimes in Piston..."
languages=("node" "python" "java" "gcc" "typescript" "go" "rust" "ruby" "php" "mono" "kotlin" "swift")

for lang in "${languages[@]}"; do
  echo "Installing $lang..."
  curl -s -X POST http://localhost:2000/api/v2/packages -H "Content-Type: application/json" -d "{\"language\": \"$lang\", \"version\": \"*\"}" > /dev/null
done
#Runtimes of different languages will be installed and then it will be used for the code execution/.
echo "Installed runtimes:"
curl -s http://localhost:2000/api/v2/runtimes | jq -r '.[].language' 2>/dev/null || curl -s http://localhost:2000/api/v2/runtimes

# Install npm dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "Installing npm dependencies..."
  npm install
fi

# Kill any existing Next.js process
echo "Stopping any existing Next.js instances..."
pkill -f "next dev" 2>/dev/null || true
sleep 2

# Start the Next.js app
echo "Starting Next.js app..."
npm run dev
