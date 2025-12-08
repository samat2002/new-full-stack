import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export async function POST(req: Request) {
    try {
        const { email, password, name } = await req.json();

        // Check if user exists
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        // Hash password
        const hashed = await bcrypt.hash(password, 10);

        // Save user
        const user = await prisma.user.create({
            data: { email, password: hashed, name },
        });

        return NextResponse.json(
            { message: "Login success" },
            {
                status: 200,
                headers: {
                    "Set-Cookie": `token=abc123; Path=/; HttpOnly; Max-Age=86400`,
                },
            }
        );
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}
