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