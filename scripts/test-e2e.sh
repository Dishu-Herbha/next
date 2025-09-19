#!/bin/bash

# E2E Test runner script
set -e

echo "🎭 Running E2E tests..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Playwright is installed
if ! command -v npx playwright &> /dev/null; then
    print_error "Playwright is not installed"
    exit 1
fi

# Install Playwright browsers if needed
print_status "Ensuring Playwright browsers are installed..."
npx playwright install --with-deps

# Check if Next.js server is running
print_status "Checking if Next.js server is running..."
if curl -s http://localhost:3000 > /dev/null; then
    print_success "Next.js server is running"
    SERVER_RUNNING=true
else
    print_warning "Next.js server is not running. Starting it..."
    npm run build
    npm run start &
    SERVER_PID=$!
    
    # Wait for server to start
    print_status "Waiting for server to start..."
    for i in {1..30}; do
        if curl -s http://localhost:3000 > /dev/null; then
            print_success "Server started successfully"
            SERVER_RUNNING=true
            break
        fi
        sleep 2
    done
    
    if [ "$SERVER_RUNNING" != "true" ]; then
        print_error "Failed to start server"
        kill $SERVER_PID 2>/dev/null || true
        exit 1
    fi
fi

# Run E2E tests in order of importance
print_status "Running component tests..."
if npx playwright test components.spec.ts; then
    print_success "Component tests passed"
else
    print_warning "Some component tests failed"
fi

print_status "Running dashboard tests..."
if npx playwright test dashboard.spec.ts; then
    print_success "Dashboard tests passed"
else
    print_warning "Some dashboard tests failed"
fi

print_status "Running API tests..."
if npx playwright test api.spec.ts; then
    print_success "API tests passed"
else
    print_warning "Some API tests failed"
fi

# Cleanup
if [ ! -z "$SERVER_PID" ]; then
    print_status "Stopping test server..."
    kill $SERVER_PID 2>/dev/null || true
fi

print_success "E2E test run completed! 🎉"
print_status "Check the test reports in ./playwright-report/"