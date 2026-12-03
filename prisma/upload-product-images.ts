import 'dotenv/config';

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import { put } from '@vercel/blob';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

// ==========================================
// DATABASE
// ==========================================

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

// ==========================================
// PRODUCT IMAGES
// ==========================================

const productImages = [
  {
    sku: 'BRW-COF-001',
    filename: 'ethiopia-yirgacheffe.jpg',
  },
  {
    sku: 'BRW-COF-002',
    filename: 'colombia-supremo.jpg',
  },
  {
    sku: 'BRW-GRD-001',
    filename: 'brazil-santos-ground-coffee.jpg',
  },
  {
    sku: 'BRW-COF-003',
    filename: 'brewly-house-blend.jpg',
  },
];

// ==========================================
// UPLOAD AND UPDATE
// ==========================================

async function uploadProductImages() {
  for (const product of productImages) {
    const filePath = fileURLToPath(new URL(`../public/images/products/${product.filename}`, import.meta.url));

    const file = await readFile(filePath);

    const blob = await put(`products/${product.filename}`, file, {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'image/jpeg',
    });

    await prisma.product.update({
      where: {
        sku: product.sku,
      },
      data: {
        imageUrl: blob.url,
      },
    });

    console.log(`Uploaded ${product.filename}`);
    console.log(`Updated product ${product.sku}`);
    console.log(`Blob URL: ${blob.url}`);
  }
}

// ==========================================
// MAIN
// ==========================================

async function main() {
  console.log('Starting product image upload...');

  await uploadProductImages();

  console.log('All product images uploaded successfully.');
}

main()
  .catch((error) => {
    console.error('Product image upload failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
