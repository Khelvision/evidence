// Keep the public report usable without JavaScript. Pass only a fixed link label,
// never the inbound URL, tracking parameters, browser details or a visitor ID.
const source = location.pathname.slice(1).replace(/\/$/, "");
const qa = source === "qa" || new URLSearchParams(location.search).get("qa") === "1";
const channel = ["youtube", "youtube-video", "instagram", "khelvision", "guru", "guides"].includes(source)
  ? source : "library";
for (const link of document.querySelectorAll('a[href^="https://marketing.khelvision.com/downloads/khelvision-evaluation-brief.pdf"]')) {
  link.search = qa ? "?qa=1" : "?utm_source=" + channel;
}
