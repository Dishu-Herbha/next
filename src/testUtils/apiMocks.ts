// testUtils/apiMocks.ts
import { http, HttpResponse } from "msw";

export const mockJsonResponse = (url: string, data: unknown, status = 200) =>
  http.get(url, () => HttpResponse.json(data, { status }));

export const mockErrorResponse = (url: string, status = 500, body?: unknown) =>
  http.get(
    url,
    () =>
      new Response(body ? JSON.stringify(body) : "Server error", {
        status,
        headers: { "Content-Type": "application/json" },
      })
  );

export const mockNonJsonError = (url: string) =>
  http.get(url, () => new Response("Not JSON", { status: 500 }));
