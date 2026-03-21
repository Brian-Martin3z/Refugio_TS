import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const stats = await prisma.shelterStats.findFirst();
  if (!stats) return NextResponse.json({ error: "No stats found" }, { status: 404 });
  return NextResponse.json(stats);
}
