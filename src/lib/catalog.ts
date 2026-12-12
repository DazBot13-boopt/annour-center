import "server-only";
import { selectRows } from "@/lib/db";
import type { ProductCategory } from "@/lib/domain";

export type ProductRecord = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  unit: string | null;
  category: ProductCategory;
  image: string | null;
  active: number;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  hasUploadedImage?: boolean;
};

type ProductRow = ProductRecord;

const PRODUCT_COLUMNS = `
  id, name, description, price, unit, category, image, active,
  sort_order AS "sortOrder", created_at AS "createdAt", updated_at AS "updatedAt",
  (image_data IS NOT NULL) AS "hasUploadedImage"
`;

const LOCAL_PRODUCT_IMAGES = new Set([
  "img-yaourt.jpg",
  "img-baobab.jpg",
  "img-parfums.jpg",
  "img-jus-frais.jpg",
  "img-jus-rouges.jpg",
]);

export function productImageSrc(image: string | null): string | null {
  return image && LOCAL_PRODUCT_IMAGES.has(image) ? `/img/${image}` : null;
}

// Image d'un produit : priorité au fichier téléversé depuis l'admin,
// sinon une des illustrations locales du catalogue.
export function productDisplaySrc(product: { id: string; image: string | null; hasUploadedImage?: boolean }): string | null {
  if (product.hasUploadedImage) return `/img/produit/${product.id}`;
  return productImageSrc(product.image);
}

export async function listProducts(options: {
  activeOnly?: boolean;
  categories?: ProductCategory[];
  orderableOnly?: boolean;
} = {}): Promise<ProductRecord[]> {
  const conditions: string[] = [];
  const values: (string | number)[] = [];

  if (options.activeOnly) conditions.push("active = TRUE");
  const categories = options.orderableOnly ? ["YAOURT", "JUS"] : options.categories;
  if (categories?.length) {
    conditions.push(`category IN (${categories.map(() => "?").join(",")})`);
    values.push(...categories);
  }
  if (options.orderableOnly) conditions.push("price IS NOT NULL");

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  return selectRows<ProductRow>(
    `SELECT ${PRODUCT_COLUMNS} FROM products ${where} ORDER BY category ASC, sort_order ASC, name ASC`,
    values,
  );
}

export async function getProduct(id: string): Promise<ProductRecord | null> {
  const rows = await selectRows<ProductRow>(
    `SELECT ${PRODUCT_COLUMNS} FROM products WHERE id = ? LIMIT 1`,
    [id],
  );
  return rows[0] ?? null;
}
