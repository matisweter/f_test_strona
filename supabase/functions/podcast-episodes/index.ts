const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const PLAYLIST_ID_PATTERN = /^[A-Za-z0-9_-]{10,64}$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const readTag = (xml: string, tag: string): string | null => {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return match ? match[1].trim() : null;
};

const decodeEntities = (text: string) =>
  text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const body = (await req.json().catch(() => null)) as { playlist_id?: unknown } | null;
    const playlistId = typeof body?.playlist_id === "string" ? body.playlist_id : "";
    if (!PLAYLIST_ID_PATTERN.test(playlistId)) {
      return json({ error: "Invalid playlist id" }, 400);
    }

    const feedUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=${playlistId}`;
    const response = await fetch(feedUrl);
    if (!response.ok) {
      return json({ error: `YouTube feed request failed (${response.status})` }, 502);
    }

    const xml = await response.text();
    const firstEntryIndex = xml.indexOf("<entry>");
    const header = firstEntryIndex === -1 ? xml : xml.slice(0, firstEntryIndex);
    const playlistTitle = readTag(header, "title");
    if (!playlistTitle) {
      return json({ error: "Unexpected feed format" }, 502);
    }

    const episodes = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, entry]) => {
      const videoId = readTag(entry, "yt:videoId");
      const title = readTag(entry, "title");
      const published = readTag(entry, "published");
      if (!videoId || !title || !published) return [];
      return [{ videoId, title: decodeEntities(title), published }];
    });

    return json({ title: decodeEntities(playlistTitle), episodes });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return json({ error: message }, 500);
  }
});
