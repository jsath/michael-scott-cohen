type Episode = { d: number; url: string; title: string; first: string; disclose: string };

const escapeText = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function withEpisodeIndex(html: string) {
  // The interactive grid and text edition use the same published data at build time.
  const block = html.match(/const data\s*=\s*(\[[\s\S]*?\]);\s*const stories\s*=/);
  if (!block || !html.includes("<!--episode-list-->")) throw new Error("Missing series template or data");
  const episodes: Episode[] = JSON.parse(block[1]);
  const days = new Set<number>();
  const index = episodes.sort((a, b) => b.d - a.d).map(item => {
    if (!Number.isInteger(item.d) || item.d < 1 || days.has(item.d) ||
        !/^https:\/\/www\.instagram\.com\/reel\/[a-zA-Z0-9_-]+\/$/.test(item.url)) {
      throw new Error("Invalid episode " + item.d);
    }
    days.add(item.d);
    return `<article id="day-${item.d}"><h3><a href="#day-${item.d}">Day ${item.d}</a>${escapeText(item.title)}</h3><p>${escapeText(item.first)}</p>${item.disclose ? `<small>${escapeText(item.disclose)}</small>` : ""}<a href="${item.url}" target="_blank" rel="noopener">Watch Day ${item.d} on Instagram ↗</a></article>`;
  });
  return html.replace("<!--episode-list-->", () => index.join("\n"));
}
