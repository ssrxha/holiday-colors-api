import { listLooks, getLook, createLook, editLook, removeLook } from '../controllers/look-controller.js';
import { sendJson } from '../utils/http.js';

export async function router(req, res) {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/looks') {
    if (req.method === 'GET') return listLooks(req, res, url);
    if (req.method === 'POST') return createLook(req, res);
    return sendJson(res, 405, { error: 'Method not allowed' }, { Allow: 'GET, POST' });
  }

  // reconhece /looks/ seguido de um número
  const match = url.pathname.match(/^\/looks\/(\d+)$/);

  if (match) {
    if (req.method === 'GET') return getLook(req, res, match[1]);
    if (req.method === 'PUT') return editLook(req, res, match[1]);
    if (req.method === 'DELETE') return removeLook(req, res, match[1]);
    return sendJson(res, 405, { error: 'Method not allowed' }, { Allow: 'GET, PUT, DELETE' });
  }

  sendJson(res, 404, { error: 'Route not found' });
}