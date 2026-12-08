import { findAllLooks, findLookById } from '../models/look-model.js';
import { sendJson } from '../utils/http.js';

export async function listLooks(req, res, url) {
  const color = url.searchParams.get('color');

  // se veio o filtro, precisa ser um número inteiro positivo
  if (color !== null && !/^[1-9]\d*$/.test(color)) {
    return sendJson(res, 400, { error: 'Invalid color filter' });
  }

  const looks = await findAllLooks(color);
  sendJson(res, 200, looks);
}

export async function getLook(req, res, id) {
  const look = await findLookById(id);

  if (!look) {
    return sendJson(res, 404, { error: 'Look not found' });
  }

  sendJson(res, 200, look);
}