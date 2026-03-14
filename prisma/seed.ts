import { PrismaClient } from "../generated/prisma/client";
import { hashSync } from "bcrypt";
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function up() {
  await prisma.user.createMany({
    data: [
      {
        email: "torvaldsDev@gmail.com",
        name: "Linus Torvalds",
        password: hashSync("87654321", 10),
        role: "ADMIN",
      },
      {
        email: "artificialSam@mail.com",
        name: "Sam Altman",
        password: hashSync("12345678", 10),
        role: "USER",
      },
    ],
  });
}

async function down() {
  const tables = [
    "Reservation",
    "Session",
    "Car",
    "ParkingSpace",
    "Parking",
    "User",
  ];

  for (const t of tables) {
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE "${t}" RESTART IDENTITY CASCADE`);
  }
}

async function main() {
  try {
    await down();
    await up();
  } catch (e) {
    console.error(e);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
