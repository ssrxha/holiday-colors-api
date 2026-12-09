import { findAllLooks, findLookById, colorExists, insertLook, updateLook, deleteLook } from '../models/look-model.js';
import { validateLook } from '../validators/look-validator.js';
import { sendJson, readJsonBody } from '../utils/http.js';

// lê e confere o corpo; se tiver erro, já responde 400 e devolve null
async function readValidLook(req, res) {
  let data;
  try {
    data = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON' });
    return null;
  }

  const error = validateLook(data);
  if (error) {
    sendJson(res, 400, { error });
    return null;
  }

  if (!(await colorExists(data.colorId))) {
    sendJson(res, 400, { error: 'Color not found' });
    return null;
  }

  return data;
}

export async function listLooks(req, res, url) {
  const color = url.searchParams.get('color');

  if (color !== null && !/^[1-9]\d*$/.test(color)) {
    return sendJson(res, 400, { error: 'Invalid color filter' });
  }

  const looks = await findAllLooks(color);
  sendJson(res, 200, looks);
}

export async function getLook(req, res, id) {
  const look = await findLookById(id);
  if (!look) return sendJson(res, 404, { error: 'Look not found' });

  sendJson(res, 200, look);
}

export async function createLook(req, res) {
  const data = await readValidLook(req, res);
  if (!data) return;

  const look = await insertLook(data);
  sendJson(res, 201, look);
}

export async function editLook(req, res, id) {
  if (!(await findLookById(id))) return sendJson(res, 404, { error: 'Look not found' });

  const data = await readValidLook(req, res);
  if (!data) return;

  const look = await updateLook(id, data);
  sendJson(res, 200, look);
}

export async function removeLook(req, res, id) {
  const removed = await deleteLook(id);
  if (!removed) return sendJson(res, 404, { error: 'Look not found' });

  res.writeHead(204); // apagado: resposta sem corpo
  res.end();
}