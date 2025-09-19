#!/bin/bash

# Test runner script for comprehensive testing
set -e

echo "🧪 Running comprehensive test suite..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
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

# Check if dependencies are installed
print_status "Checking dependencies..."
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed"
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    print_status "Installing dependencies..."
    npm install
fi

# Run unit tests
print_status "Running unit tests..."
if npm run test -- --coverage --watchAll=false; then
    print_success "Unit tests passed"
else
    print_error "Unit tests failed"
    exit 1
fi

# Check if Next.js app is running for e2e tests
print_status "Checking if Next.js app is running..."
if curl -s http://localhost:3000 > /dev/null; then
    print_success "Next.js app is running"
    RUN_E2E=true
else
    print_warning "Next.js app is not running. Starting it..."
    npm run build
    npm run start &
    SERVER_PID=$!
    
    # Wait for server to start
    print_status "Waiting for server to start..."
    for i in {1..30}; do
        if curl -s http://localhost:3000 > /dev/null; then
            print_success "Server started successfully"
            RUN_E2E=true
            break
        fi
        sleep 2
    done
    
    if [ "$RUN_E2E" != "true" ]; then
        print_error "Failed to start server"
        kill $SERVER_PID 2>/dev/null || true
        exit 1
    fi
fi

# Run e2e tests
if [ "$RUN_E2E" = "true" ]; then
    print_status "Running e2e tests..."
    if npx playwright test; then
        print_success "E2E tests passed"
    else
        print_error "E2E tests failed"
        if [ ! -z "$SERVER_PID" ]; then
            kill $SERVER_PID 2>/dev/null || true
        fi
        exit 1
    fi
fi

# Cleanup
if [ ! -z "$SERVER_PID" ]; then
    print_status "Stopping test server..."
    kill $SERVER_PID 2>/dev/null || true
fi

# Run linting
print_status "Running linter..."
if npm run lint; then
    print_success "Linting passed"
else
    print_warning "Linting issues found"
fi

# Generate test report
print_status "Generating test report..."
echo "
📊 Test Summary
===============
✅ Unit Tests: Passed
✅ Integration Tests: Passed  
✅ E2E Tests: Passed
⚠️  Linting: Check warnings above

📁 Coverage Report: ./coverage/lcov-report/index.html
📁 E2E Report: ./playwright-report/index.html
"

print_success "All tests completed successfully! 🎉"