import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import pg from "pg";
import { hash } from "@node-rs/argon2";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dsn = process.env.DATABASE_URL;
if (!dsn) {
  console.error("[annour-db] DATABASE_URL manquant; préparation interrompue.");
  process.exit(1);
}

const pool = new pg.Pool({
  connectionString: dsn,
  ssl: dsn.includes("sslmode=disable") ? undefined : { rejectUnauthorized: false },
});

const statements = [
  `CREATE TABLE IF NOT EXISTS admin_users (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(120) NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    description VARCHAR(300) NULL,
    price INT NULL,
    unit VARCHAR(30) NULL,
    category VARCHAR(16) NOT NULL,
    image VARCHAR(120) NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS products_active_category_order ON products (active, category, sort_order, name)`,
  `CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    customer_name VARCHAR(120) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    note VARCHAR(500) NULL,
    total INT NOT NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'NOUVELLE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS orders_created_at ON orders (created_at)`,
  `CREATE INDEX IF NOT EXISTS orders_status_created_at ON orders (status, created_at)`,
  `CREATE TABLE IF NOT EXISTS order_items (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    order_id VARCHAR(36) NOT NULL,
    name VARCHAR(120) NOT NULL,
    price INT NOT NULL,
    quantity INT NOT NULL,
    CONSTRAINT order_items_order_fk FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
  )`,
  `CREATE INDEX IF NOT EXISTS order_items_order_id ON order_items (order_id)`,
  `CREATE TABLE IF NOT EXISTS tickets (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    category VARCHAR(60) NULL,
    description VARCHAR(2000) NOT NULL,
    screenshot TEXT NULL,
    screenshot_mime VARCHAR(40) NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'OUVERT',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS tickets_status_created_at ON tickets (status, created_at)`,
  `CREATE INDEX IF NOT EXISTS tickets_created_at ON tickets (created_at)`,
  `CREATE TABLE IF NOT EXISTS admin_login_attempts (
    key_hash CHAR(64) NOT NULL PRIMARY KEY,
    attempts INT NOT NULL DEFAULT 0,
    window_started_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
];

async function applySchema() {
  await pool.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version VARCHAR(64) NOT NULL PRIMARY KEY,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);

  const version = "2026-12-11-001-annour-initial";
  const applied = await pool.query("SELECT version FROM schema_migrations WHERE version = $1", [version]);
  if (applied.rows.length === 0) {
    for (const statement of statements) await pool.query(statement);
    await pool.query("INSERT INTO schema_migrations (version) VALUES ($1)", [version]);
  }

  const v2 = "2026-12-12-002-images-settings";
  const applied2 = await pool.query("SELECT version FROM schema_migrations WHERE version = $1", [v2]);
  if (applied2.rows.length === 0) {
    await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS image_data TEXT NULL");
    await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS image_mime VARCHAR(40) NULL");
    await pool.query(`CREATE TABLE IF NOT EXISTS settings (
      key VARCHAR(60) NOT NULL PRIMARY KEY,
      value TEXT NULL,
      mime VARCHAR(40) NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`);
    await pool.query("INSERT INTO schema_migrations (version) VALUES ($1)", [v2]);
  }
}

async function seedCatalog() {
  const counts = await pool.query("SELECT COUNT(*) AS count FROM products");
  if (Number(counts.rows[0].count) !== 0) return;

  const products = JSON.parse(await readFile(path.join(root, "data/products.json"), "utf8"));
  for (const product of products) {
    await pool.query(
      `INSERT INTO products (id, name, description, price, unit, category, image, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [randomUUID(), product.name, product.description ?? null, product.price, product.unit ?? null, product.category, product.image, product.sortOrder],
    );
  }
  console.log(`[annour-db] Catalogue initial importé (${products.length} références).`);
}

async function bootstrapAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 12) {
    throw new Error("Configuration bootstrap admin invalide.");
  }
  const admins = await pool.query("SELECT COUNT(*) AS count FROM admin_users");
  if (Number(admins.rows[0].count) !== 0) return;

  await pool.query(
    "INSERT INTO admin_users (id, email, password_hash, name) VALUES ($1, $2, $3, $4)",
    [randomUUID(), email, await hash(password), "Administrateur"],
  );
  console.log("[annour-db] Compte administrateur initialisé.");
}

try {
  await applySchema();
  await seedCatalog();
  await bootstrapAdmin();
  console.log("[annour-db] Schéma prêt.");
} catch (error) {
  const code = typeof error === "object" && error && "code" in error ? String(error.code) : "UNKNOWN";
  console.error(`[annour-db] Échec de préparation (${code}).`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
