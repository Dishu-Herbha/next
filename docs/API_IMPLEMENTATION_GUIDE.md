# API Implementation Guide for React Beginners

## What This Document Is About

If you're new to React and wondering why our API code looks complex, this guide will help you understand our approach. We'll compare the "old way" of fetching data with our current implementation, showing you why we chose this pattern and what benefits it brings.

## The Problem We're Solving

When you're new to React, fetching data from APIs seems straightforward. But as applications grow, simple approaches become problematic. Let's see why.

### The "Simple" Way (What Most Beginners Try)

```jsx
// ❌ The beginner approach - looks simple but has many problems
function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/dashboard/workbook")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return <div>{/* render data */}</div>;
}
```

**Problems with this approach:**

1. **Repetitive code** - Every component needs the same loading/error logic
2. **No caching** - Data is fetched every time component mounts
3. **No background updates** - Stale data stays stale
4. **Race conditions** - Multiple requests can interfere with each other
5. **Memory leaks** - Requests continue even after component unmounts
6. **No retry logic** - Failed requests just fail
7. **Hard to test** - Lots of state management logic mixed with UI

### Our Solution: React Query + Layered Architecture

```jsx
// ✅ Our approach - more setup, but much more powerful
function Dashboard() {
  const { userCode, customerCode } = useAuth();
  const { workbookPage1, allDetails } = useDashboardData({
    userCode,
    customerCode,
  });

  if (workbookPage1.isLoading) return <div>Loading...</div>;
  if (workbookPage1.error) return <div>Error occurred</div>;

  return <div>{/* render workbookPage1.data */}</div>;
}
```

## Our Architecture (Simplified)

Think of our architecture like a restaurant:

```
🍽️  Component (Customer)
     ↓ "I want food"
🧑‍🍳  Custom Hook (Waiter)
     ↓ "Let me get that for you"
📋  Query Function (Kitchen Order)
     ↓ "Prepare this dish"
🚚  API Client (Delivery Service)
     ↓ "Fetch ingredients"
🏪  Next.js API Route (Local Store)
     ↓ "Get from supplier"
🏭  External API (Supplier)
```

Each layer has a specific job, making the system easier to understand and maintain.

## Why Hooks Are Crucial to Our Architecture

Before diving into React Query, let's understand why hooks are fundamental to modern React development and our API pattern.

### What Are Hooks? (Simple Explanation)

Hooks are special functions that let you "hook into" React features. Think of them as superpowers for your components.

```jsx
// These are all hooks (notice they start with "use")
const [state, setState] = useState(initialValue);  // State superpower
const data = useEffect(() => {}, []);              // Side effect superpower
const { data } = useQuery({...});                  // Data fetching superpower
const { user } = useDashboardData({...});          // Custom superpower
```

### The Evolution: Class Components → Hooks

#### ❌ The Old Way (Class Components)

```jsx
// Before hooks, we had to use class components for state and lifecycle
class Dashboard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: null,
      loading: false,
      error: null,
    };
  }

  componentDidMount() {
    this.setState({ loading: true });
    fetch("/api/data")
      .then((res) => res.json())
      .then((data) => this.setState({ data, loading: false }))
      .catch((error) => this.setState({ error, loading: false }));
  }

  componentWillUnmount() {
    // Clean up logic here
  }

  render() {
    const { data, loading, error } = this.state;
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error</div>;
    return <div>{/* render data */}</div>;
  }
}
```

**Problems with class components:**

- **Verbose** - Lots of boilerplate code
- **Hard to reuse logic** - Can't easily share stateful logic between components
- **Complex lifecycle** - componentDidMount, componentDidUpdate, componentWillUnmount
- **This binding issues** - Confusing `this` context
- **Hard to test** - More complex setup

#### ✅ The Modern Way (Hooks)

```jsx
// With hooks, same functionality in much less code
function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/data")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;
  return <div>{/* render data */}</div>;
}
```

### Why Custom Hooks Are Game-Changers

The real power of hooks comes when you create your own. Custom hooks let you extract and reuse stateful logic.

#### ❌ Without Custom Hooks (Repetitive)

```jsx
// UserProfile.jsx - Duplicate logic
function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/user")
      .then((res) => res.json())
      .then(setUser)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  // ... render logic
}

// UserSettings.jsx - Same logic repeated
function UserSettings() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/user")
      .then((res) => res.json())
      .then(setUser)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  // ... render logic
}
```

#### ✅ With Custom Hooks (Reusable)

```jsx
// hooks/useUser.js - Extract the logic once
function useUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/user")
      .then((res) => res.json())
      .then(setUser)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { user, loading, error };
}

// UserProfile.jsx - Clean and simple
function UserProfile() {
  const { user, loading, error } = useUser();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;
  return <div>Hello {user.name}</div>;
}

// UserSettings.jsx - Same clean pattern
function UserSettings() {
  const { user, loading, error } = useUser();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;
  return <div>Settings for {user.name}</div>;
}
```

### How Our `useDashboardData` Hook Works

Our custom hook is like a super-powered version of the simple `useUser` example above:

```jsx
// hooks/useDashboardData.ts
export const useDashboardData = ({ userCode, customerCode }) => {
  // Multiple React Query hooks working together
  const workbookPage1 = useQuery({
    queryKey: ["workbookPage1", customerCode],
    queryFn: () => fetchWorkbookPage1(customerCode),
  });

  const allDetails = useQuery({
    queryKey: ["allDetails", userCode, customerCode],
    queryFn: () => fetchAllDetails(userCode, customerCode),
  });

  const policyEvaluation = useQuery({
    queryKey: ["policyEvaluation", customerCode],
    queryFn: () => fetchPolicyEvaluation(customerCode),
  });

  // Return everything in a nice package
  return {
    workbookPage1,
    allDetails,
    policyEvaluation,
    // ... more queries
  };
};
```

### Why This Hook Pattern Is Powerful

#### 1. **Encapsulation** - Hide Complexity

```jsx
// Component doesn't need to know about individual queries
function Dashboard() {
  // One simple call gets all dashboard data
  const dashboardData = useDashboardData({ userCode, customerCode });

  // Component focuses on rendering, not data fetching
  return <DashboardUI data={dashboardData} />;
}
```

#### 2. **Reusability** - Use Anywhere

```jsx
// Same hook works in different components
function DashboardPage() {
  const data = useDashboardData({ userCode, customerCode });
  return <FullDashboard data={data} />;
}

function DashboardWidget() {
  const data = useDashboardData({ userCode, customerCode });
  return <MiniDashboard data={data} />;
}

function DashboardModal() {
  const data = useDashboardData({ userCode, customerCode });
  return <ModalDashboard data={data} />;
}
```

#### 3. **Parallel Loading** - Better Performance

```jsx
// All queries run at the same time, not one after another
const useDashboardData = ({ userCode, customerCode }) => {
  const workbook = useQuery({...});     // Starts immediately
  const customer = useQuery({...});     // Starts immediately
  const policy = useQuery({...});       // Starts immediately

  // All three API calls happen in parallel!
  return { workbook, customer, policy };
};
```

#### 4. **Consistent Caching** - Smart Performance

```jsx
// Same cache keys used everywhere = consistent caching
function ComponentA() {
  const { workbookPage1 } = useDashboardData({ userCode, customerCode });
  // Fetches data
}

function ComponentB() {
  const { workbookPage1 } = useDashboardData({ userCode, customerCode });
  // Uses cached data from ComponentA!
}
```

#### 5. **Easy Testing** - Isolated Logic

```jsx
// Test the hook independently of components
import { renderHook } from "@testing-library/react";
import { useDashboardData } from "./useDashboardData";

test("should fetch dashboard data", async () => {
  const { result } = renderHook(() =>
    useDashboardData({ userCode: "test", customerCode: "test" })
  );

  // Test just the data fetching logic
  expect(result.current.workbookPage1.isLoading).toBe(true);
});
```

### Hooks vs Other Patterns

#### ❌ Render Props Pattern (Old Way)

```jsx
// Old pattern - complex and hard to compose
<DataFetcher
  render={({ data, loading, error }) => (
    <UserFetcher
      render={({ user, userLoading, userError }) => (
        <PolicyFetcher
          render={({ policy, policyLoading, policyError }) => (
            <Dashboard
              data={data}
              user={user}
              policy={policy}
              loading={loading || userLoading || policyLoading}
            />
          )}
        />
      )}
    />
  )}
/>
```

#### ✅ Hooks Pattern (Modern Way)

```jsx
// Modern pattern - clean and composable
function Dashboard() {
  const { workbook, user, policy } = useDashboardData({
    userCode,
    customerCode,
  });

  return <DashboardUI workbook={workbook} user={user} policy={policy} />;
}
```

### Rules of Hooks (Important!)

Hooks have rules that might seem weird at first, but they're important:

#### 1. **Only Call Hooks at the Top Level**

```jsx
// ❌ Wrong - hooks inside conditions
function MyComponent({ shouldFetchData }) {
  if (shouldFetchData) {
    const { data } = useQuery({...}); // This breaks React!
  }
}

// ✅ Correct - hooks at top level
function MyComponent({ shouldFetchData }) {
  const { data } = useQuery({
    ...queryConfig,
    enabled: shouldFetchData  // Use enabled option instead
  });
}
```

#### 2. **Only Call Hooks from React Functions**

```jsx
// ❌ Wrong - hooks in regular functions
function regularFunction() {
  const [state, setState] = useState(0); // This breaks React!
}

// ✅ Correct - hooks in React components or custom hooks
function MyComponent() {
  const [state, setState] = useState(0); // ✅ In component
}

function useMyCustomHook() {
  const [state, setState] = useState(0); // ✅ In custom hook
}
```

### Why Hooks Make Our API Pattern Possible

Without hooks, our clean API pattern wouldn't be possible:

```jsx
// This beautiful, simple component is only possible because of hooks
function Dashboard() {
  const { userCode, customerCode } = useAuth(); // Custom hook
  const dashboardData = useDashboardData({
    // Custom hook
    userCode,
    customerCode,
  });

  return <DashboardUI data={dashboardData} />;
}
```

**What hooks enable:**

- **Composition** - Combine multiple hooks easily
- **Reusability** - Same logic in multiple components
- **Separation of concerns** - Data fetching separate from UI
- **Testing** - Test hooks independently
- **Performance** - Smart caching and parallel loading

## Why React Query? (The Simple Explanation)

React Query is like having a smart assistant that handles all the boring, repetitive parts of data fetching. Here's what it does for us:

### 1. **Automatic Loading States**

```jsx
// ❌ Manual way - you write this every time
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [data, setData] = useState(null);

// ✅ React Query way - automatic
const { data, isLoading, error } = useQuery({
  queryKey: ["workbook"],
  queryFn: fetchWorkbook,
});
```

### 2. **Smart Caching (Like Browser Cache, But Better)**

```jsx
// ❌ Without caching - fetches every time
function PageA() {
  useEffect(() => {
    fetch("/api/user").then(/* ... */); // Fetches data
  }, []);
}

function PageB() {
  useEffect(() => {
    fetch("/api/user").then(/* ... */); // Fetches SAME data again!
  }, []);
}

// ✅ With React Query - smart caching
function PageA() {
  const { data } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser, // Fetches data
  });
}

function PageB() {
  const { data } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser, // Uses cached data instantly!
  });
}
```

### 3. **Background Updates**

```jsx
// ❌ Manual way - data gets stale
const [data, setData] = useState(null);
// Data never updates unless user refreshes page

// ✅ React Query way - keeps data fresh
const { data } = useQuery({
  queryKey: ["user"],
  queryFn: fetchUser,
  staleTime: 5 * 60 * 1000, // Refetches after 5 minutes
});
// Data automatically updates in background
```

### 4. **Error Handling Made Easy**

```jsx
// ❌ Manual error handling
const [error, setError] = useState(null);
const [retryCount, setRetryCount] = useState(0);

const fetchData = async () => {
  try {
    const response = await fetch("/api/data");
    if (!response.ok) throw new Error("Failed");
    // ... handle success
  } catch (err) {
    setError(err);
    if (retryCount < 3) {
      setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        fetchData(); // Retry
      }, 1000);
    }
  }
};

// ✅ React Query handles retries automatically
const { data, error, isError } = useQuery({
  queryKey: ["data"],
  queryFn: fetchData,
  retry: 3, // Automatically retries 3 times
  retryDelay: 1000, // Waits 1 second between retries
});
```

## Pros and Cons of Our Approach

### ✅ Pros

**For Beginners:**

- **Less code to write** - No more useState/useEffect for every API call
- **Consistent patterns** - Same approach everywhere in the app
- **Built-in best practices** - Caching, error handling, retries work automatically
- **Better user experience** - Faster loading, background updates

**For the Team:**

- **Fewer bugs** - Less manual state management means fewer places for bugs
- **Easier testing** - Query functions are pure functions, easy to test
- **Better performance** - Smart caching reduces server load
- **Easier debugging** - React Query DevTools show exactly what's happening

**For the Product:**

- **Faster app** - Cached data loads instantly
- **More reliable** - Automatic retries and error handling
- **Better offline experience** - Cached data available when network is poor
- **Reduced server costs** - Fewer unnecessary API calls

### ❌ Cons

**Learning Curve:**

- **More concepts to learn** - Query keys, cache invalidation, stale time
- **Initial complexity** - More files and layers than simple fetch
- **New debugging skills** - Need to understand React Query DevTools

**Setup Overhead:**

- **More dependencies** - Additional library to maintain
- **More abstraction** - Harder to see exactly what's happening under the hood
- **Team alignment** - Everyone needs to follow the same patterns

**When It Might Be Overkill:**

- **Very simple apps** - If you only have 1-2 API calls, this might be too much
- **Static data** - If data never changes, simple fetch might be enough
- **Prototype/MVP** - For quick prototypes, this adds complexity

## Comparison: Before vs After

### Scenario: User Dashboard with Multiple Data Sources

#### ❌ The Old Way (What It Would Look Like Without Our Pattern)

```jsx
// DashboardPage.jsx - Messy and hard to maintain
function DashboardPage() {
  // Separate state for each piece of data
  const [workbookData, setWorkbookData] = useState(null);
  const [workbookLoading, setWorkbookLoading] = useState(false);
  const [workbookError, setWorkbookError] = useState(null);

  const [customerData, setCustomerData] = useState(null);
  const [customerLoading, setCustomerLoading] = useState(false);
  const [customerError, setCustomerError] = useState(null);

  const [policyData, setPolicyData] = useState(null);
  const [policyLoading, setPolicyLoading] = useState(false);
  const [policyError, setPolicyError] = useState(null);

  // Separate useEffect for each API call
  useEffect(() => {
    setWorkbookLoading(true);
    fetch("/api/workbook")
      .then((res) => res.json())
      .then((data) => {
        setWorkbookData(data);
        setWorkbookLoading(false);
      })
      .catch((err) => {
        setWorkbookError(err);
        setWorkbookLoading(false);
      });
  }, []);

  useEffect(() => {
    setCustomerLoading(true);
    fetch("/api/customer")
      .then((res) => res.json())
      .then((data) => {
        setCustomerData(data);
        setCustomerLoading(false);
      })
      .catch((err) => {
        setCustomerError(err);
        setCustomerLoading(false);
      });
  }, []);

  // ... more useEffects for other data

  // Complex loading logic
  const isLoading = workbookLoading || customerLoading || policyLoading;
  const hasError = workbookError || customerError || policyError;

  if (isLoading) return <div>Loading...</div>;
  if (hasError) return <div>Something went wrong</div>;

  return (
    <div>
      <WorkbookSection data={workbookData} />
      <CustomerSection data={customerData} />
      <PolicySection data={policyData} />
    </div>
  );
}
```

**Problems:**

- 30+ lines of repetitive state management
- Easy to forget loading states or error handling
- No caching - refetches every time
- Hard to test
- Difficult to share data between components

#### ✅ Our Way (Clean and Maintainable)

```jsx
// DashboardPage.jsx - Clean and simple
function DashboardPage() {
  const { userCode, customerCode } = useAuth();
  const { workbookPage1, allDetails, policyEvaluation } = useDashboardData({
    userCode,
    customerCode,
  });

  const isLoading =
    workbookPage1.isLoading ||
    allDetails.isLoading ||
    policyEvaluation.isLoading;
  const hasError =
    workbookPage1.isError || allDetails.isError || policyEvaluation.isError;

  if (isLoading) return <div>Loading...</div>;
  if (hasError) return <div>Something went wrong</div>;

  return (
    <div>
      <WorkbookSection data={workbookPage1.data} />
      <CustomerSection data={allDetails.data} />
      <PolicySection data={policyEvaluation.data} />
    </div>
  );
}
```

**Benefits:**

- Only 15 lines of code
- All data fetching logic is reusable
- Automatic caching and background updates
- Easy to test each piece separately
- Data can be shared across components

## Understanding Our Layers (Step by Step)

Let's break down each layer of our architecture with simple examples:

### Layer 1: Query Functions (The "What to Fetch")

```typescript
// src/queries/dashboardQueries.ts
// These are simple functions that know HOW to fetch data

export const fetchWorkbookPage1 = async (userCode: string) => {
  const res = await fetch(`/api/dashboard/workbookPage1?user_code=${userCode}`);
  if (!res.ok) throw new Error("Failed to fetch workbook page 1");
  return res.json() as Promise<WorkbookPage1>;
};
```

**Why separate these?**

- **Reusable** - Can be used in different components
- **Testable** - Easy to test in isolation
- **Type-safe** - TypeScript knows what data to expect
- **Consistent** - Same pattern for all API calls

### Layer 2: Custom Hook (The "Data Manager")

```typescript
// src/hooks/useDashboardData.ts
// This hook combines multiple queries and manages them together

export const useDashboardData = ({ userCode, customerCode }) => {
  const workbookPage1 = useQuery({
    queryKey: ["workbookPage1", customerCode],
    queryFn: () => fetchWorkbookPage1(customerCode),
  });

  const allDetails = useQuery({
    queryKey: ["allDetails", userCode, customerCode],
    queryFn: () => fetchAllDetails(userCode, customerCode),
  });

  return {
    workbookPage1,
    allDetails,
    // ... other queries
  };
};
```

**Why this pattern?**

- **Centralized** - All dashboard data in one place
- **Parallel loading** - All queries run at the same time
- **Easy to use** - Components just call one hook
- **Consistent caching** - Same cache keys everywhere

**How Hooks Make This Possible:**
Without hooks, we'd need complex class components or render props to achieve this. Hooks let us:

```jsx
// ❌ Without hooks - would need complex patterns
class Dashboard extends Component {
  // Lots of lifecycle methods and state management
  // Hard to reuse this logic
  // Difficult to compose multiple data sources
}

// ✅ With hooks - clean and composable
function Dashboard() {
  const data = useDashboardData({ userCode, customerCode });
  // Hook handles all the complexity internally
  // Easy to reuse in other components
  // Simple to test and maintain
}
```

### Layer 3: API Client (The "How to Fetch")

```typescript
// lib/api/client.ts
// Handles authentication, error handling, retries

export async function defaultApiFetch(endpoint: string, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${authToken}`, // Automatic auth
  };

  const response = await fetch(`${baseUrl}${endpoint}`, {
    headers,
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}
```

**Why this layer?**

- **Authentication** - Handles auth tokens automatically
- **Error handling** - Consistent error messages
- **Base URLs** - Easy to switch between environments
- **Retry logic** - Automatic retries for failed requests

### Layer 4: Next.js API Routes (The "Middleman")

```typescript
// src/app/api/dashboard/workbookPage1/route.ts
// Sits between frontend and external APIs

export async function GET(req: NextRequest) {
  const userCode = searchParams.get("user_code");

  try {
    // Fetch from external API
    const data = await defaultApiFetch(
      `/workbook/?user_code=${userCode}&page_no=1`
    );

    // Transform data for frontend
    const parsed = mapToWorkbookPage1(data.data);

    return NextResponse.json(parsed);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
```

**Why this layer?**

- **Security** - API keys stay on server
- **Data transformation** - Clean up external API responses
- **Caching** - Server-side caching for better performance
- **Error handling** - Consistent error responses

## React Query Configuration (Simplified)

```typescript
// src/providers/providers.tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Don't refetch when switching tabs
      refetchOnReconnect: false, // Don't refetch when internet reconnects
      retry: 1, // Try failed requests once more
    },
  },
});
```

**What these settings mean:**

- `refetchOnWindowFocus: false` - Prevents unnecessary requests when you switch browser tabs
- `refetchOnReconnect: false` - Prevents spam requests when your internet reconnects
- `retry: 1` - If a request fails, try it one more time before giving up

## Common Patterns You'll See

### 1. Query Keys (The "Cache Address")

```typescript
// Query keys are like addresses for cached data
queryKey: ["workbookPage1", customerCode]; // Cache key for workbook data
queryKey: ["allDetails", userCode, customerCode]; // Cache key for customer details
```

**Rules:**

- First item is the resource name
- Following items are the parameters that make this data unique
- Same query key = same cached data

### 2. Loading States

```jsx
// Every query gives you these states automatically
const { data, isLoading, isError, error } = useQuery({...});

if (isLoading) return <div>Loading...</div>;
if (isError) return <div>Error: {error.message}</div>;
return <div>Data: {JSON.stringify(data)}</div>;
```

### 3. Dependent Queries

```typescript
// Sometimes one query depends on another
const userQuery = useQuery({
  queryKey: ["user"],
  queryFn: fetchUser,
});

const profileQuery = useQuery({
  queryKey: ["profile", userQuery.data?.id],
  queryFn: () => fetchProfile(userQuery.data.id),
  enabled: !!userQuery.data?.id, // Only run when we have user ID
});
```

## When to Use Each Pattern

### Use Simple Fetch When:

- **Learning React** - Start with basics first
- **One-time data** - Data that never changes
- **Simple prototypes** - Quick and dirty solutions
- **Static content** - Like fetching a config file once

### Use Our React Query Pattern When:

- **User data** - Data that changes and needs caching
- **Multiple API calls** - Dashboard with several data sources
- **Real applications** - Anything users will actually use
- **Team projects** - When multiple people work on the code

## Getting Started (For New Team Members)

### 1. **Start by Understanding the Flow**

1. Component needs data → calls `useDashboardData`
2. Hook uses React Query → calls query functions
3. Query functions → call API routes
4. API routes → call external APIs

### 2. **Learn React Query Basics**

- `useQuery` - for fetching data
- `queryKey` - for caching
- `queryFn` - the function that fetches data
- `isLoading`, `isError`, `data` - the states you get back

### 3. **Practice with Simple Examples**

```jsx
// Start with this simple pattern
const { data, isLoading, isError } = useQuery({
  queryKey: ["simple-data"],
  queryFn: () => fetch("/api/simple").then((res) => res.json()),
});
```

### 4. **Gradually Add Complexity**

- Add error handling
- Add loading states
- Combine multiple queries
- Use our custom hooks

## Debugging Tips

### 1. **Use React Query DevTools**

```jsx
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// Add this to see what's happening with your queries
<ReactQueryDevtools initialIsOpen={false} />;
```

### 2. **Check the Network Tab**

- See what API calls are actually being made
- Check if data is being cached (fewer network requests)

### 3. **Console Log Query States**

```jsx
const query = useQuery({...});
console.log('Query state:', {
  isLoading: query.isLoading,
  isError: query.isError,
  data: query.data
});
```

## Common Mistakes (And How to Avoid Them)

### 1. **Forgetting Query Keys**

```jsx
// ❌ Wrong - same query key for different data
useQuery({
  queryKey: ["user"], // Same key for all users!
  queryFn: () => fetchUser(userId),
});

// ✅ Correct - include the userId in the key
useQuery({
  queryKey: ["user", userId], // Different key for each user
  queryFn: () => fetchUser(userId),
});
```

### 2. **Not Handling Loading States**

```jsx
// ❌ Wrong - component crashes when data is undefined
const { data } = useQuery({...});
return <div>{data.name}</div>;  // Crashes if data is undefined

// ✅ Correct - handle loading state
const { data, isLoading } = useQuery({...});
if (isLoading) return <div>Loading...</div>;
return <div>{data.name}</div>;
```

### 3. **Overusing useEffect**

```jsx
// ❌ Wrong - using useEffect for data fetching
const [data, setData] = useState(null);
useEffect(() => {
  fetch("/api/data")
    .then((res) => res.json())
    .then(setData);
}, []);

// ✅ Correct - use React Query
const { data } = useQuery({
  queryKey: ["data"],
  queryFn: () => fetch("/api/data").then((res) => res.json()),
});
```

## The Perfect Marriage: Hooks + React Query

Our architecture works so well because hooks and React Query are designed to work together perfectly:

### 1. **Hooks Provide the Foundation**

```jsx
// React's built-in hooks give us the basics
const [state, setState] = useState(); // State management
const effect = useEffect(() => {}, []); // Side effects
const context = useContext(MyContext); // Context access
```

### 2. **React Query Builds on Hooks**

```jsx
// React Query is just a sophisticated hook
const query = useQuery({
  queryKey: ["data"],
  queryFn: fetchData,
});

// Under the hood, it uses useState, useEffect, useRef, etc.
// But it handles all the complex logic for us
```

### 3. **Custom Hooks Orchestrate Everything**

```jsx
// Our custom hooks combine multiple React Query hooks
export const useDashboardData = (params) => {
  const workbook = useQuery({...});    // React Query hook
  const customer = useQuery({...});    // React Query hook
  const policy = useQuery({...});      // React Query hook

  // Return a clean interface
  return { workbook, customer, policy };
};
```

### 4. **Components Stay Simple**

```jsx
// Components just use our custom hooks
function Dashboard() {
  const data = useDashboardData(params); // One line gets all data
  return <UI data={data} />; // Focus on rendering
}
```

### Why This Combination Is Powerful

#### **Composability** - Mix and Match

```jsx
// Easy to combine different hooks
function MyComponent() {
  const auth = useAuth();                    // Authentication hook
  const dashboard = useDashboardData({...}); // Data fetching hook
  const theme = useTheme();                  // UI theme hook

  // All work together seamlessly
}
```

#### **Reusability** - Write Once, Use Everywhere

```jsx
// Same hook works in different contexts
function DashboardPage() {
  const data = useDashboardData(params);
  return <FullPageDashboard data={data} />;
}

function DashboardWidget() {
  const data = useDashboardData(params); // Same hook!
  return <SmallWidget data={data} />;
}
```

#### **Testability** - Test Each Piece

```jsx
// Test hooks independently
test("useDashboardData fetches correct data", () => {
  const { result } = renderHook(() => useDashboardData(testParams));
  // Test just the data fetching logic
});

// Test components independently
test("Dashboard renders correctly", () => {
  const mockData = {
    /* mock data */
  };
  render(<Dashboard data={mockData} />);
  // Test just the rendering logic
});
```

## Summary: Why This Pattern is Worth Learning

**Short-term pain, long-term gain:**

- **Week 1**: "This is confusing, why so many files?"
- **Week 2**: "I'm starting to see the pattern"
- **Week 3**: "This is actually pretty nice"
- **Month 2**: "I never want to go back to manual useState/useEffect"

**The investment pays off because:**

1. **Less bugs** - Fewer places for things to go wrong
2. **Faster development** - Reusable patterns speed up new features
3. **Better user experience** - Caching and background updates
4. **Easier maintenance** - Clear separation of concerns
5. **Team consistency** - Everyone follows the same patterns

**Hooks are the secret sauce that makes it all possible:**

- **Without hooks**: Complex class components, hard to reuse logic
- **With hooks**: Simple functions, easy composition, clean separation
- **With custom hooks**: Reusable business logic, consistent patterns
- **With React Query hooks**: Professional-grade data fetching with minimal code

**Remember:** Every senior developer started as a beginner. This pattern might seem complex now, but it will become second nature with practice. The key is to understand the "why" behind each layer, not just memorize the code.

**Start with hooks** - they're the foundation that makes everything else possible!
