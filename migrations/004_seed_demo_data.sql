-- Demo seed: 5 categories, 3 seating areas, 15 tables, 40 menu items, 10 orders
-- Run after 002_cafe_schema.sql. Safe to re-run only on empty tables.

INSERT INTO seating_areas (name) VALUES
  ('Indoor'),
  ('Outdoor'),
  ('Smoking');

INSERT INTO categories (name) VALUES
  ('Coffee'),
  ('Tea'),
  ('Bakery'),
  ('Sandwiches'),
  ('Beverages');

INSERT INTO tables (name, seating_area_id) VALUES
  ('T1', 1), ('T2', 1), ('T3', 1), ('T4', 1), ('T5', 1),
  ('T6', 2), ('T7', 2), ('T8', 2), ('T9', 2), ('T10', 2),
  ('T11', 3), ('T12', 3), ('T13', 3), ('T14', 3), ('T15', 3);

INSERT INTO menu_items (name, price, category_id) VALUES
  ('Espresso', 120, 1), ('Americano', 140, 1), ('Cappuccino', 160, 1),
  ('Latte', 170, 1), ('Mocha', 190, 1), ('Flat White', 180, 1),
  ('Macchiato', 150, 1), ('Cold Brew', 175, 1),
  ('Masala Chai', 100, 2), ('Green Tea', 110, 2), ('Earl Grey', 120, 2),
  ('Lemon Tea', 115, 2), ('Ginger Tea', 105, 2), ('Iced Tea', 130, 2),
  ('Croissant', 90, 3), ('Chocolate Muffin', 110, 3), ('Banana Bread', 100, 3),
  ('Cookie', 60, 3), ('Brownie', 95, 3), ('Donut', 70, 3),
  ('Cinnamon Roll', 120, 3), ('Scone', 85, 3),
  ('Veg Sandwich', 150, 4), ('Chicken Sandwich', 180, 4),
  ('Club Sandwich', 200, 4), ('Grilled Cheese', 140, 4),
  ('Paneer Wrap', 170, 4), ('Egg Sandwich', 160, 4),
  ('Tuna Sandwich', 190, 4), ('Veg Wrap', 155, 4),
  ('Fresh Lime', 80, 5), ('Orange Juice', 120, 5), ('Mango Smoothie', 160, 5),
  ('Chocolate Shake', 170, 5), ('Virgin Mojito', 140, 5),
  ('Lemonade', 90, 5), ('Watermelon Juice', 130, 5), ('Iced Coffee', 150, 5),
  ('Hot Chocolate', 145, 5), ('Sparkling Water', 70, 5);

INSERT INTO orders (table_id, status) VALUES
  (1, 'open'), (2, 'closed'), (3, 'open'), (4, 'closed'), (5, 'open'),
  (6, 'closed'), (7, 'open'), (8, 'closed'), (9, 'open'), (10, 'closed');

INSERT INTO order_items (order_id, menu_item_id, name, unit_price, quantity) VALUES
  (1, 1, 'Espresso', 120, 2),
  (1, 15, 'Croissant', 90, 1),
  (2, 4, 'Latte', 170, 1),
  (2, 23, 'Veg Sandwich', 150, 1),
  (3, 8, 'Cold Brew', 175, 2),
  (4, 9, 'Masala Chai', 100, 3),
  (5, 16, 'Chocolate Muffin', 110, 2),
  (6, 24, 'Chicken Sandwich', 180, 1),
  (7, 31, 'Fresh Lime', 80, 2),
  (8, 5, 'Mocha', 190, 1),
  (9, 33, 'Mango Smoothie', 160, 1),
  (10, 19, 'Brownie', 95, 2);
