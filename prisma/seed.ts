import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

// ==========================================
// DATABASE
// ==========================================

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

// ==========================================
// PRODUCTS
// ==========================================

async function seedProducts() {
  // 1. Fetch existing categories
  const coffeeBeans = await prisma.category.findUnique({
    where: { slug: 'kaffebonor' },
  });

  const groundCoffee = await prisma.category.findUnique({
    where: { slug: 'malet-kaffe' },
  });

  const coffee = await prisma.category.findUnique({
    where: { slug: 'coffe' },
  });

  if (!coffeeBeans || !groundCoffee || !coffee) {
    throw new Error('Required product categories were not found.');
  }

  console.log('Product categories found successfully.');

  // 2. Define products
  const products = [
    {
      name: 'Ethiopia Yirgacheffe',
      slug: 'ethiopia-yirgacheffe',
      description: 'A premium single-origin coffee from Ethiopia with floral aromas, citrus notes and a smooth finish.',
      sku: 'BRW-COF-001',
      price: 149.0,
      stock: 35,
      brand: 'Brewly Origins',
      weightGrams: 250,
      isActive: true,
      isFeatured: true,
      categoryId: coffeeBeans.id,
    },
    {
      name: 'Colombia Supremo',
      slug: 'colombia-supremo',
      description: 'A balanced Colombian coffee with notes of chocolate, caramel and a gentle sweetness.',
      sku: 'BRW-COF-002',
      price: 139.0,
      stock: 42,
      brand: 'Brewly Origins',
      weightGrams: 250,
      isActive: true,
      isFeatured: true,
      categoryId: coffeeBeans.id,
    },
    {
      name: 'Brazil Santos Ground Coffee',
      slug: 'brazil-santos-ground-coffee',
      description: 'Smooth and full-bodied ground coffee with nutty flavours and hints of dark chocolate.',
      sku: 'BRW-GRD-001',
      price: 119.0,
      stock: 28,
      brand: 'Brewly Classics',
      weightGrams: 250,
      isActive: true,
      isFeatured: false,
      categoryId: groundCoffee.id,
    },
    {
      name: 'Brewly House Blend',
      slug: 'brewly-house-blend',
      description: 'Our signature everyday coffee with a rich aroma and a balanced, smooth taste.',
      sku: 'BRW-COF-003',
      price: 129.0,
      stock: 50,
      brand: 'Brewly',
      weightGrams: 500,
      isActive: true,
      isFeatured: true,
      categoryId: coffee.id,
    },
  ];

  // 3. Upsert products
  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: product,
      create: product,
    });
  }

  console.log(`${products.length} products seeded successfully.`);
}

// ==========================================
// MAIN
// ==========================================

async function main() {
  console.log('Starting Brewly database seed...');

  await seedProducts();
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
