import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "me@applywise.local" },
    update: {},
    create: {
      email: "me@applywise.local",
      password: "local-dev-only",
    },
  });
  console.log("Seed user id:", user.id);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
