# Testing Guide

This document provides comprehensive information about the testing setup and strategies for the Customer Web Dashboard.

## 🧪 Test Structure

```
src/tests/
├── unit/                    # Unit tests
│   ├── components/         # Component tests
│   ├── hooks/             # Custom hook tests
│   ├── lib/               # Library function tests
│   ├── queries/           # API query tests
│   ├── stores/            # State management tests
│   └── utils/             # Utility function tests
├── integration/           # Integration tests
│   └── api/              # API integration tests
└── setupMocks.ts         # Test setup and mocks

e2e/                      # End-to-end tests
├── dashboard.spec.ts     # Dashboard UI tests
└── api.spec.ts          # API E2E tests
```

## 🚀 Running Tests

### Unit Tests

```bash
# Run all unit tests
npm run test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch

# Run specific test pattern
npm run test:unit
```

### Integration Tests

```bash
# Integration tests (temporarily disabled due to MSW/Node.js compatibility)
npm run test:integration
```

### End-to-End Tests

```bash
# Install Playwright browsers (first time only)
npm run playwright:install

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Run E2E tests in headed mode
npm run test:e2e:headed
```

### All Tests

```bash
# Run comprehensive test suite
npm run test:all
```

## 📋 Test Coverage

### Components

- **FbsScoreBar**: Tests score display, clamping, legend rendering, and responsive behavior
- **LegendItem**: Tests prop rendering and styling

### Hooks

- **useDashboardData**: Tests React Query integration, API calls, error handling, and caching

### Stores

- **userStore**: Tests Zustand store actions, state persistence, and data management

### API Layer

- **client.ts**: Tests HTTP client, error handling, retries, and authentication
- **dashboardQueries.ts**: Tests all dashboard API endpoints and error scenarios

### Utilities

- **parseApiError**: Tests error parsing and formatting
- **MoneySignUtil**: Tests money sign mapping and validation

## 🔧 Test Configuration

### Jest Configuration

- **Environment**: Node.js with jsdom for React components
- **Setup**: Automatic mock setup with MSW (Mock Service Worker)
- **Coverage**: Comprehensive coverage reporting
- **Module mapping**: Path aliases (@/) resolved correctly

### Playwright Configuration

- **Browsers**: Chromium (desktop) and WebKit (mobile)
- **Base URL**: http://localhost:3000
- **Timeouts**: 30s for tests, 5s for assertions
- **Screenshots**: On failure only
- **Videos**: Retained on failure

## 🎯 Testing Strategies

### Unit Testing

- **Components**: Render testing, prop validation, user interactions
- **Hooks**: State management, side effects, error handling
- **Utilities**: Pure function testing, edge cases, error conditions
- **API**: Mock responses, error scenarios, parameter validation

### Integration Testing

- **API Integration**: Real HTTP calls with mocked responses
- **Component Integration**: Components working with hooks and stores
- **Error Boundaries**: Error handling across component boundaries

### End-to-End Testing

- **User Flows**: Complete user journeys through the application
- **API Interactions**: Real API calls and responses
- **Responsive Design**: Mobile and desktop layouts
- **Accessibility**: Basic accessibility compliance
- **Performance**: Loading states and error handling

## 🛠️ Mocking Strategy

### API Mocking

- **MSW (Mock Service Worker)**: Intercepts network requests
- **Handlers**: Defined in `src/mocks/handlers/`
- **Server Setup**: Configured in `src/mocks/server.ts`

### Component Mocking

- **Next.js**: Router and image components mocked
- **External Libraries**: React Query, Zustand mocked where needed

## 📊 Coverage Goals

- **Statements**: > 80%
- **Branches**: > 75%
- **Functions**: > 80%
- **Lines**: > 80%

## 🐛 Debugging Tests

### Unit Tests

```bash
# Run specific test file
npm test -- FbsScoreBar.test.tsx

# Run with verbose output
npm test -- --verbose

# Debug with Node.js debugger
node --inspect-brk node_modules/.bin/jest --runInBand
```

### E2E Tests

```bash
# Run with debug mode
npx playwright test --debug

# Run specific test
npx playwright test dashboard.spec.ts

# Generate trace
npx playwright test --trace on
```

## 📝 Writing New Tests

### Unit Test Template

```typescript
import { render, screen } from "@testing-library/react";
import { ComponentName } from "@/components/ComponentName";

describe("ComponentName", () => {
  it("should render correctly", () => {
    render(<ComponentName />);
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });
});
```

### E2E Test Template

```typescript
import { test, expect } from "@playwright/test";

test.describe("Feature Name", () => {
  test("should perform expected behavior", async ({ page }) => {
    await page.goto("/path");
    await expect(page.locator("selector")).toBeVisible();
  });
});
```

## 🔍 Best Practices

### Unit Tests

- Test behavior, not implementation
- Use descriptive test names
- Keep tests focused and isolated
- Mock external dependencies
- Test edge cases and error conditions

### Integration Tests

- Test component interactions
- Verify data flow between layers
- Test error boundaries
- Validate API contracts

### E2E Tests

- Test critical user paths
- Keep tests stable and reliable
- Use data attributes for selectors
- Test across different viewports
- Handle async operations properly

## 🚨 Common Issues

### Test Failures

- **Async Issues**: Use proper waiting strategies
- **Mock Problems**: Ensure mocks are properly reset
- **Environment**: Check Node.js and browser versions

### Known Issues

- **MSW Integration Tests**: Currently disabled due to ES module compatibility issues with Jest and MSW in Node.js environment. Unit tests with mocked fetch work perfectly.

### Performance

- **Slow Tests**: Optimize test setup and teardown
- **Memory Leaks**: Properly clean up resources
- **Timeouts**: Adjust timeout values for CI/CD

## 📈 Continuous Integration

The test suite is designed to run in CI/CD environments:

1. **Unit Tests**: Fast feedback on code changes
2. **Integration Tests**: Validate component interactions
3. **E2E Tests**: Ensure user flows work end-to-end
4. **Coverage Reports**: Track test coverage over time

## 🔗 Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [MSW Documentation](https://mswjs.io/docs/)
