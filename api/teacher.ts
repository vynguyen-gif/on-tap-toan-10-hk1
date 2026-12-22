import {
  handleTeacherDelete,
  handleTeacherGet,
  handleTeacherPatch,
  handleTeacherPost,
} from '../server/handlers.js';

export async function GET(request: Request): Promise<Response> {
  return handleTeacherGet(request);
}

export async function POST(request: Request): Promise<Response> {
  return handleTeacherPost(request);
}

export async function PATCH(request: Request): Promise<Response> {
  return handleTeacherPatch(request);
}

export async function DELETE(request: Request): Promise<Response> {
  return handleTeacherDelete(request);
}
