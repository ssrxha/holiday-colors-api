import pool from '../config/db.js';

// SELECT com JOIN usado pelas duas consultas
const selectLooks = `
  SELECT looks.id, looks.title, looks.item_type AS itemType, looks.occasion,
         looks.color_id AS colorId, colors.name AS color, colors.meaning
  FROM looks
  JOIN colors ON colors.id = looks.color_id`;

export async function findAllLooks(colorId) {
  if (colorId) {
    const [rows] = await pool.execute(selectLooks + ' WHERE looks.color_id = ?', [colorId]);
    return rows;
  }

  const [rows] = await pool.execute(selectLooks);
  return rows;
}

export async function findLookById(id) {
  const [rows] = await pool.execute(selectLooks + ' WHERE looks.id = ?', [id]);
  return rows[0]; // undefined se não existir
}

export async function colorExists(id) {
  const [rows] = await pool.execute('SELECT id FROM colors WHERE id = ?', [id]);
  return rows.length > 0;
}

export async function insertLook({ title, itemType, occasion, colorId }) {
  const [result] = await pool.execute(
    'INSERT INTO looks (title, item_type, occasion, color_id) VALUES (?, ?, ?, ?)',
    [title.trim(), itemType, occasion, colorId]
  );
  return findLookById(result.insertId);
}

export async function updateLook(id, { title, itemType, occasion, colorId }) {
  await pool.execute(
    'UPDATE looks SET title = ?, item_type = ?, occasion = ?, color_id = ? WHERE id = ?',
    [title.trim(), itemType, occasion, colorId, id]
  );
  return findLookById(id);
}

export async function deleteLook(id) {
  const [result] = await pool.execute('DELETE FROM looks WHERE id = ?', [id]);
  return result.affectedRows > 0; // false se o id não existia
}