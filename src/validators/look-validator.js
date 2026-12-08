const itemTypes = ['clothing', 'makeup', 'accessory'];
const occasions = ['christmas', 'new_year'];

// devolve a mensagem de erro, ou null se estiver tudo certo
export function validateLook(data) {
  if (!data || typeof data !== 'object') return 'Invalid body';

  const { title, itemType, occasion, colorId } = data;

  if (typeof title !== 'string' || title.trim() === '' || title.length > 100) return 'Invalid title';
  if (!itemTypes.includes(itemType)) return 'Invalid itemType';
  if (!occasions.includes(occasion)) return 'Invalid occasion';
  if (!Number.isInteger(colorId) || colorId < 1) return 'Invalid colorId';

  return null;
}