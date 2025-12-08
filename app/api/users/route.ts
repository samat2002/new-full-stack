import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

// GET users
export async function GET() {
    try {
        const users = await prisma.user.findMany({
            orderBy: { id: "desc" }, // newest first
        });
        return NextResponse.json(users);
    } catch (err: any) {
        console.error("GET /api/users error:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

// POST new user
export async function POST(req: Request) {
    const body = await req.json();
    const newUser = await prisma.user.create({
        data: {
            name: body.name,
            email: body.email,
            password: await bcrypt.hash(body.password, 10),
        },
    });
    return NextResponse.json(newUser);
}

//UPDATE user by id
export async function PUT(req: Request) {
    const body = await req.json();
    const updatedUser = await prisma.user.update({
        where: { id: body.id },
        data: {
            name: body.name,
            email: body.email,
            password: await bcrypt.hash(body.password, 10),
        },
    });
    return NextResponse.json(updatedUser);
}

// DELETE user by id
export async function DELETE(req: Request) {
    const body = await req.json();
    const deletedUser = await prisma.user.delete({
        where: { id: body.id },
    });
    return NextResponse.json(deletedUser);
}