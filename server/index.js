import "dotenv/config";
import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

// Browsers may call this API only from the client address. Bodies are JSON
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const nameOk = (v) => Boolean(v?.trim());

// Postgres error codes caused by the request, not by a server fault.
const DB_CONFLICTS = {
  23503: "This is still in use, so it can't be deleted.",
  23505: "That name already exists.",
};

// Runs a route and turns any error into a clean response
const wrap =
  (fn) =>
  (req, res) =>
    fn(req, res).catch((err) => {
      const conflict = DB_CONFLICTS[err.code];
      if (conflict) return res.status(409).json({ error: conflict });
      console.error(err);
      res.status(500).json({ error: "Internal server error" });
    });

// --- seating areas ---

// Get all seating areas
app.get(
  "/seating-areas",
  wrap(async (_req, res) => {
    const { rows } = await pool.query(
      "SELECT id, name FROM seating_areas ORDER BY id",
    );
    res.json(rows);
  }),
);

// Create a seating area
app.post(
  "/seating-areas",
  wrap(async (req, res) => {
    if (!nameOk(req.body?.name)) {
      return res.status(400).json({ error: "Name is required" });
    }
    const { rows } = await pool.query(
      "INSERT INTO seating_areas (name) VALUES ($1) RETURNING id, name",
      [req.body.name.trim()],
    );
    res.status(201).json(rows[0]);
  }),
);

// Update a seating area
app.put(
  "/seating-areas/:id",
  wrap(async (req, res) => {
    if (!nameOk(req.body?.name)) {
      return res.status(400).json({ error: "Name is required" });
    }
    const { rows } = await pool.query(
      "UPDATE seating_areas SET name = $1 WHERE id = $2 RETURNING id, name",
      [req.body.name.trim(), req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Seating area not found" });
    }
    res.json(rows[0]);
  }),
);

// Delete a seating area
app.delete(
  "/seating-areas/:id",
  wrap(async (req, res) => {
    const { rows } = await pool.query(
      "DELETE FROM seating_areas WHERE id = $1 RETURNING id",
      [req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Seating area not found" });
    }
    res.json({ success: true });
  }),
);

// --- tables ---

// Get all tables
app.get(
  "/tables",
  wrap(async (_req, res) => {
    const { rows } = await pool.query(
      `SELECT t.id, t.name, t.seating_area_id, s.name AS seating_area_name
       FROM tables t
       JOIN seating_areas s ON s.id = t.seating_area_id
       ORDER BY t.id`,
    );
    res.json(rows);
  }),
);

// Create a table
app.post(
  "/tables",
  wrap(async (req, res) => {
    const { name, seating_area_id } = req.body ?? {};
    if (!nameOk(name) || !seating_area_id) {
      return res
        .status(400)
        .json({ error: "Name and seating_area_id are required" });
    }
    const area = await pool.query(
      "SELECT id FROM seating_areas WHERE id = $1",
      [seating_area_id],
    );
    if (!area.rows.length) {
      return res.status(400).json({ error: "Invalid seating_area_id" });
    }
    const { rows } = await pool.query(
      `INSERT INTO tables (name, seating_area_id)
       VALUES ($1, $2) RETURNING id, name, seating_area_id`,
      [name.trim(), seating_area_id],
    );
    res.status(201).json(rows[0]);
  }),
);

// Update a table
app.put(
  "/tables/:id",
  wrap(async (req, res) => {
    const { name, seating_area_id } = req.body ?? {};
    if (!nameOk(name) || !seating_area_id) {
      return res
        .status(400)
        .json({ error: "Name and seating_area_id are required" });
    }
    const area = await pool.query(
      "SELECT id FROM seating_areas WHERE id = $1",
      [seating_area_id],
    );
    if (!area.rows.length) {
      return res.status(400).json({ error: "Invalid seating_area_id" });
    }
    const { rows } = await pool.query(
      `UPDATE tables SET name = $1, seating_area_id = $2
       WHERE id = $3 RETURNING id, name, seating_area_id`,
      [name.trim(), seating_area_id, req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Table not found" });
    }
    res.json(rows[0]);
  }),
);

// Delete a table
app.delete(
  "/tables/:id",
  wrap(async (req, res) => {
    const { rows } = await pool.query(
      "DELETE FROM tables WHERE id = $1 RETURNING id",
      [req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Table not found" });
    }
    res.json({ success: true });
  }),
);

// --- categories ---

// Get all categories
app.get(
  "/categories",
  wrap(async (_req, res) => {
    const { rows } = await pool.query(
      "SELECT id, name FROM categories ORDER BY id",
    );
    res.json(rows);
  }),
);

// Create a category
app.post(
  "/categories",
  wrap(async (req, res) => {
    if (!nameOk(req.body?.name)) {
      return res.status(400).json({ error: "Name is required" });
    }
    const { rows } = await pool.query(
      "INSERT INTO categories (name) VALUES ($1) RETURNING id, name",
      [req.body.name.trim()],
    );
    res.status(201).json(rows[0]);
  }),
);

// Update a category
app.put(
  "/categories/:id",
  wrap(async (req, res) => {
    if (!nameOk(req.body?.name)) {
      return res.status(400).json({ error: "Name is required" });
    }
    const { rows } = await pool.query(
      "UPDATE categories SET name = $1 WHERE id = $2 RETURNING id, name",
      [req.body.name.trim(), req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(rows[0]);
  }),
);

// Delete a category
app.delete(
  "/categories/:id",
  wrap(async (req, res) => {
    const { rows } = await pool.query(
      "DELETE FROM categories WHERE id = $1 RETURNING id",
      [req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json({ success: true });
  }),
);

// --- menu items ---

// Get all menu items
app.get(
  "/menu-items",
  wrap(async (_req, res) => {
    const { rows } = await pool.query(
      `SELECT m.id, m.name, m.price, m.category_id, c.name AS category_name
       FROM menu_items m
       JOIN categories c ON c.id = m.category_id
       ORDER BY m.id`,
    );
    res.json(rows);
  }),
);

// Create a menu item
app.post(
  "/menu-items",
  wrap(async (req, res) => {
    const { name, price, category_id } = req.body ?? {};
    const amount = Number(price);
    if (!nameOk(name) || !category_id || Number.isNaN(amount) || amount < 0) {
      return res.status(400).json({
        error: "Name, category_id, and price (>= 0) are required",
      });
    }
    const cat = await pool.query("SELECT id FROM categories WHERE id = $1", [
      category_id,
    ]);
    if (!cat.rows.length) {
      return res.status(400).json({ error: "Invalid category_id" });
    }
    const { rows } = await pool.query(
      `INSERT INTO menu_items (name, price, category_id)
       VALUES ($1, $2, $3) RETURNING id, name, price, category_id`,
      [name.trim(), amount, category_id],
    );
    res.status(201).json(rows[0]);
  }),
);

// Update a menu item
app.put(
  "/menu-items/:id",
  wrap(async (req, res) => {
    const { name, price, category_id } = req.body ?? {};
    const amount = Number(price);
    if (!nameOk(name) || !category_id || Number.isNaN(amount) || amount < 0) {
      return res.status(400).json({
        error: "Name, category_id, and price (>= 0) are required",
      });
    }
    const cat = await pool.query("SELECT id FROM categories WHERE id = $1", [
      category_id,
    ]);
    if (!cat.rows.length) {
      return res.status(400).json({ error: "Invalid category_id" });
    }
    const { rows } = await pool.query(
      `UPDATE menu_items SET name = $1, price = $2, category_id = $3
       WHERE id = $4 RETURNING id, name, price, category_id`,
      [name.trim(), amount, category_id, req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Menu item not found" });
    }
    res.json(rows[0]);
  }),
);

// Delete a menu item
app.delete(
  "/menu-items/:id",
  wrap(async (req, res) => {
    const { rows } = await pool.query(
      "DELETE FROM menu_items WHERE id = $1 RETURNING id",
      [req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Menu item not found" });
    }
    res.json({ success: true });
  }),
);

// --- orders ---

// Get all orders, or only those of one table with ?table_id=
app.get(
  "/orders",
  wrap(async (req, res) => {
    const { table_id } = req.query;
    const params = [];
    let sql = `SELECT o.id, o.table_id, t.name AS table_name, o.status, o.created_at,
              (SELECT COALESCE(SUM(i.unit_price * i.quantity), 0)
               FROM order_items i WHERE i.order_id = o.id) AS total
       FROM orders o
       JOIN tables t ON t.id = o.table_id`;
    if (table_id) {
      params.push(table_id);
      sql += ` WHERE o.table_id = $1`;
    }
    sql += ` ORDER BY o.id DESC`;
    const { rows } = await pool.query(sql, params);
    res.json(rows);
  }),
);

// Get one order with its items
app.get(
  "/orders/:id",
  wrap(async (req, res) => {
    const order = await pool.query(
      "SELECT id, table_id, status, created_at FROM orders WHERE id = $1",
      [req.params.id],
    );
    if (!order.rows.length) {
      return res.status(404).json({ error: "Order not found" });
    }
    const items = await pool.query(
      `SELECT id, order_id, menu_item_id, name, unit_price, quantity
       FROM order_items WHERE order_id = $1 ORDER BY id`,
      [req.params.id],
    );
    res.json({ ...order.rows[0], items: items.rows });
  }),
);

// Place an order. Everything is saved in one transaction, or nothing is
app.post(
  "/orders",
  wrap(async (req, res) => {
    const tableId = req.body?.table_id;
    const items = req.body?.items;
    if (!tableId || !Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ error: "table_id and non-empty items are required" });
    }

    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // The table must exist
      const table = await client.query("SELECT id FROM tables WHERE id = $1", [
        tableId,
      ]);
      if (!table.rows.length) {
        await client.query("ROLLBACK");
        return res.status(404).json({ error: "Table not found" });
      }

      // Create the order
      const orderRes = await client.query(
        `INSERT INTO orders (table_id)
         VALUES ($1) RETURNING id, table_id, status, created_at`,
        [tableId],
      );
      const order = orderRes.rows[0];
      const orderItems = [];

      // Add each item, with its name and price as they are now
      for (const item of items) {
        const qty = Number(item.quantity);
        if (
          !item.menu_item_id ||
          !Number.isInteger(qty) ||
          qty < 1
        ) {
          await client.query("ROLLBACK");
          return res.status(400).json({
            error: "Each item needs menu_item_id and integer quantity > 0",
          });
        }
        const menu = await client.query(
          "SELECT id, name, price FROM menu_items WHERE id = $1",
          [item.menu_item_id],
        );
        if (!menu.rows.length) {
          await client.query("ROLLBACK");
          return res
            .status(404)
            .json({ error: `Menu item ${item.menu_item_id} not found` });
        }
        const m = menu.rows[0];
        const inserted = await client.query(
          `INSERT INTO order_items
             (order_id, menu_item_id, name, unit_price, quantity)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING id, order_id, menu_item_id, name, unit_price, quantity`,
          [order.id, m.id, m.name, m.price, qty],
        );
        orderItems.push(inserted.rows[0]);
      }

      await client.query("COMMIT");
      res.status(201).json({ ...order, items: orderItems });
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }),
);

// Close or reopen an order
app.patch(
  "/orders/:id",
  wrap(async (req, res) => {
    const status = req.body?.status;
    if (status !== "active" && status !== "closed") {
      return res
        .status(400)
        .json({ error: "status must be 'active' or 'closed'" });
    }
    const { rows } = await pool.query(
      `UPDATE orders SET status = $1 WHERE id = $2
       RETURNING id, table_id, status, created_at`,
      [status, req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(rows[0]);
  }),
);

// Get the bill: the order, its items with line totals, and the total
app.get(
  "/orders/:id/bill",
  wrap(async (req, res) => {
    const order = await pool.query(
      `SELECT o.id, o.table_id, t.name AS table_name, o.status, o.created_at
       FROM orders o
       JOIN tables t ON t.id = o.table_id
       WHERE o.id = $1`,
      [req.params.id],
    );
    if (!order.rows.length) {
      return res.status(404).json({ error: "Order not found" });
    }
    const items = await pool.query(
      `SELECT id, name, unit_price, quantity,
              (unit_price * quantity) AS line_total
       FROM order_items WHERE order_id = $1 ORDER BY id`,
      [req.params.id],
    );
    const total = items.rows.reduce(
      (sum, row) => sum + Number(row.line_total),
      0,
    );
    res.json({ order: order.rows[0], items: items.rows, total });
  }),
);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
