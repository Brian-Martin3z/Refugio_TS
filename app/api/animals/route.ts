import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const species = searchParams.get("species");
  const gender = searchParams.get("gender");
  const status = searchParams.get("status");
  const limitParam = searchParams.get("limit");

  const where = {
    ...(species ? { species } : {}),
    ...(gender ? { gender } : {}),
    ...(status ? { status } : {}),
  };

  const query: Prisma.AnimalFindManyArgs = {
    where,
    orderBy: { createdAt: "desc" },
  };

  if (limitParam) {
    const limit = Number(limitParam);
    if (!Number.isNaN(limit) && limit > 0) {
      query.take = limit;
    }
  }

  const animals = await prisma.animal.findMany(query);

  return NextResponse.json(animals);
}
