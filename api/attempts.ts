import { handleAttemptsGet, handleAttemptsPatch, handleAttemptsPost } from '../server/handlers.js';

export async function GET(request: Request): Promise<Response> {
  return handleAttemptsGet(request);
}

export async function POST(request: Request): Promise<Response> {
  return handleAttemptsPost(request);
}

export async function PATCH(request: Request): Promise<Response> {
  return handleAttemptsPatch(request);
}
