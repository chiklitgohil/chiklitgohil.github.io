/** The video ID in any common YouTube link, or undefined if it is not one. */
export function youtubeId(link: string): string | undefined {
  if (!URL.canParse(link)) return undefined;
  const { hostname, pathname, searchParams } = new URL(link);
  const host = hostname.replace(/^(www|m|music)\./, "");
  const id =
    host === "youtu.be"
      ? pathname.split("/")[1]
      : host === "youtube.com" || host === "youtube-nocookie.com"
        ? (searchParams.get("v") ?? pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1])
        : undefined;
  return id && /^[\w-]{11}$/.test(id) ? id : undefined;
}

/** The author and ID in a tweet link, or undefined if it is not one. */
export function parseTweet(link: string): { handle: string; id: string } | undefined {
  const match = link.match(/^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(\w+)\/status\/(\d+)/);
  return match ? { handle: match[1], id: match[2] } : undefined;
}
