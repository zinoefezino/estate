import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SAMPLE_PROPERTIES } from "../lib/sample-listings";
const prisma = new PrismaClient();
async function main() {
  const isProd = process.env.NODE_ENV === "production";
  const email = process.env.AGENT_EMAIL ?? (isProd ? undefined : "agent@havenrealty.com");
  const password = process.env.AGENT_PASSWORD ?? (isProd ? undefined : "haven123");
  if (!email || !password) throw new Error("AGENT_EMAIL and AGENT_PASSWORD must be set in production (or for seeding).");
  const passwordHash = await bcrypt.hash(password, 10);
  const agent = await prisma.agent.upsert({ where: { email }, update: { name: "Haven Realty" }, create: { email, passwordHash, name: "Haven Realty" } });
  // Remove the old foreign sample listings so the concept shows Nigerian homes.
  await prisma.property.deleteMany({ where: { title: { in: ["Willow Creek Residence", "The Cedar House", "Birchwood Cottage"] } } });
  for (const sample of SAMPLE_PROPERTIES) {
    const existing = await prisma.property.findFirst({ where: { title: sample.title } });
    if (existing) continue;
    const { id, images, agent: _agent, createdAt, ...data } = sample;
    await prisma.property.create({ data: { ...data, agentId: agent.id, images: { create: images.map((img, i) => ({ url: img.url, isPrimary: i === 0, sortOrder: i })) } } });
  }
  console.log("Seeded Haven Realty Nigerian concept listings.");
}
main().catch(e => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
