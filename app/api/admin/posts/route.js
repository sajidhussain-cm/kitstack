import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isValidSessionToken } from "../../../../lib/admin-auth";
import {
  listPostRows,
  createPostRow,
} from "../../../../lib/admin-posts";

async function authed() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  return isValidSessionToken(token);
}

// GET — every post row (published and drafts) for the panel, newest first.
export async function GET() {
  if (!(await authed())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const rows = await listPostRows();
  const sorted = rows
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return NextResponse.json({ posts: sorted });
}

// POST — create a post. The first save materialises the full list into
// the admin store (see lib/admin-posts.js).
export async function POST(request) {
  if (!(await authed())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid post." }, { status: 400 });
  }
  const result = await createPostRow(body);
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ ok: true, post: result.row, source: result.source });
}
