USE holiday_colors;

-- As cores vêm primeiro, porque os looks apontam para elas
INSERT INTO colors (id, name, meaning) VALUES
  (1, 'Branco', 'Paz'),
  (2, 'Amarelo', 'Prosperidade'),
  (3, 'Vermelho', 'Paixão'),
  (4, 'Verde', 'Esperança'),
  (5, 'Dourado', 'Riqueza'),
  (6, 'Rosa', 'Amor');

INSERT INTO looks (title, item_type, occasion, color_id) VALUES
  ('Vestido branco de linho', 'clothing', 'new_year', 1),
  ('Brincos de pérola', 'accessory', 'new_year', 1),
  ('Blusa amarela de cetim', 'clothing', 'new_year', 2),
  ('Batom vermelho clássico', 'makeup', 'christmas', 3),
  ('Delineador verde', 'makeup', 'christmas', 4),
  ('Sombra dourada com glitter', 'makeup', 'new_year', 5),
  ('Blush rosa', 'makeup', 'new_year', 6);