import { handleChat } from "../../src/chat.js";
export const onRequestPost = ({ request, env }) => {
  const o = request.headers.get("Origin");
  if (o && o !== new URL(request.url).origin) return new Response("Forbidden", { status: 403 });
  return handleChat(request, env);
};
