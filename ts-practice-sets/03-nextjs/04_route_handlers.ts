// Topic: Route Handlers (app/api/items/route.ts)
import { NextRequest, NextResponse } from "next/server";

interface Item {
  id: number;
  name: string;
}

// TODO 1: Type `request` as `NextRequest` and return `Promise<NextResponse>`
export async function GET(request: any) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const items: Item[] = [{ id: 1, name: "Keyboard" }].filter((i) =>
    i.name.toLowerCase().includes(query.toLowerCase())
  );

  return NextResponse.json({ items });
}

// TODO 2: Type `request` as `NextRequest`, parse JSON body safely, and return `NextResponse`
export async function POST(request: any) {
  const body = (await request.json()) as Partial<Item>;

  if (!body.name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const created: Item = { id: Date.now(), name: body.name };
  return NextResponse.json(created, { status: 201 });
}
