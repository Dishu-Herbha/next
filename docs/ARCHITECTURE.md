# Customer Web Dashboard - Architecture Document

**Document Version:** 1.0  
**Last Updated:** August 2025
**Author:** Aayush Kedawat  
**Classification:** Internal

---

## System Architecture Overview

### High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client Web    │    │   Next.js API   │    │  Main Backend   │
│   Application   │◄──►│   Layer (BFF)   │◄──►│      API        │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       ├──────────────────────►│
         │                       │                       ▼
         │                       │              ┌─────────────────┐
         │                       │              │    EOS API      │
         │                       │              │ (Authentication)│
         │                       │              └─────────────────┘
         │                       │                       │
         │                       └──────────────────────►│
         │                                               ▼
         │                                      ┌─────────────────┐
         │                                      │  Taxation API   │
         │                                      │ (Tax Planning)  │
         │                                      └─────────────────┘
         ▼
┌─────────────────┐
│   Browser       │
│   Storage       │
│                 │
└─────────────────┘
```

### Technology Stack

#### Frontend Layer

- **Framework:** Next.js 15.4.4 (App Router)
- **UI Library:** React 19.1.0
- **Styling:** Tailwind CSS 3.4.17
- **State Management:** Zustand 5.0.7
- **Data Fetching:** TanStack React Query 5.84.1
- **Type Safety:** TypeScript 5.8.3
- **Form Validation:** Zod 4.0.14

#### Backend Integration Layer

- **API Routes:** Next.js API Routes
- **HTTP Client:** Custom fetch wrapper with auth
- **Authentication:** Cookie-based session management
- **Data Transformation:** Custom mappers and validators

#### Development & Testing

- **Testing Framework:** Jest 30.0.5
- **E2E Testing:** Playwright 1.54.1
- **Mocking:** MSW (Mock Service Worker) 2.10.4
- **Linting:** ESLint 9 with Next.js config
- **Build Tool:** Next.js built-in bundler

---

## Application Architecture

### 1. Presentation Layer

#### Component Architecture

```
src/components/
├── auth/              # Authentication components
├── skeleton/          # Loading states
└── [shared]/          # Reusable UI components

src/app/
├── (authentication)/  # Auth-related pages
├── dashboard/         # Main application pages
└── api/              # API route handlers
```

#### Key Design Patterns

- **Compound Components:** Complex UI components broken into smaller, composable parts
- **Custom Hooks:** Business logic abstraction (useAuth, useDashboardData)
- **Provider Pattern:** Global state and configuration management
- **Render Props:** Flexible component composition

### 2. Business Logic Layer

#### Domain Models

```
src/models/
├── customer/          # Customer profile and KYC data
├── workbook/          # Financial planning workbooks
└── taxation/          # Tax planning and FWP reports
```

#### Core Business Entities

- **Customer Profile:** Demographics, KYC status, financial details
- **Money Sign:** Personality-based financial profiling system
- **FBS (Financial Behavior Score):** Proprietary scoring algorithm
- **Workbook Pages:** Structured financial planning documents
- **Tax Planning:** Old vs New regime optimization

### 3. Data Access Layer

#### API Integration Pattern

```typescript
// Centralized API client with auth and error handling
const data = await apiFetch("/endpoint", {
  fallback: defaultValue,
  revalidate: 3000,
});
```

#### Data Flow Architecture

1. **Client Request** → Next.js API Route
2. **API Route** → External Backend Service
3. **Response Mapping** → Domain Models
4. **Client State** → React Query Cache
5. **UI Rendering** → Optimistic Updates

---

## Security Architecture

### Authentication & Authorization

- **Session Management:** HTTP-only cookies with secure flags
- **Token Storage:** Server-side cookie management
- **Route Protection:** AuthGuard components and middleware
- **API Security:** Bearer token authentication for external APIs

### Data Protection

- **Environment Variables:** Separate client/server configurations
- **Sensitive Data:** Server-only processing for auth tokens
- **HTTPS Enforcement:** Production security headers
- **XSS Protection:** React's built-in sanitization

---

## Performance Architecture

### Optimization Strategies

- **Server-Side Rendering:** Next.js App Router for initial page loads
- **Static Generation:** Build-time optimization for static content
- **Code Splitting:** Automatic route-based splitting
- **Image Optimization:** Next.js built-in image optimization
- **Caching Strategy:** React Query with stale-while-revalidate

### Monitoring & Observability

- **Error Boundaries:** Graceful error handling
- **Loading States:** Skeleton components for better UX
- **Performance Metrics:** Web Vitals tracking capability
- **Development Tools:** React DevTools and Query DevTools

---

## Deployment Architecture

### Environment Strategy

```
Development   →   QA    →   UAT   →   Production
    ↓             ↓          ↓            ↓
   Local       Docker       Docker      Docker
   Server     Container   Container    Container
```

### Container Strategy

- **Production:** Optimized multi-stage Docker build
- **Environment Variables:** Runtime configuration injection

---

## Data Architecture

### Client-Side State Management

```
Zustand Stores:
├── userStore.ts       # User session and profile
└── sidebarStore.ts    # UI state management
```

### Server State Management

```
React Query:
├── authQueries.ts     # Authentication operations
└── dashboardQueries.ts # Business data fetching
```

### Data Transformation Pipeline

1. **Raw API Response** → Type validation
2. **Mapper Functions** → Domain model transformation
3. **Client State** → Normalized data structure
4. **UI Components** → Presentation layer

---

## Integration Architecture

### External API Integration

- **Authentication Service:** OTP-based mobile verification
- **Customer Data Service:** Profile and financial information
- **Workbook Service:** Financial planning documents
- **Tax Planning Service:** FWP reports and optimization

### Third-Party Services

- **Mock Service Worker:** Development and testing
- **Analytics:** Configurable tracking (disabled by default)
- **Monitoring:** Error tracking and performance monitoring

---

## Development Architecture

### Code Organization Principles

- **Domain-Driven Design:** Business logic grouped by domain
- **Separation of Concerns:** Clear layer boundaries
- **Dependency Injection:** Configurable service integration
- **Test-Driven Development:** Comprehensive testing strategy

### Quality Assurance

- **Type Safety:** Full TypeScript coverage
- **Code Standards:** ESLint and Prettier enforcement
- **Testing Strategy:** Unit, integration, and E2E tests
- **Documentation:** Inline code documentation and README guides

### Technical Debt Management

- **Regular Dependency Updates:** Security and performance improvements
- **Code Refactoring:** Continuous architecture improvement
- **Performance Monitoring:** Proactive optimization identification
- **Documentation Maintenance:** Living documentation updates

---

## Conclusion

The Customer Web Dashboard architecture provides a robust, scalable foundation for Fintech Services delivery. The modular design enables rapid feature development while maintaining code quality and security standards. The architecture supports both current business requirements and future growth scenarios.

---

**Document Control:**

- **Review Cycle:** Quarterly
- **Stakeholders:** Engineering Team, Product Management
- **Approval:** Nikhil Bhosle
