import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { donationSchema } from "@/lib/validations";
import { ZodError } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = donationSchema.parse(body);

    const donation = await prisma.donation.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        amount: data.amount,
        message: data.message || null,
        anonymous: data.anonymous ?? false,
      },
    });

    return NextResponse.json({ id: donation.id, message: "Gracias por tu donación" }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ error: "Ocurrió un error" }, { status: 500 });
  }
}
