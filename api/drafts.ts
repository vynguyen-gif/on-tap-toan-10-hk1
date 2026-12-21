import { handleDraftsDelete, handleDraftsGet, handleDraftsPut } from '../server/handlers.js';

export async function GET(request: Request): Promise<Response> {
  return handleDraftsGet(request);
}

export async function PUT(request: Request): Promise<Response> {
  return handleDraftsPut(request);
}

export async function DELETE(request: Request): Promise<Response> {
  return handleDraftsDelete(request);
}
