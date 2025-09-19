// src/mocks/server.ts

import { setupServer } from "msw/node";
import { postHandlers } from "./handlers/post.handler";
import { authHandlers } from "./handlers/auth.handlers";
import { userHandlers } from "./handlers/user.handler";

export const server = setupServer(
  ...postHandlers,
  ...authHandlers,
  ...userHandlers
);
