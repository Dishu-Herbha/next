# Developer Onboarding Guide - Customer Web Dashboard

**Document Version:** 1.0  
**Last Updated:** August 2025  
**Prepared by:** Aayush Kedawat  
**Target Audience:** New Team Members, Frontend Developers, Full-Stack Engineers

---

## Welcome to the Team! 🚀

This comprehensive guide will help you understand our codebase, development practices, and business domain. By the end of this document, you'll be ready to contribute effectively to the Customer Web Dashboard project.

---

## Table of Contents

1. [Technical Stack Overview](#technical-stack-overview)
2. [Project Structure Deep Dive](#project-structure-deep-dive)
3. [Development Environment Setup](#development-environment-setup)
4. [Code Patterns & Best Practices](#code-patterns--best-practices)
5. [Testing Strategy](#testing-strategy)
6. [API Integration Guide](#api-integration-guide)
7. [State Management](#state-management)
8. [Common Development Tasks](#common-development-tasks)
9. [Troubleshooting Guide](#troubleshooting-guide)

---

## Technical Stack Overview

### Core Technologies

```typescript
// Frontend Framework
Next.js 15.4.4 (App Router) + React 19.1.0

// Styling & UI
Tailwind CSS 3.4.17 + Custom Design System

// State Management
Zustand 5.0.7 (Global State) + React Query 5.84.1 (Server State)

// Type Safety
TypeScript 5.8.3 + Zod 4.0.14 (Runtime Validation)

// Testing
Jest 30.0.5 + Playwright 1.54.1 + MSW 2.10.4
```

### Why These Choices?

- **Next.js:** SEO, performance, and full-stack capabilities
- **Tailwind:** Rapid UI development with consistent design
- **Zustand:** Lightweight state management without boilerplate
- **React Query:** Powerful server state management with caching
- **TypeScript:** Type safety and better developer experience

---

## Project Structure Deep Dive

### High-Level Organization

```
src/
├── app/                    # Next.js App Router (Pages & API Routes)
├── components/             # Reusable UI Components
├── hooks/                  # Custom React Hooks
├── lib/                    # Utility Libraries & Configuration
├── models/                 # Business Domain Models
├── providers/              # React Context Providers
├── queries/                # React Query Definitions
├── stores/                 # Zustand Store Definitions
├── types/                  # TypeScript Type Definitions
└── utils/                  # Pure Utility Functions
```

### Detailed Structure Analysis

#### `/app` Directory (Next.js App Router)

```
app/
├── (authentication)/      # Route Groups (URL structure)
│   └── login/             # Login page and components
├── api/                   # API Route Handlers
│   ├── auth/              # Authentication endpoints
│   └── dashboard/         # Business data endpoints
├── dashboard/             # Main application pages
│   ├── components/        # Page-specific components
│   └── layout.tsx         # Dashboard layout wrapper
├── globals.css            # Global styles
└── layout.tsx             # Root layout
```

#### `/models` Directory (Business Logic)

```
models/
├── customer/              # Customer domain
│   ├── mappers/           # API response transformers
│   └── types/             # TypeScript interfaces
├── taxation/              # Tax planning domain
└── workbook/              # Financial planning domain
```

#### `/components` Directory (UI Components)

```
components/
├── auth/                  # Authentication-related components
├── skeleton/              # Loading state components
└── [feature-components]   # Shared business components
```

### Naming Conventions

#### Files & Directories

- **Components:** PascalCase (`UserProfile.tsx`)
- **Hooks:** camelCase with 'use' prefix (`useAuth.ts`)
- **Utilities:** camelCase (`parseApiError.ts`)
- **Types:** PascalCase (`CustomerProfile.ts`)
- **Constants:** UPPER_SNAKE_CASE (`API_ENDPOINTS.ts`)

#### Code Conventions

```typescript
// Interfaces: PascalCase with descriptive names
interface CustomerProfileSummary {
  memberId: string;
  firstName: string;
}

// Functions: camelCase with verb-noun pattern
function parseCustomerData(rawData: any): CustomerProfile {
  // implementation
}

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE;

// Components: PascalCase
export function CustomerDashboard({ customerId }: Props) {
  // implementation
}
```

---

## Development Environment Setup

### Prerequisites

```bash
# Required versions
Node.js >= 18.0.0
npm >= 8.0.0
Git >= 2.30.0

# Recommended tools
VS Code with extensions:
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Importer
- Prettier - Code formatter
- ESLint
```

### Initial Setup

```bash
# 1. Clone the repository
git clone [repository-url]
cd customer-web-dashboard

# 2. Install dependencies
npm install

# 3. Environment configuration
cp .env.example .env
# Edit .env with your local configuration

# 4. Start development server
npm run dev

# 5. Run tests (in separate terminal)
npm test

# 6. Access application
# http://localhost:3000
```

### Docker Setup (Alternative)

```bash
# Development with hot reload
docker-compose -f docker-compose.dev.yml up --build

# Production build
docker-compose up --build -d
```

### Environment Variables

```bash
# .env file structure
NEXT_PUBLIC_API_BASE=http://localhost:8000/api
NEXT_PUBLIC_ENV=development
ENABLE_ANALYTICS=false

# Add your specific configuration
AUTH_SECRET=your-secret-key
DATABASE_URL=your-database-url
```

---

## Code Patterns & Best Practices

### 1. Component Patterns

#### Compound Components

```typescript
// Good: Compound component pattern
export function CustomerCard({ children }: Props) {
  return <div className="customer-card">{children}</div>;
}

CustomerCard.Header = function Header({ title }: HeaderProps) {
  return <h2>{title}</h2>;
};

CustomerCard.Body = function Body({ children }: BodyProps) {
  return <div className="card-body">{children}</div>;
};

// Usage
<CustomerCard>
  <CustomerCard.Header title="John Doe" />
  <CustomerCard.Body>
    <p>Customer details...</p>
  </CustomerCard.Body>
</CustomerCard>;
```

#### Custom Hooks Pattern

```typescript
// Good: Custom hook for business logic
export function useCustomerData(customerId: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["customer", customerId],
    queryFn: () => fetchCustomerData(customerId),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const updateCustomer = useMutation({
    mutationFn: updateCustomerData,
    onSuccess: () => {
      queryClient.invalidateQueries(["customer", customerId]);
    },
  });

  return {
    customer: data,
    isLoading,
    error,
    updateCustomer: updateCustomer.mutate,
    isUpdating: updateCustomer.isPending,
  };
}
```

### 2. API Integration Patterns

#### Centralized API Client

```typescript
// lib/api/client.ts - Always use this for API calls
export async function apiFetch<T>(
  endpoint: string,
  options: ApiFetchOptions = {}
): Promise<T> {
  const { fallback, revalidate = 0, ...fetchOptions } = options;

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...fetchOptions,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${await getAuthToken()}`,
        ...fetchOptions.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (fallback !== undefined) {
      return fallback;
    }
    throw error;
  }
}

// Usage in API routes
export async function GET(request: NextRequest) {
  try {
    const data = await apiFetch("/customer/profile", {
      fallback: null,
      revalidate: 300, // 5 minutes
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch customer data" },
      { status: 500 }
    );
  }
}
```

#### Data Transformation Pattern

```typescript
// models/customer/mappers/customerMapper.ts
export function customerAllDetailsApiResponseMapper(
  apiResponse: any
): CustomerAllDetailsApiResponse {
  return {
    customer: {
      memberId: apiResponse.customer?.member_id || "",
      firstName: apiResponse.customer?.first_name || "",
      lastName: apiResponse.customer?.last_name || null,
      // ... other mappings
    },
    financialDetails: {
      assets: mapFinancialAssets(apiResponse.financial_details?.assets),
      liabilities: mapFinancialLiabilities(
        apiResponse.financial_details?.liabilities
      ),
      // ... other mappings
    },
    // ... other mappings
  };
}

// Always validate with Zod
const CustomerSchema = z.object({
  memberId: z.string(),
  firstName: z.string(),
  lastName: z.string().nullable(),
});

export function validateCustomerData(data: unknown): CustomerProfile {
  return CustomerSchema.parse(data);
}
```

### 3. State Management Patterns

#### Zustand Store Pattern

```typescript
// stores/customerStore.ts
interface CustomerState {
  currentCustomer: CustomerProfile | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setCurrentCustomer: (customer: CustomerProfile) => void;
  clearCustomer: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useCustomerStore = create<CustomerState>((set) => ({
  currentCustomer: null,
  isLoading: false,
  error: null,

  setCurrentCustomer: (customer) => set({ currentCustomer: customer }),
  clearCustomer: () => set({ currentCustomer: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
```

#### React Query Pattern

```typescript
// queries/customerQueries.ts
export const customerQueries = {
  all: ["customers"] as const,
  lists: () => [...customerQueries.all, "list"] as const,
  list: (filters: string) => [...customerQueries.lists(), { filters }] as const,
  details: () => [...customerQueries.all, "detail"] as const,
  detail: (id: string) => [...customerQueries.details(), id] as const,
};

export function useCustomerQuery(customerId: string) {
  return useQuery({
    queryKey: customerQueries.detail(customerId),
    queryFn: () => fetchCustomerDetails(customerId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}
```

### 4. Error Handling Patterns

#### Component Error Boundaries

```typescript
// components/ErrorBoundary.tsx
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
    // Send to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <DefaultErrorFallback />;
    }

    return this.props.children;
  }
}
```

#### API Error Handling

```typescript
// utils/parseApiError.ts
export function parseApiError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  if (error && typeof error === "object" && "message" in error) {
    return String(error.message);
  }

  return "An unexpected error occurred";
}

// Usage in components
function CustomerProfile({ customerId }: Props) {
  const { data, error, isLoading } = useCustomerQuery(customerId);

  if (error) {
    return <ErrorMessage message={parseApiError(error)} />;
  }

  if (isLoading) {
    return <CustomerProfileSkeleton />;
  }

  return <CustomerDetails customer={data} />;
}
```

---

## Testing Strategy

### Testing Philosophy

- **Unit Tests:** Pure functions and isolated component logic
- **Integration Tests:** Component interactions and API integration
- **E2E Tests:** Critical user journeys and business workflows

### Unit Testing with Jest

```typescript
// __tests__/utils/parseApiError.test.ts
import { parseApiError } from "@/utils/parseApiError";

describe("parseApiError", () => {
  it("should return error message for Error objects", () => {
    const error = new Error("Network error");
    expect(parseApiError(error)).toBe("Network error");
  });

  it("should return string for string errors", () => {
    expect(parseApiError("Custom error")).toBe("Custom error");
  });

  it("should return default message for unknown errors", () => {
    expect(parseApiError(null)).toBe("An unexpected error occurred");
  });
});
```

### Component Testing

```typescript
// __tests__/components/CustomerCard.test.tsx
import { render, screen } from "@testing-library/react";
import { CustomerCard } from "@/components/CustomerCard";

const mockCustomer = {
  memberId: "123",
  firstName: "John",
  lastName: "Doe",
};

describe("CustomerCard", () => {
  it("should render customer information", () => {
    render(<CustomerCard customer={mockCustomer} />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("ID: 123")).toBeInTheDocument();
  });

  it("should handle missing last name", () => {
    const customerWithoutLastName = { ...mockCustomer, lastName: null };
    render(<CustomerCard customer={customerWithoutLastName} />);

    expect(screen.getByText("John")).toBeInTheDocument();
  });
});
```

### API Testing with MSW

```typescript
// mocks/handlers/customerHandlers.ts
import { http, HttpResponse } from "msw";

export const customerHandlers = [
  http.get("/api/customer/:id", ({ params }) => {
    const { id } = params;

    return HttpResponse.json({
      memberId: id,
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
    });
  }),

  http.post("/api/customer/:id", async ({ request, params }) => {
    const { id } = params;
    const updates = await request.json();

    return HttpResponse.json({
      success: true,
      message: "Customer updated successfully",
    });
  }),
];
```

### E2E Testing with Playwright

```typescript
// e2e/customer-dashboard.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Customer Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    // Mock authentication
    await page.goto("/login");
    await page.fill('[data-testid="mobile-input"]', "9876543210");
    await page.click('[data-testid="request-otp"]');
    await page.fill('[data-testid="otp-input"]', "123456");
    await page.click('[data-testid="verify-otp"]');
  });

  test("should display customer profile information", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(page.locator('[data-testid="customer-name"]')).toBeVisible();
    await expect(page.locator('[data-testid="fbs-score"]')).toBeVisible();
    await expect(page.locator('[data-testid="money-sign"]')).toBeVisible();
  });

  test("should navigate to workbook pages", async ({ page }) => {
    await page.goto("/dashboard");

    await page.click('[data-testid="workbook-tab"]');
    await expect(page.locator('[data-testid="workbook-page-1"]')).toBeVisible();
  });
});
```

---

## API Integration Guide

### Architecture Overview

Our application uses a **Backend for Frontend (BFF)** pattern where Next.js API routes serve as a proxy layer to multiple external backend services:

- **Main Backend API:** `process.env.NEXT_PUBLIC_API_BASE` (customer data, financial details)
- **EOS API:** `https://newuat.customer.onefin.app/api/v3` (authentication services)
- **Next.js API Routes:** Proxy layer in `/src/app/api/` directory

### API Client Architecture

```typescript
// Multiple API clients for different services
import {
  apiFetch,
  eosApiFetch,
  defaultApiFetch,
  internalApiFetch,
} from "@/lib/api/client";

// Main backend API (with Bearer auth)
const customerData = await defaultApiFetch("/customer/profile");

// EOS API (with Basic auth)
const otpResult = await eosApiFetch("/onboarding/request-for-otp", {
  method: "POST",
  body: { mobile_number: "1234567890" },
});

// Internal Next.js API routes (no auth)
const dashboardData = await internalApiFetch(
  "/api/dashboard/customerAllDetails"
);
```

### Authentication Flow

```typescript
// 1. Request OTP
const requestOtp = async (mobileNumber: string) => {
  const response = await fetch("/api/auth/request-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      mobile_number: mobileNumber,
      app_version: "1.0.0",
      device_platform: "web",
      device_model: "browser",
    }),
  });

  return response.json();
};

// 2. Validate OTP
const validateOtp = async (mobileNumber: string, otp: string) => {
  const response = await fetch("/api/auth/validate-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      mobile_number: mobileNumber,
      otp: otp,
      app_version: "1.0.0",
      device_platform: "web",
      device_model: "browser",
    }),
  });

  return response.json();
};

// 3. Set session (handled automatically by API route)
// Cookies are set server-side for security
```

### Data Fetching Patterns

```typescript
// Pattern 1: Server-side data fetching (API routes)
// app/api/dashboard/customer/route.ts
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const customerId = searchParams.get("customer_id");

  try {
    const data = await apiFetch(`/customer/${customerId}`, {
      revalidate: 300, // 5 minutes cache
    });

    const mappedData = customerMapper(data);
    return NextResponse.json(mappedData);
  } catch (error) {
    return NextResponse.json({ error: parseApiError(error) }, { status: 500 });
  }
}

// Pattern 2: Client-side data fetching (React Query)
function useCustomerData(customerId: string) {
  return useQuery({
    queryKey: ["customer", customerId],
    queryFn: async () => {
      const response = await fetch(
        `/api/dashboard/customer?customer_id=${customerId}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch customer data");
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
  });
}
```

### Error Handling in API Routes

```typescript
// Standardized error response format
export async function GET(request: NextRequest) {
  try {
    // API logic here
    return NextResponse.json({ data: result });
  } catch (error) {
    console.error("API Error:", error);

    // Determine error type and status
    if (error instanceof ValidationError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.details },
        { status: 400 }
      );
    }

    if (error instanceof AuthenticationError) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Generic server error
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
```

---

## State Management

### When to Use What

#### Zustand (Global State)

Use for:

- User authentication state
- UI state (sidebar open/closed)
- Cross-component shared state
- Simple state that doesn't need server synchronization

```typescript
// Good use case: UI state
const useSidebarStore = create<SidebarState>((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
```

#### React Query (Server State)

Use for:

- API data fetching and caching
- Server state synchronization
- Background updates
- Optimistic updates

```typescript
// Good use case: Server data
function useCustomerMutation(customerId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updates: Partial<CustomerProfile>) =>
      updateCustomer(customerId, updates),

    // Optimistic update
    onMutate: async (newData) => {
      await queryClient.cancelQueries(["customer", customerId]);

      const previousData = queryClient.getQueryData(["customer", customerId]);

      queryClient.setQueryData(["customer", customerId], (old: any) => ({
        ...old,
        ...newData,
      }));

      return { previousData };
    },

    // Rollback on error
    onError: (err, newData, context) => {
      queryClient.setQueryData(["customer", customerId], context?.previousData);
    },

    // Refetch on success
    onSettled: () => {
      queryClient.invalidateQueries(["customer", customerId]);
    },
  });
}
```

#### Local Component State (useState)

Use for:

- Form inputs
- Component-specific UI state
- Temporary state that doesn't need persistence

```typescript
// Good use case: Form state
function CustomerForm({ customer, onSave }: Props) {
  const [formData, setFormData] = useState({
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(formData);
  };

  return <form onSubmit={handleSubmit}>{/* Form fields */}</form>;
}
```

---

## Common Development Tasks

### Adding a New Feature

#### 1. Create Feature Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/customer-profile-enhancement
```

#### 2. Define Types

```typescript
// types/CustomerProfile.ts
export interface CustomerProfileEnhancement {
  profileId: string;
  enhancementType: "basic" | "premium" | "enterprise";
  features: string[];
  activatedAt: string;
}
```

#### 3. Create API Integration

```typescript
// app/api/customer/profile-enhancement/route.ts
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const customerId = searchParams.get("customer_id");

  try {
    const data = await apiFetch(`/customer/${customerId}/profile-enhancement`);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: parseApiError(error) }, { status: 500 });
  }
}
```

#### 4. Create React Query Hook

```typescript
// hooks/useProfileEnhancement.ts
export function useProfileEnhancement(customerId: string) {
  return useQuery({
    queryKey: ["customer", customerId, "profile-enhancement"],
    queryFn: async () => {
      const response = await fetch(
        `/api/customer/profile-enhancement?customer_id=${customerId}`
      );
      return response.json();
    },
    enabled: !!customerId,
  });
}
```

#### 5. Create Component

```typescript
// components/CustomerProfileEnhancement.tsx
export function CustomerProfileEnhancement({ customerId }: Props) {
  const { data, isLoading, error } = useProfileEnhancement(customerId);

  if (isLoading) return <ProfileEnhancementSkeleton />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="profile-enhancement">
      <h3>Profile Enhancement</h3>
      <p>Type: {data.enhancementType}</p>
      <ul>
        {data.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}
```

#### 6. Add Tests

```typescript
// __tests__/components/CustomerProfileEnhancement.test.tsx
describe("CustomerProfileEnhancement", () => {
  it("should render enhancement details", () => {
    const mockData = {
      enhancementType: "premium",
      features: ["Advanced Analytics", "Priority Support"],
    };

    render(<CustomerProfileEnhancement customerId="123" />);
    // Test implementation
  });
});
```

### Debugging Common Issues

#### 1. API Integration Issues

```typescript
// Debug API calls
console.log("API Request:", {
  url: endpoint,
  method: "GET",
  headers: headers,
});

// Check response
const response = await fetch(endpoint);
console.log("API Response:", {
  status: response.status,
  statusText: response.statusText,
  headers: Object.fromEntries(response.headers.entries()),
});
```

#### 2. State Management Issues

```typescript
// Debug Zustand store
const useCustomerStore = create<CustomerState>()(
  devtools(
    (set, get) => ({
      // Store implementation
    }),
    {
      name: "customer-store", // Shows in Redux DevTools
    }
  )
);

// Debug React Query
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function App() {
  return (
    <>
      <YourApp />
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  );
}
```

#### 3. Performance Issues

```typescript
// Use React DevTools Profiler
import { Profiler } from "react";

function onRenderCallback(id, phase, actualDuration) {
  console.log("Component render:", { id, phase, actualDuration });
}

<Profiler id="CustomerDashboard" onRender={onRenderCallback}>
  <CustomerDashboard />
</Profiler>;

// Optimize expensive calculations
const expensiveValue = useMemo(() => {
  return calculateComplexValue(data);
}, [data]);

// Optimize re-renders
const MemoizedComponent = memo(CustomerCard);
```

---

## Troubleshooting Guide

### Common Issues & Solutions

#### 1. Build Errors

**Issue:** TypeScript compilation errors

```bash
Error: Type 'string | undefined' is not assignable to type 'string'
```

**Solution:**

```typescript
// Bad
const customerId = searchParams.get("customer_id");

// Good
const customerId = searchParams.get("customer_id") || "";
// Or with validation
const customerId = searchParams.get("customer_id");
if (!customerId) {
  throw new Error("Customer ID is required");
}
```

**Issue:** Module resolution errors

```bash
Error: Cannot resolve module '@/components/CustomerCard'
```

**Solution:** Check `tsconfig.json` paths configuration:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

#### 2. Runtime Errors

**Issue:** Hydration mismatches

```bash
Warning: Text content did not match. Server: "Loading..." Client: "John Doe"
```

**Solution:**

```typescript
// Bad: Different server/client rendering
function CustomerName({ customerId }: Props) {
  const { data } = useCustomerQuery(customerId);
  return <span>{data?.name || "Loading..."}</span>;
}

// Good: Consistent rendering
function CustomerName({ customerId }: Props) {
  const { data, isLoading } = useCustomerQuery(customerId);

  if (isLoading) {
    return <span>Loading...</span>;
  }

  return <span>{data?.name}</span>;
}
```

**Issue:** Authentication errors

```bash
Error: 401 Unauthorized
```

**Solution:** Check cookie configuration and API headers:

```typescript
// Verify cookies are being sent
const { authToken } = await getRuntimeConfig();
if (!authToken) {
  redirect("/login");
}

// Check API client configuration
const response = await fetch(endpoint, {
  headers: {
    Authorization: `Bearer ${authToken}`,
    "Content-Type": "application/json",
  },
});
```

#### 3. Performance Issues

**Issue:** Slow page loads
**Solution:**

```typescript
// 1. Check bundle size
npm run build
npm run analyze

// 2. Implement code splitting
const CustomerDashboard = lazy(() => import('./CustomerDashboard'));

// 3. Optimize images
import Image from 'next/image';

<Image
  src="/customer-avatar.jpg"
  alt="Customer Avatar"
  width={100}
  height={100}
  priority={false}
/>

// 4. Use React Query caching effectively
const { data } = useQuery({
  queryKey: ['customer', customerId],
  queryFn: fetchCustomer,
  staleTime: 5 * 60 * 1000, // 5 minutes
  gcTime: 10 * 60 * 1000,   // 10 minutes
});
```

### Development Tools

#### VS Code Extensions

```json
// .vscode/extensions.json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

#### Browser DevTools

- **React DevTools:** Component inspection and profiling
- **Redux DevTools:** Zustand store debugging
- **Network Tab:** API request/response debugging
- **Performance Tab:** Runtime performance analysis

---

## Next Steps

### Your First Week

- [ ] Set up development environment
- [ ] Read through existing code in `/src/components`
- [ ] Run the test suite and understand the testing patterns
- [ ] Pick up a small bug fix or enhancement ticket
- [ ] Attend team standup and planning meetings

### Your First Month

- [ ] Implement a complete feature from API to UI
- [ ] Write comprehensive tests for your feature
- [ ] Participate in code reviews
- [ ] Contribute to documentation improvements
- [ ] Understand the business domain deeply

### Ongoing Learning

- [ ] Stay updated with Next.js and React best practices
- [ ] Learn about financial services domain knowledge
- [ ] Contribute to architectural decisions
- [ ] Mentor new team members

---

## Getting Help

### Team Resources

- **Documentation:** `/docs` folder for detailed guides
- **Code Reviews:** Always request reviews for learning
- **Pair Programming:** Schedule sessions with senior developers

### External Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Welcome to the team! We're excited to have you contribute to building the future of financial advisory technology.** 🚀

---

**Document Maintenance:**

- **Review Schedule:** Monthly updates
- **Feedback:** Submit improvements via pull requests
- **Questions:** Reach out to anyone in the team.
