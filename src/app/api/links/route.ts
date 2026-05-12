import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import {
  createLink,
  deleteLink,
  getLinksByUserId,
  updateLink,
} from "@/lib/db";

const normalizeUrl = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const links = await getLinksByUserId(userId);
    return NextResponse.json({ links });
  } catch (error) {
    console.error("Failed to load links", error);
    return NextResponse.json(
      { error: "Unable to load links. Please try again later." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const targetUrl = normalizeUrl(body.target_url ?? "");
  const slug = body.slug?.trim() || null;

  if (!targetUrl) {
    return NextResponse.json({ error: "Target URL is required." }, { status: 400 });
  }

  try {
    const newLink = await createLink(userId, slug, targetUrl);
    return NextResponse.json({ link: newLink }, { status: 201 });
  } catch (error) {
    console.error("Failed to create link", error);
    return NextResponse.json(
      { error: "Unable to create the short link." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const id = body.id;
  const slug = body.slug?.trim();
  const targetUrl = normalizeUrl(body.target_url ?? "");

  if (!id || !slug || !targetUrl) {
    return NextResponse.json({ error: "Link id, slug, and URL are required." }, { status: 400 });
  }

  try {
    const updatedLink = await updateLink(userId, id, slug, targetUrl);
    if (!updatedLink) {
      return NextResponse.json({ error: "Link not found." }, { status: 404 });
    }
    return NextResponse.json({ link: updatedLink });
  } catch (error) {
    console.error("Failed to update link", error);
    return NextResponse.json(
      { error: "Unable to update the link." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const id = body.id;

  if (!id) {
    return NextResponse.json({ error: "Link id is required." }, { status: 400 });
  }

  try {
    const deleted = await deleteLink(userId, id);
    if (!deleted) {
      return NextResponse.json({ error: "Link not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete link", error);
    return NextResponse.json(
      { error: "Unable to delete the link." },
      { status: 500 }
    );
  }
}
