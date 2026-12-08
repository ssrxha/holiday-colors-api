import { findAllLooks, findLookById, colorExists, insertLook } from '../models/look-model.js';
import { validateLook } from '../validators/look-validator.js';
import { sendJson, readJsonBody } from '../utils/http.js';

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

export async function createLook(req, res) {
  let data;
  try {
    data = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON' });
  }

  const error = validateLook(data);
  if (error) return sendJson(res, 400, { error });

  if (!(await colorExists(data.colorId))) {
    return sendJson(res, 400, { error: 'Color not found' });
  }

  const look = await insertLook(data);
  sendJson(res, 201, look); // 201 = criado
}