import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const MAX_LEN = 500;

export async function GET() {
  const rows = await prisma.todo.findMany({
    orderBy: [{ completed: "asc" }, { createdAt: "desc" }],
    take: 100,
  });
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !("title" in body)) {
    return NextResponse.json({ error: "Missing title" }, { status: 400 });
  }

  const title = (body as { title: unknown }).title;
  if (typeof title !== "string" || !title.trim()) {
    return NextResponse.json({ error: "Title must be a non-empty string" }, { status: 400 });
  }

  const trimmed = title.trim();
  if (trimmed.length > MAX_LEN) {
    return NextResponse.json({ error: `Title max ${MAX_LEN} characters` }, { status: 400 });
  }

  const created = await prisma.todo.create({
    data: { title: trimmed },
  });

  return NextResponse.json(created, { status: 201 });
}
