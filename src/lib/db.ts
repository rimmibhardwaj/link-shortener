import { randomBytes } from "crypto";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type LinkRecord = {
  id: string;
  slug: string;
  target_url: string;
  created_at: string;
  clicks: number;
};

const generateSlug = () => randomBytes(4).toString("hex");

export async function getLinksByUserId(userId: string) {
  const rows = await sql`
    SELECT id,
           COALESCE(custom_alias, short_id) AS slug,
           original_url AS target_url,
           clicks,
           created_at
    FROM links
    WHERE clerk_user_id = ${userId}
    ORDER BY created_at DESC
  `;

  return rows ?? [];
}

export async function getLinkBySlug(slug: string) {
  const rows = await sql`
    SELECT id,
           COALESCE(custom_alias, short_id) AS slug,
           original_url AS target_url,
           clicks,
           created_at
    FROM links
    WHERE custom_alias = ${slug} OR short_id = ${slug}
    LIMIT 1
  `;

  return rows?.[0] ?? null;
}

export async function createLink(
  userId: string,
  slug: string | null,
  targetUrl: string
) {
  const normalizedSlug = slug?.trim();
  const shortId = generateSlug();

  const rows = await sql`
    INSERT INTO links (clerk_user_id, short_id, custom_alias, original_url, clicks, is_active)
    VALUES (${userId}, ${shortId}, ${normalizedSlug}, ${targetUrl}, 0, TRUE)
    RETURNING id,
              COALESCE(custom_alias, short_id) AS slug,
              original_url AS target_url,
              clicks,
              created_at
  `;

  return rows?.[0] ?? null;
}

export async function updateLink(
  userId: string,
  id: string,
  slug: string,
  targetUrl: string
) {
  const rows = await sql`
    UPDATE links
    SET custom_alias = ${slug}, original_url = ${targetUrl}, updated_at = NOW()
    WHERE id = ${id} AND clerk_user_id = ${userId}
    RETURNING id,
              COALESCE(custom_alias, short_id) AS slug,
              original_url AS target_url,
              clicks,
              created_at
  `;

  return rows?.[0] ?? null;
}

export async function deleteLink(userId: string, id: string) {
  const rows = await sql`
    DELETE FROM links
    WHERE id = ${id} AND clerk_user_id = ${userId}
    RETURNING id
  `;

  return rows?.[0] ?? null;
}

export async function incrementLinkClicks(id: string) {
  const rows = await sql`
    UPDATE links
    SET clicks = clicks + 1
    WHERE id = ${id}
    RETURNING id
  `;

  return rows?.[0] ?? null;
}
