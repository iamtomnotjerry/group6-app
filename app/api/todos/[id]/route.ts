import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Ctx = { params: { id: string } };

export async function PATCH(request: Request, context: Ctx) {
  const idParam = context.params.id;
  const id = Number.parseInt(idParam, 10);
  if (!Number.isFinite(id) || id < 1) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const patch = body as { completed?: unknown; title?: unknown };
  const data: { completed?: boolean; title?: string } = {};

  if ("completed" in patch) {
    if (typeof patch.completed !== "boolean") {
      return NextResponse.json({ error: "completed must be boolean" }, { status: 400 });
    }
    data.completed = patch.completed;
  }

  if ("title" in patch) {
    if (typeof patch.title !== "string" || !patch.title.trim()) {
      return NextResponse.json({ error: "title must be non-empty string" }, { status: 400 });
    }
    if (patch.title.trim().length > 500) {
      return NextResponse.json({ error: "title too long" }, { status: 400 });
    }
    data.title = patch.title.trim();
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  try {
    const updated = await prisma.todo.update({
      where: { id },
      data,
    });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

export async function DELETE(_request: Request, context: Ctx) {
  const idParam = context.params.id;
  const id = Number.parseInt(idParam, 10);
  if (!Number.isFinite(id) || id < 1) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    await prisma.todo.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
