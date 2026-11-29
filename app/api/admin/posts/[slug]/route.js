import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isValidSessionToken } from "../../../../../lib/admin-auth";
import {
  getPostRow,
  updatePostRow,
  deletePostRow,
} from "../../../../../lib/admin-posts";

async function authed() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  return isValidSessionToken(token);
}

// GET — one post row for the editor.
export async function GET(request, { params }) {
  if (!(await authed())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const row = await getPostRow(params.slug);
  if (!row) {
    return NextResponse.json(
      { error: "That post could not be found." },
      { status: 404 }
    );
  }
  return NextResponse.json({ post: row });
}

// PUT — save edits to a post (the slug in the URL is its identity; the
// payload may carry a new slug).
export async function PUT(request, { params }) {
  if (!(await authed())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid post." }, { status: 400 });
  }
  const result = await updatePostRow(params.slug, body);
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ ok: true, post: result.row, source: result.source });
}

// DELETE — remove a post from the site.
export async function DELETE(request, { params }) {
  if (!(await authed())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const result = await deletePostRow(params.slug);
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ ok: true, source: result.source });
}
