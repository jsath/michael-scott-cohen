import { readFile } from "node:fs/promises";
import path from "node:path";
import { withEpisodeIndex } from "@/lib/episode-index";

export const dynamic = "force-static";

export async function GET() {
  const html = await readFile(
    path.join(process.cwd(), "src", "app", "ideas", "library.html"),
    "utf8",
  );

  // This standalone response doesn't pass through the root layout.
  const page = withEpisodeIndex(html);
  const output = process.env.VERCEL_ENV === "production"
    ? page.replace("</head>", '<script defer src="/_vercel/insights/script.js"></script></head>')
    : page;

  return new Response(output, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
