import { http, HttpResponse } from "msw";

export const userHandlers = [
  http.get("http://localhost:3000/users/:id", ({ params }) => {
    if (params.id === "123") {
      return HttpResponse.json({
        id: "123",
        name: "Mock User",
        email: "mock@example.com",
      });
    }
    return HttpResponse.json({
      id: params.id,
      name: "Unknown",
      email: "unknown@example.com",
    });
  }),
];
