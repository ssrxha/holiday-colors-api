USE holiday_colors;

INSERT INTO colors (id, name, meaning) VALUES
  (1, 'White', 'Peace'),
  (2, 'Yellow', 'Prosperity'),
  (3, 'Red', 'Passion'),
  (4, 'Green', 'Hope'),
  (5, 'Gold', 'Wealth'),
  (6, 'Pink', 'Love');

INSERT INTO looks (title, item_type, occasion, color_id) VALUES
  ('White linen dress', 'clothing', 'new_year', 1),
  ('Pearl earrings', 'accessory', 'new_year', 1),
  ('Yellow satin top', 'clothing', 'new_year', 2),
  ('Classic red lipstick', 'makeup', 'christmas', 3),
  ('Green eyeliner', 'makeup', 'christmas', 4),
  ('Gold glitter eyeshadow', 'makeup', 'new_year', 5),
  ('Pink blush', 'makeup', 'new_year', 6);