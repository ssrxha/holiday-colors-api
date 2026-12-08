import pool from '../config/db.js';

export async function findAllLooks(colorId) {
  let sql = `
    SELECT looks.id, looks.title, looks.item_type AS itemType, looks.occasion,
           looks.color_id AS colorId, colors.name AS color, colors.meaning
    FROM looks
    JOIN colors ON colors.id = looks.color_id`;
  const params = [];

  if (colorId) {
    sql += ' WHERE looks.color_id = ?'; // o ? protege contra SQL injection
    params.push(colorId);
  }

  const [rows] = await pool.execute(sql, params);
  return rows;
}