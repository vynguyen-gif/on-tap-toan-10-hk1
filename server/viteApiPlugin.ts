import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import {
  handleAttemptsGet,
  handleAttemptsPatch,
  handleAttemptsPost,
  handleAuthGet,
  handleAuthPost,
  handleDraftsDelete,
  handleDraftsGet,
  handleDraftsPut,
  handleTeacherDelete,
  handleTeacherGet,
  handleTeacherPatch,
  handleTeacherPost,
} from './handlers.js';

async function nodeToWebRequest(req: IncomingMessage): Promise<Request> {
  const host = req.headers.host || '127.0.0.1';
  const url = `http://${host}${req.url || '/'}`;
  const method = req.method || 'GET';
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (v === undefined) continue;
    if (Array.isArray(v)) {
      for (const item of v) headers.append(k, item);
    } else {
      headers.set(k, v);
    }
  }
  if (method === 'GET' || method === 'HEAD') {
    return new Request(url, { method, headers });
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const body = Buffer.concat(chunks);
  return new Request(url, { method, headers, body });
}

async function sendWebResponse(webRes: Response, res: ServerResponse): Promise<void> {
  res.statusCode = webRes.status;
  webRes.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });
  const buf = Buffer.from(await webRes.arrayBuffer());
  res.end(buf);
}

async function dispatchApi(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const rawUrl = req.url || '/';
  const pathname = rawUrl.split('?')[0];
  if (!pathname.startsWith('/api/')) {
    return next();
  }
  try {
    const webReq = await nodeToWebRequest(req);
    const method = webReq.method.toUpperCase();
    let webRes: Response | null = null;

    if (pathname === '/api/auth') {
      if (method === 'GET') webRes = await handleAuthGet(webReq);
      else if (method === 'POST') webRes = await handleAuthPost(webReq);
    } else if (pathname === '/api/attempts') {
      if (method === 'GET') webRes = await handleAttemptsGet(webReq);
      else if (method === 'POST') webRes = await handleAttemptsPost(webReq);
      else if (method === 'PATCH') webRes = await handleAttemptsPatch(webReq);
    } else if (pathname === '/api/drafts') {
      if (method === 'GET') webRes = await handleDraftsGet(webReq);
      else if (method === 'PUT') webRes = await handleDraftsPut(webReq);
      else if (method === 'DELETE') webRes = await handleDraftsDelete(webReq);
    } else if (pathname === '/api/teacher') {
      if (method === 'GET') webRes = await handleTeacherGet(webReq);
      else if (method === 'POST') webRes = await handleTeacherPost(webReq);
      else if (method === 'PATCH') webRes = await handleTeacherPatch(webReq);
      else if (method === 'DELETE') webRes = await handleTeacherDelete(webReq);
    }

    if (!webRes) {
      webRes = new Response(JSON.stringify({ error: 'Method or route not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    await sendWebResponse(webRes, res);
  } catch (err) {
    console.error('Vite API middleware error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Internal Server Error' }));
  }
}

export function localApiPlugin(): Plugin {
  return {
    name: 'local-api-plugin',
    configureServer(server) {
      server.middlewares.use(dispatchApi);
    },
    configurePreviewServer(server) {
      server.middlewares.use(dispatchApi);
    },
  };
}
