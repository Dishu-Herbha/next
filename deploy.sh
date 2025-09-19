#!/bin/bash

# Production deployment script for existing server setup
set -e

echo "🚀 Starting deployment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Build the Docker image
echo "📦 Building Docker image..."
if ! docker build -t dashboard-app:latest --progress=plain .; then
    echo "❌ Docker build failed!"
    echo "💡 Suggestions:"
    echo "   1. Check your internet connection"
    echo "   2. Try: npm ci && npm run build (to test locally first)"
    echo "   3. Clear Docker cache: docker system prune"
    exit 1
fi

# Stop existing container if running
echo "🛑 Stopping existing container..."
docker stop dashboard-app 2>/dev/null || true
docker rm dashboard-app 2>/dev/null || true

# Check if .env file exists, if not run without it
ENV_FILE=""
if [ -f ".env" ]; then
    ENV_FILE="--env-file .env"
    echo "📄 Using .env file"
elif [ -f ".env.production" ]; then
    ENV_FILE="--env-file .env.production"
    echo "📄 Using .env.production file"
else
    echo "⚠️  No .env file found, using default environment variables"
fi

# Run the new container
echo "▶️  Starting new container..."
if ! docker run -d \
  --name dashboard-app \
  --restart unless-stopped \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  $ENV_FILE \
  dashboard-app:latest; then
    echo "❌ Failed to start container!"
    exit 1
fi

# Wait for container to start
echo "⏳ Waiting for container to start..."
sleep 5

# Check if container is running
if ! docker ps | grep -q dashboard-app; then
    echo "❌ Container failed to start!"
    echo "📋 Container logs:"
    docker logs dashboard-app --tail 20
    exit 1
fi

# Wait a bit more for the app to initialize
echo "🏥 Waiting for application to initialize..."
sleep 10

# Check if container is healthy
echo "🔍 Checking application health..."
if docker exec dashboard-app node healthcheck.js 2>/dev/null; then
    echo "✅ Deployment successful!"
    echo "🌐 Application is running on port 3000"
    echo "📊 Container status:"
    docker ps | grep dashboard-app
else
    echo "⚠️  Health check failed, but container is running"
    echo "📋 Recent logs:"
    docker logs dashboard-app --tail 10
    echo "🌐 Application should be available on port 3000"
fi

echo "🎉 Deployment completed!"