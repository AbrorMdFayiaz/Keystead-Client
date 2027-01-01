import { auth, connectDB } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const handlers = toNextJsHandler(auth);

export async function GET(request) {
  await connectDB();
  return handlers.GET(request);
}

export async function POST(request) {
  await connectDB();
  return handlers.POST(request);
}