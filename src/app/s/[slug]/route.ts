import { NextResponse } from "next/server";
import { getLinkBySlug, incrementLinkClicks } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;

  const link = await getLinkBySlug(slug);

  if (!link) {
    return NextResponse.json({ error: "Short link not found." }, { status: 404 });
  }

  await incrementLinkClicks(link.id);
  return NextResponse.redirect(link.target_url);
}
