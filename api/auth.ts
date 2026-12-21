import { handleAuthGet, handleAuthPost } from '../server/handlers.js';

export async function GET(request: Request): Promise<Response> {
  return handleAuthGet(request);
}

export async function POST(request: Request): Promise<Response> {
  return handleAuthPost(request);
}
