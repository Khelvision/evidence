// Keep the public report usable without JavaScript. Pass only a fixed link label,
// never the inbound URL, tracking parameters, browser details or a visitor ID.
const source = location.pathname.slice(1).replace(/\/$/, "");
const qa = source === "qa" || new URLSearchParams(location.search).getAll("qa").includes("1");
const channel = [
  "youtube", "youtube-video", "instagram", "khelvision", "guru", "guides",
  "yt-badminton1", "yt-tt1", "yt-pickleball1",
  "ad-badminton1", "ad-tt1", "ad-pickleball1",
].includes(source) ? source : "library";
for (const link of document.querySelectorAll('a[href^="https://marketing.khelvision.com/downloads/khelvision-evaluation-brief.pdf"]')) {
  link.search = qa ? "?qa=1" : "?utm_source=" + channel;
}
