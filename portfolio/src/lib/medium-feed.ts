import { XMLParser, XMLValidator } from "fast-xml-parser";

const MEDIUM_FEED_URL = "https://medium.com/feed/@mrzahidxy";
const parser = new XMLParser({ ignoreAttributes: true, trimValues: true });

type RawMediumItem = {
  title?: unknown;
  link?: unknown;
  pubDate?: unknown;
  description?: unknown;
  "content:encoded"?: unknown;
};

type MediumFeedResponse = {
  rss?: {
    channel?: {
      item?: RawMediumItem | RawMediumItem[];
    };
  };
};

export interface MediumArticle {
  title: string;
  link: string;
  publishedAt: string;
}

const getString = (value: unknown) =>
  typeof value === "string" ? value : typeof value === "number" ? String(value) : "";

export async function getRecentMediumArticles(): Promise<MediumArticle[]> {
  const response = await fetch(MEDIUM_FEED_URL, {
    next: { revalidate: 60 * 60 },
  });

  if (!response.ok) {
    throw new Error(`Medium RSS request failed with status ${response.status}.`);
  }

  const xml = await response.text();
  if (XMLValidator.validate(xml) !== true) {
    throw new Error("Medium returned an invalid RSS feed.");
  }

  const feed = parser.parse(xml) as MediumFeedResponse;
  const rawItems = feed.rss?.channel?.item;
  const items = Array.isArray(rawItems) ? rawItems : rawItems ? [rawItems] : [];

  return items
    .map((item): MediumArticle | null => {
      const title = getString(item.title).trim();
      const link = getString(item.link).trim();
      const publishedAt = new Date(getString(item.pubDate));
      const content = getString(item["content:encoded"] ?? item.description);

      if (!title || !content || !Number.isFinite(publishedAt.getTime())) {
        return null;
      }

      try {
        if (new URL(link).protocol !== "https:") return null;
      } catch {
        return null;
      }

      return { title, link, publishedAt: publishedAt.toISOString() };
    })
    .filter((item): item is MediumArticle => item !== null)
    .sort(
      (first, second) =>
        new Date(second.publishedAt).getTime() -
        new Date(first.publishedAt).getTime()
    )
    .slice(0, 3);
}
