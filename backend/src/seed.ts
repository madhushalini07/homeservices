import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  const services = [
    { name: 'Plumbing', description: 'Fix leaks, install fixtures, and more.', priceFrom: 499 },
    { name: 'Electrical', description: 'Repairs and installations by certified pros.', priceFrom: 599 },
    { name: 'Cleaning', description: 'Standard and deep home cleaning.', priceFrom: 399 },
    { name: 'Painting', description: 'Interior and exterior painting services.', priceFrom: 1499 },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { name: s.name },
      update: { description: s.description, priceFrom: s.priceFrom },
      create: { name: s.name, description: s.description, priceFrom: s.priceFrom },
    });
  }

  console.log('Seeded default services');
}

main().finally(async () => {
  await prisma.$disconnect();
});
