import { episodes } from "@/lib/data/episodes";
import { siteMeta } from "@/lib/data/site";

export function GET() {
  const items = episodes
    .map(
      (ep) => `    <item>
      <title>EP ${ep.number}: ${escapeXml(ep.title)}</title>
      <link>https://2see.podcast/episodes/${ep.slug}</link>
      <guid isPermaLink="true">https://2see.podcast/episodes/${ep.slug}</guid>
      <description>${escapeXml(ep.description)}</description>
      <pubDate>${formatRssDate(ep.publishedAt)}</pubDate>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteMeta.name)}</title>
    <link>https://2see.podcast</link>
    <description>${escapeXml(siteMeta.description)}</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatRssDate(publishedAt: string) {
  const parsed = Date.parse(publishedAt);
  const date = Number.isNaN(parsed) ? new Date() : new Date(parsed);
  return date.toUTCString();
}
