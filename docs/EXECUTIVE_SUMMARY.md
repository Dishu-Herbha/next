# Customer Web Dashboard - Technical Executive Summary

**Document Version:** 1.0  
**Date:** August 2025  
**Prepared by:** Aayush Kedawat
**Classification:** Internal Technical

---

## Technical Overview

The Customer Web Dashboard is built as a modern web application using Next.js 15.4.4 with React 19.1.0, serving as a frontend client that integrates with multiple external backend services. The architecture implements a Backend for Frontend (BFF) pattern using Next.js API routes as a proxy layer to external APIs.

---

## Core Technology Stack

### Frontend Architecture

- **Framework:** Next.js 15.4.4 (App Router)
- **UI Library:** React 19.1.0
- **Language:** TypeScript 5.8.3
- **Styling:** Tailwind CSS 3.4.17
- **State Management:** Zustand 5.0.7 + TanStack React Query 5.84.1
- **Validation:** Zod 4.0.14
- **Icons:** React Icons 5.5.0
- **Utilities:** clsx 2.1.1

### Development & Quality Assurance

- **Testing:** Jest 30.0.5 (limited coverage currently)
- **E2E Testing:** Playwright 1.54.1 (configured)
- **API Mocking:** MSW 2.10.4 (configured)
- **Code Quality:** ESLint 9 + Next.js config
- **Build System:** Next.js built-in bundler
- **Package Manager:** npm

---

## Architecture Decisions & Rationale

### 1. **Backend for Frontend (BFF) Pattern**

**Decision:** Next.js API routes as proxy layer to external backend services

**Current Implementation:**

- **EOS API:** `https://newuat.eospanel.onefin.app/api` (EOS service)
- **Customer API:** `https://newuat.customer.onefin.app/api/v3` (authentication service)
- **Proxy Layer:** Next.js API routes in `/src/app/api/` directory
- **Authentication Handling:** Server-side Bearer token and Basic auth management

**Technical Justification:**

- **Security:** Sensitive API credentials and tokens handled server-side
- **API Aggregation:** Single frontend interface for multiple backend services
- **Data Transformation:** Clean mapping between external APIs and frontend models
- **Error Handling:** Consistent error responses across different backend services
- **CORS Management:** Eliminates cross-origin request issues

**Current API Integration:**

```typescript
// Multiple API clients for different services
defaultApiFetch(); // Main backend with Bearer auth
eosApiFetch(); // EOS API with Basic auth
internalApiFetch(); // Next.js API routes
```

### 2. **State Management Strategy**

**Decision:** Zustand + React Query over Redux Toolkit or Context API

**Technical Justification:**

- **Minimal Boilerplate:** Zustand reduces state management complexity
- **Server State Optimization:** React Query provides intelligent caching and synchronization
- **Bundle Size:** Combined footprint smaller than Redux ecosystem
- **TypeScript Support:** Excellent type inference and safety
- **Performance:** Optimized re-rendering patterns

**Current Implementation:**

- **Global State:** Zustand stores for UI state and user session
- **Server State:** React Query for API data fetching and caching
- **Local State:** React useState for component-specific state

### 3. **Styling Architecture**

**Decision:** Tailwind CSS over Styled Components or CSS Modules

**Technical Justification:**

- **Development Velocity:** Utility-first approach for rapid UI development
- **Bundle Optimization:** Purged CSS results in minimal production bundle size
- **Design Consistency:** Built-in design system prevents style inconsistencies
- **Maintainability:** Utility classes are self-documenting
- **Performance:** No runtime CSS-in-JS overhead

### 4. **Authentication & Security**

**Decision:** Multi-authentication strategy with server-side token management

**Current Implementation:**

- **Bearer Token Auth:** For EOS backend API calls
- **Basic Auth:** For OTP API authentication endpoints
- **HTTP-only Cookies:** Secure session management
- **Server-side Proxy:** API credentials never exposed to client

**Technical Justification:**

- **Security:** Multiple authentication methods handled securely server-side
- **Flexibility:** Support for different backend authentication requirements
- **Session Management:** Secure cookie-based session handling
- **API Security:** External API credentials protected from client exposure

---

## Current Architecture Implementation

### API Integration Layer

```typescript
// Actual implementation pattern from your codebase
export async function apiFetch<T>(
  endpoint: string,
  options: RequestOptions = {}
) {
  const baseUrl = options.baseUrl || env.publicApiBase;

  // Dynamic authentication based on API type
  if (options.useBearerAuth !== false) {
    // Bearer token for main backend
    const { authToken } = await getRuntimeConfig();
    headers.Authorization = `Bearer ${authToken}`;
  }

  if (options.useBasicAuth) {
    // Basic auth for EOS APIs
    headers.Authorization = getBasicAuthHeader();
  }
}
```

### External API Endpoints

- **EOS API:** Customer data, financial details, workbook pages
- **Customer API:** Authentication (OTP request/validation)
- **Next.js API Routes:** Data transformation and proxy layer

### Data Flow Architecture

1. **Frontend Request** → Next.js API Route
2. **API Route** → External Backend Service (with server-side auth)
3. **Response Mapping** → Domain Models via mappers
4. **Client State** → React Query cache
5. **UI Rendering** → React components

---

## Current Testing Strategy

### Testing Infrastructure

- **Unit Testing:** Jest 30.0.5 with minimal coverage (1 test file currently)
- **Test Configuration:** `jest.config.js` with TypeScript support
- **API Mocking:** MSW 2.10.4 configured but not extensively used
- **E2E Testing:** Playwright 1.54.1 configured

### Current Test Coverage

- **Utils Testing:** `parseApiError.test.ts` (error handling utility)
- **Component Testing:** Not implemented yet
- **API Testing:** Not implemented yet
- **Integration Testing:** Not implemented yet

### **Testing Development Plan**

**Current Development Phase:** Building comprehensive testing as part of the development process:

- **Business Logic Testing:** Developing test coverage alongside feature implementation
- **API Integration Testing:** Creating MSW handlers for reliable API testing
- **Component Testing:** Building UI component tests with React Testing Library
- **E2E Testing:** Implementing user journey tests with Playwright for critical flows

---

## Performance Considerations

### Current Optimizations

- **Next.js Built-in:** Automatic code splitting, image optimization
- **React Query:** Intelligent caching with configurable stale times
- **Tailwind CSS:** Purged CSS for minimal bundle size
- **TypeScript:** Compile-time optimizations

---

## Security Implementation

### Current Security Measures

- **Server-side Authentication:** API tokens handled in Next.js API routes
- **HTTP-only Cookies:** Secure session management
- **Environment Variables:** Sensitive configuration server-side only
- **CORS Handling:** Managed through Next.js proxy layer

### Security Configuration

```typescript
// Multi-API authentication handling
const headers = {
  "Content-Type": "application/json",
  origin: "https://newuat.onefin.app", // CORS origin
};

// Bearer token (server-side only)
if (authToken) {
  headers.Authorization = `Bearer ${authToken}`;
}

// Basic auth for Customer Auth APIs
if (options.useBasicAuth) {
  headers.Authorization = getBasicAuthHeader();
}
```

---

## Development Infrastructure

### Current Development Setup

- **Local Development:** `npm run dev` with Next.js dev server
- **Build Process:** `npm run build` with Next.js production build
- **Code Quality:** ESLint 9 with Next.js configuration
- **Type Checking:** TypeScript 5.8.3 with strict mode

### Development Workflow

- **Version Control:** Git-based workflow
- **Code Standards:** ESLint + TypeScript for code quality
- **Testing:** Limited Jest setup (needs expansion)
- **Documentation:** Comprehensive documentation in `/docs` folder

---

## External Dependencies & Integration

### Backend Services

- **EOS API:** `https://newuat.eospanel.onefin.app/api` for fetching data from EOS
- **Customer API:** `https://newuat.customer.onefin.app/api/v3` for authentication
- **Authentication Flow:** OTP-based mobile verification through Customer API
- **Data Services:** Customer profiles, financial data, workbook content

### Third-party Libraries

- **UI Components:** React Icons for iconography
- **Utilities:** clsx for conditional CSS classes
- **Development:** MSW for API mocking, Playwright for E2E testing

---

## Development Status & Next Steps

**Current Phase:** Active development with focus on production-ready implementation

### **Development Areas in Progress**

#### Testing Infrastructure

- **Current State:** Basic testing setup with Jest and Playwright configured
- **Development Focus:** Building comprehensive test coverage as features are developed
- **Target:** Production-ready testing before launch

#### Performance & Monitoring

- **Current State:** Next.js built-in optimizations and React Query caching implemented
- **Development Focus:** Integrating performance monitoring and optimization during development
- **Target:** Meet performance standards from launch

#### Error Handling & Logging

- **Current State:** Basic error handling with parseApiError utility
- **Development Focus:** Building robust error handling and monitoring systems
- **Target:** Production-ready error tracking and debugging capabilities

#### Documentation

- **Current State:** Comprehensive architecture and API documentation created
- **Development Focus:** Maintaining living documentation alongside development
- **Target:** Complete technical documentation for production launch

---

### Infrastructure

- **Dev:** Environment with access to dev backend services
- **QA:** Environment with access to qa backend services
- **UAT:** Environment with access to uat backend services
- **Production:** Scalable hosting with environment variable management

---

## Development Priorities

As this product is currently in the building stage, the following are immediate development priorities:

### **Core Development Requirements**

- **Comprehensive Testing:** Essential for reliable product development
- **Performance Monitoring:** Built-in from development phase
- **Error Tracking:** Integrated logging and monitoring systems
- **Security Implementation:** Production-ready security measures
- **Code Quality Standards:** Established development practices

### **Production Readiness Checklist**

- **Testing Coverage:** >80% test coverage across all components
- **Performance Benchmarks:** Meet Web Vitals standards from launch
- **Security Audit:** Complete security review before production
- **Monitoring Systems:** Full observability and alerting
- **Documentation:** Complete technical and user documentation

---

## Conclusion & Recommendations

The Customer Web Dashboard implements a solid technical foundation with modern web technologies. The BFF pattern effectively manages multiple external API integrations while maintaining security and performance.

### **Current Development Priorities**

1. **Complete Testing Implementation:** Building comprehensive test coverage as part of development
2. **Integrate Performance Monitoring:** Implementing monitoring and optimization during development phase
3. **Finalize Security Implementation:** Completing security audit and hardening
4. **Production Deployment Preparation:** Setting up production infrastructure and monitoring

### Technical Strengths

- **Modern Stack:** Future-proof technology choices
- **Security-First:** Server-side authentication and API proxy
- **Flexible Architecture:** Supports multiple backend integrations
- **Developer Experience:** Good tooling and development workflow

The architecture provides a solid foundation for a production-ready financial services application, with comprehensive testing, monitoring, and operational excellence being built into the development process.

---

**Next Steps:**

- Technical review and validation of current implementation
- Testing strategy development and implementation
- Performance monitoring setup
- Production readiness assessment

---

**Document Control:**

- **Review Date:** Monthly
- **Stakeholders:** Engineering Manager, Development Team
- **Approval Required:** Nikhil Bhosle
