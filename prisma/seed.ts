import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "@node-rs/argon2";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const PRODUCTS = [
  // Yaourts
  { name: "Yaourt nature — petit pot", price: 300, unit: "pot", category: "YAOURT" as const, image: "img-yaourt.jpg", sortOrder: 1, description: "Crémeux et doux, préparé chaque jour avec du lait frais." },
  { name: "Yaourt nature — grand pot", price: 800, unit: "pot", category: "YAOURT" as const, image: "img-yaourt.jpg", sortOrder: 2, description: "Le format familial du yaourt maison." },
  { name: "Yaourt baobab", price: 500, unit: "pot", category: "YAOURT" as const, image: "img-baobab.jpg", sortOrder: 3, description: "Le goût unique du fruit de baobab, riche en vitamines." },
  { name: "Yaourt à la vanille", price: 2300, category: "YAOURT" as const, image: "img-parfums.jpg", sortOrder: 4, description: "Douceur vanillée, grand format." },
  { name: "Yaourt au chocolat", price: 2300, category: "YAOURT" as const, image: "img-parfums.jpg", sortOrder: 5, description: "Pour les amateurs de chocolat, grand format." },
  { name: "Yaourt fraise", price: 2500, category: "YAOURT" as const, image: "img-parfums.jpg", sortOrder: 6, description: "Fraise fraîche, grand format." },
  // Jus
  { name: "Jus de bissap", price: 150, unit: "petit format", category: "JUS" as const, image: "img-jus-rouges.jpg", sortOrder: 1, description: "L'hibiscus glacé, rafraîchissant et naturel." },
  { name: "Jus d'ananas — petit format", price: 150, category: "JUS" as const, image: "img-jus-frais.jpg", sortOrder: 2, description: "Ananas frais pressé du jour." },
  { name: "Jus de tamarin", price: 200, unit: "petit format", category: "JUS" as const, image: "img-jus-rouges.jpg", sortOrder: 3, description: "Acidulé et désaltérant." },
  { name: "Jus d'ananas — grand format", price: 350, category: "JUS" as const, image: "img-jus-frais.jpg", sortOrder: 4, description: "Le grand format pour les vrais amateurs." },
  { name: "Jus de menthe", price: 350, unit: "grand format", category: "JUS" as const, image: "img-jus-frais.jpg", sortOrder: 5, description: "Fraîcheur intense, 100% naturelle." },
  { name: "Jus d'orange", price: 350, unit: "grand format", category: "JUS" as const, image: "img-jus-frais.jpg", sortOrder: 6, description: "Oranges pressées chaque matin." },
];

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@annour-center.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "Annour2026!";
  const passwordHash = await hash(password);
  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: { email, passwordHash, name: "Administrateur" },
  });
  console.log(`Admin prêt : ${email}`);

  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({ data: PRODUCTS });
    console.log(`${PRODUCTS.length} produits créés.`);
  } else {
    console.log(`${count} produits déjà présents, seed ignoré.`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
