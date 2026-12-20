import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config({ override: true });

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 600000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  const email = process.env.MAIN_ADMIN_EMAIL;
  const password = process.env.MAIN_ADMIN_PASSWORD;
  if (!email || !password) throw new Error("MAIN_ADMIN_EMAIL and MAIN_ADMIN_PASSWORD are required");
  const hashedPassword = hashPassword(password);

  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    await prisma.user.update({
      where: { email },
      data: {
        password: hashedPassword,
        role: "superadmin",
      },
    });
    console.log("Admin user updated successfully.");
  } else {
    await prisma.user.create({
      data: {
        email,
        name: "Sairam Plastics Admin",
        password: hashedPassword,
        role: "superadmin",
      },
    });
    console.log("Admin user created successfully.");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
