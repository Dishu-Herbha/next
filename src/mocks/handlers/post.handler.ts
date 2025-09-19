// src/mocks/handlers/post.handler.ts
import { http, HttpResponse } from "msw";

export const postHandlers = [
  http.get("http://localhost:3000/posts", () => {
    return HttpResponse.json({ message: "success" });
  }),

  http.get("http://localhost:3000/fail", () => {
    return HttpResponse.json({ message: "fail" }, { status: 500 });
  }),

  http.get("http://localhost:3000/auth-check", ({ request }) => {
    const auth = request.headers.get("Authorization");
    if (auth === "Bearer test-token") {
      return HttpResponse.json({ authorized: true });
    }
    return HttpResponse.json({ authorized: false }, { status: 403 });
  }),
];
