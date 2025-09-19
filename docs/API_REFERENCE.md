# API Reference Guide

**Document Version:** 1.0  
**Last Updated:** August 2025  
**Maintained by:** Aayush Kedawat  
**Purpose:** API documentation for Customer Web Dashboard

---

## Overview

This document provides information about the Customer Web Dashboard API endpoints and integration patterns. The application uses a Backend for Frontend (BFF) pattern where Next.js API routes serve as a proxy layer to multiple external backend services.

### External API Services

- **Main Backend:** `process.env.NEXT_PUBLIC_API_BASE` (customer data, workbook content)
- **EOS API:** `https://newuat.customer.onefin.app/api/v3` (authentication services)
- **Taxation API:** `https://newuat.taxation.onefin.app/` (tax planning and FWP reports)

### API Client Architecture

The application uses different API clients for different services:

- `defaultApiFetch()` - Main backend with Bearer token auth
- `eosApiFetch()` - EOS API with Basic auth
- `apiFetch()` - Generic client with configurable auth and base URL
- `internalApiFetch()` - Next.js API routes (no external auth)

---

## Authentication

### Overview

The API uses cookie-based authentication with HTTP-only cookies for security. Next.js API routes handle authentication tokens server-side and proxy requests to external APIs.

### Authentication Flow

#### 1. Request OTP

```http
POST /api/auth/request-otp
Content-Type: application/json

{
  "mobile_number": "9876543210",
  "otp_autoread_string": "optional_string",
  "app_version": "1.0.0",
  "device_platform": "web",
  "device_model": "browser"
}
```

**Implementation:** Proxies to EOS API using `eosApiFetch()` with Basic auth.

**Response:**

```json
{
  "success": true,
  "message": "OTP sent successfully"
}
```

#### 2. Validate OTP

```http
POST /api/auth/validate-otp
Content-Type: application/json

{
  "mobile_number": "9876543210",
  "otp": "123456",
  "app_version": "1.0.0",
  "device_platform": "web",
  "device_model": "browser",
  "notification_token": "optional_token",
  "whatsapp_enabled": true
}
```

**Implementation:**

- Proxies to EOS API using `eosApiFetch()`
- Sets HTTP-only cookies on successful validation
- Calls `setAuthToken()` and `setUserSession()` server-side

**Response:**

```json
{
  "success": true,
  "message": "OTP validated successfully",
  "data": {
    "otp_valid": true,
    "access_token": "jwt_token_here",
    "user_id": "user_123",
    "first_name": "John",
    "last_name": "Doe",
    "mobile_number": "9876543210",
    "email": "john.doe@example.com",
    "flow": "existing_customer"
  }
}
```

#### 3. Check Authentication Status

```http
GET /api/auth/check
```

**Implementation:** Checks server-side cookies using `getRuntimeConfig()`.

**Response:**

```json
{
  "isAuthenticated": true,
  "message": "User is authenticated",
  "user": {
    "userCode": "user_123",
    "customerCode": "customer_456"
  }
}
```

#### 4. Logout

```http
POST /api/auth/logout
```

**Implementation:** Clears HTTP-only cookies using `clearAuthToken()`.

---

## API Endpoints

### Customer Management

#### Get Customer Details

```http
GET /api/dashboard/customerAllDetails?user_code={userCode}&customer_code={customerCode}
```

**Implementation:**

- Uses `apiFetch()` to main backend API
- Applies `customerAllDetailsApiResponseMapper()` for data transformation
- 3000 second cache revalidation

**Parameters:**

- `user_code` (required): User identifier
- `customer_code` (required): Customer identifier

### Workbook Management

#### Get Workbook Page 1

```http
GET /api/dashboard/workbookPage1?user_code={userCode}
```

**Implementation:**

- Uses `defaultApiFetch()` with Bearer token auth
- Proxies to `/workbook/?user_code=${userCode}&page_no=1`
- Applies `mapToWorkbookPage1()` mapper
- 300 second cache revalidation

#### Get Workbook Page 2

```http
GET /api/dashboard/workbookPage2?user_code={userCode}
```

**Implementation:** Similar to Page 1, with `page_no=2` parameter.

#### Get Workbook Page 5

```http
GET /api/dashboard/workbookPage5?user_code={userCode}
```

**Implementation:** Similar to Page 1, with `page_no=5` parameter.

#### Get Workbook Summary

```http
GET /api/dashboard/workbookSummaryRecommendation?user_code={userCode}
```

**Implementation:** Proxies to workbook summary endpoint with data mapping.

### Tax Planning

#### Get Tax Planning Report (FWP)

```http
GET /api/dashboard/eosWorkbookFwp?customer_code={customerCode}&is_for_fwp={isForFwp}
```

**Implementation:**

- Uses `apiFetch()` with custom base URL: `https://newuat.taxation.onefin.app/`
- Proxies to `eos/eos_workbook_fwp` endpoint
- Applies `mapToEOSWorkbookFwp()` mapper
- Handles custom error responses with `status_code` field

**Parameters:**

- `customer_code` (required): Customer identifier
- `is_for_fwp` (optional): FWP report flag

#### Get Policy Evaluation

```http
GET /api/dashboard/policyEvaluation?user_code={userCode}&customer_code={customerCode}
```

**Implementation:** Proxies to main backend API for policy evaluation data.

#### Get Surrender Impact Analysis

```http
GET /api/dashboard/surrenderImpact?user_code={userCode}&customer_code={customerCode}
```

**Implementation:** Proxies to main backend API for surrender impact analysis.

---

## Data Models

### Authentication Types

```typescript
// From src/types/auth.ts
interface ValidateOtpRequest {
  mobile_number: string;
  otp: string;
  customer_app_instance_id?: string;
  app_version: string;
  device_platform: string;
  device_model: string;
  notification_token?: string;
  whatsapp_enabled?: boolean;
}

interface ValidateOtpResponse {
  otp_valid: boolean;
  temp_code: string;
  customer_found: boolean;
  access_token: string;
  user_id: string;
  first_name: string;
  last_name: string;
  mobile_number: string;
  email: string;
  flow: string;
}
```

### Customer Profile Types

```typescript
// From src/models/customer/types/CustomerProfileSummaryModel.ts
interface CustomerDetails {
  member_id: string;
  kyc_status: string;
  Source: string;
  first_name: string;
  last_name: string | null;
  city: string;
  state: string;
  country: string;
  dob: string;
  occupation: string;
  education: string;
  email: string;
  gender: string;
  marital_status: string;
  mobile_number: string;
  money_sign: string;
  retirement_age: number;
  fbs: number;
  is_fbs_generated: boolean;
  age: number;
}
```

### Workbook Types

```typescript
// From src/models/workbook/model/page1.ts
interface WorkbookPage1 {
  full_name: string;
  age: number;
  meeting_type: string | null;
  marital_status: string;
  meeting_start: string;
  meeting_end: string;
  money_sign: string;
  last_calculated_date: string;
  behavioural_biases: BehaviouralBiases;
  fbs: number;
  gen_profile: string;
  gen_profile_desc: string;
  building_phase: BuildingPhase;
  dependency: Dependency;
  dependents: Dependents;
}
```

### Tax Planning Types

```typescript
// From src/models/taxation/model/fwpModel.ts
interface EOSWorkbookFwpApiResponse {
  customerCode: string;
  userCode: string;
  financialYear: string;
  incomeDetails: IncomeDetails;
  taxRegime: "old" | "new";
  oldRegimeTax: TaxRegimeDetails;
  newRegimeTax: TaxRegimeDetails;
  actionList: { action: string }[];
}
```

---

## Error Handling

### Standard Error Response Format

```json
{
  "error": "Error message description",
  "status": 500
}
```

### Common HTTP Status Codes

- **200:** Success
- **400:** Bad Request (missing parameters, validation errors)
- **401:** Unauthorized (authentication required)
- **500:** Internal Server Error (external API errors, server issues)

### Error Handling Implementation

```typescript
// Standard error handling in API routes
try {
  const data = await apiFetch("/endpoint");
  return NextResponse.json(data);
} catch (err: any) {
  return NextResponse.json({ error: err.message }, { status: 500 });
}
```

---

## Integration Examples

### Frontend Integration with API Client

#### Using Different API Clients

```typescript
import {
  defaultApiFetch,
  eosApiFetch,
  apiFetch,
  internalApiFetch,
} from "@/lib/api/client";

// Main backend API (Bearer auth)
const customerData = await defaultApiFetch("/customer/profile");

// EOS API (Basic auth)
const otpResult = await eosApiFetch("/onboarding/request-for-otp", {
  method: "POST",
  body: { mobile_number: "1234567890" },
});

// Custom API with specific base URL
const taxData = await apiFetch("/eos/eos_workbook_fwp", {
  baseUrl: "https://newuat.taxation.onefin.app/",
  method: "GET",
});

// Internal Next.js API routes
const dashboardData = await internalApiFetch(
  "/api/dashboard/customerAllDetails"
);
```

#### React Query Integration

```typescript
// hooks/useCustomerData.ts
export function useCustomerData(userCode: string, customerCode: string) {
  return useQuery({
    queryKey: ["customer", userCode, customerCode],
    queryFn: async () => {
      const response = await fetch(
        `/api/dashboard/customerAllDetails?user_code=${userCode}&customer_code=${customerCode}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch customer data");
      }

      return response.json();
    },
    enabled: !!(userCode && customerCode),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

### Error Handling Utility

```typescript
// From src/utils/parseApiError.ts
export function parseApiError(error: unknown, options?: ParseOptions) {
  try {
    if (typeof error === "string") {
      const parsed = JSON.parse(error);
      return parsed;
    }

    if (error instanceof Error) {
      try {
        const parsed = JSON.parse(error.message);
        return parsed;
      } catch {
        return { code: 500, message: error.message };
      }
    }

    return { code: 500, message: "Unknown error" };
  } catch {
    return { code: 500, message: "Parse error" };
  }
}
```

---

## Testing

### API Testing with MSW

```typescript
// mocks/handlers/customerHandlers.ts
import { http, HttpResponse } from "msw";

export const customerHandlers = [
  http.get("/api/dashboard/customerAllDetails", ({ request }) => {
    const url = new URL(request.url);
    const userCode = url.searchParams.get("user_code");
    const customerCode = url.searchParams.get("customer_code");

    if (!userCode || !customerCode) {
      return HttpResponse.json(
        { error: "Missing required parameters" },
        { status: 400 }
      );
    }

    return HttpResponse.json({
      customer: {
        member_id: customerCode,
        first_name: "John",
        last_name: "Doe",
      },
    });
  }),
];
```

### Current Testing Status

- **Unit Tests:** Limited (1 test file: `parseApiError.test.ts`)
- **API Mocking:** MSW configured but not extensively used
- **E2E Testing:** Playwright configured but not implemented
- **Integration Tests:** Not implemented

---

## Rate Limiting

**Current Status:** No rate limiting implemented at the application level. Rate limiting may be handled by external API services or infrastructure layer.

---

## Performance Considerations

### Current Optimizations

- **Caching:** API routes use `revalidate` parameter for server-side caching
- **Data Transformation:** Mappers transform external API responses to internal models
- **Error Handling:** Fallback mechanisms in API client

### Caching Strategy

```typescript
// Example from API routes
const data = await apiFetch("/endpoint", {
  revalidate: 300, // 5 minutes server-side cache
});
```

---

## Security Implementation

### Authentication Methods

- **Bearer Token:** For main backend and taxation APIs
- **Basic Auth:** For EOS authentication endpoints
- **HTTP-only Cookies:** Secure session management
- **Server-side Proxy:** API credentials never exposed to client

### CORS Configuration

```typescript
// Standard headers in API client
const headers = {
  "Content-Type": "application/json",
  origin: "https://newuat.onefin.app",
};
```

---

**Document Maintenance:**

- **Review Frequency:** Monthly
- **Update Process:** Update when API changes are made
- **Stakeholders:** Frontend Team, Backend Integration Team
