import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { adoptionSchema } from "@/lib/validations";
import { ZodError } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = adoptionSchema.parse(body);

    const adoption = await prisma.adoption.create({
      data: {
        animalId: data.animalId,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        message: data.message || null,
      },
    });

    return NextResponse.json({ id: adoption.id, status: adoption.status }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ error: "Ocurrió un error" }, { status: 500 });
  }
}
