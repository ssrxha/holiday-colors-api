import { listLooks, getLook } from '../controllers/look-controller.js';
import { sendJson } from '../utils/http.js';

export async function router(req, res) {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/looks') {
    if (req.method === 'GET') return listLooks(req, res, url);
    return sendJson(res, 405, { error: 'Method not allowed' }, { Allow: 'GET' });
  }

  // reconhece /looks/ seguido de um número
  const match = url.pathname.match(/^\/looks\/(\d+)$/);

  if (match) {
    if (req.method === 'GET') return getLook(req, res, match[1]);
    return sendJson(res, 405, { error: 'Method not allowed' }, { Allow: 'GET' });
  }

  sendJson(res, 404, { error: 'Route not found' });
}