const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const CHANNEL_ID = "UC_dGX4bvbZfgEKWiFL6ekkw";
const VIDEO_COUNT = 4;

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

const isShort = async (videoId: string): Promise<boolean> => {
  const response = await fetch(`https://www.youtube.com/shorts/${videoId}`);
  await response.body?.cancel();
  return new URL(response.url).pathname.startsWith("/shorts/");
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
    const response = await fetch(feedUrl);
    if (!response.ok) {
      return json({ error: `YouTube feed request failed (${response.status})` }, 502);
    }

    const xml = await response.text();
    const candidates = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .map(([, entry]) => {
        const videoId = readTag(entry, "yt:videoId");
        const title = readTag(entry, "title");
        const published = readTag(entry, "published");
        const description = readTag(entry, "media:description");

        if (!videoId || !title || !published) return null;

        return {
          videoId,
          title: decodeEntities(title),
          published,
          description: description ? decodeEntities(description) : "",
        };
      })
      .filter((video) => video !== null);

    const shortFlags = await Promise.all(
      candidates.map((video) =>
        isShort(video.videoId).catch((err) => {
          console.error("Shorts check failed", video.videoId, err);
          return false;
        }),
      ),
    );
    const videos = candidates.filter((_, index) => !shortFlags[index]).slice(0, VIDEO_COUNT);

    if (videos.length === 0) {
      return json({ error: "No videos found in the channel feed" }, 404);
    }

    return json({ videos });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return json({ error: message }, 500);
  }
});
