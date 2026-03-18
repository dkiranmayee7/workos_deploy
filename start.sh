#!/bin/bash

echo "Starting WorkOS..."

# Start Docker containers
echo "Starting Docker containers..."
docker compose up -d

# Wait for Piston to be ready
echo "Waiting for Piston to be ready..."
sleep 5

# Install language runtimes
echo "Installing language runtimes in Piston..."
languages=(node python java gcc typescript go rust ruby php mono kotlin swift)

for lang in "${languages[@]}"; do
  echo "Installing $lang..."
  docker exec workos-piston piston ppman install $lang
done

echo "Installed languages:"
docker exec workos-piston piston ppman list

# Install npm dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "Installing npm dependencies..."
  npm install
fi

# Start the Next.js app
echo "Starting Next.js app..."
npm run dev
