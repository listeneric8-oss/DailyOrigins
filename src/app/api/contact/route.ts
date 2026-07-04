import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (
    !name || typeof name !== "string" ||
    !email || typeof email !== "string" || !email.includes("@") ||
    !message || typeof message !== "string"
  ) {
    return NextResponse.json({ error: "Please fill in all fields." }, { status: 400 });
  }

  await prisma.contactMessage.create({ data: { name, email, message } });

  return NextResponse.json({ success: true });
}
