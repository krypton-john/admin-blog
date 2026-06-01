import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createNewsItem, getNewsItems } from "@/lib/db";

export async function GET() {
  const items = await getNewsItems();
  return NextResponse.json(items);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const content = typeof body.content === "string" ? body.content.trim() : "";

  if (!title || !content) {
    return NextResponse.json(
      { error: "Title and content are required" },
      { status: 400 }
    );
  }

  const item = await createNewsItem(title, content);
  return NextResponse.json(item, { status: 201 });
}
