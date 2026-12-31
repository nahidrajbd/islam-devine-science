// Runs after the client and server builds. Writes every route as a finished
// HTML file (its text, title and description), so search engines and AI tools
// that do not run JavaScript can read it. The browser app then takes over.
// /about is written as about.html, which keeps the address without a slash.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const { render, PAGE_META, NOT_FOUND_META } = await import("../dist-ssr/entry-server.js");

const template = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, replacement);
}

function page(path, meta) {
  const body = render(path);
  if (body.length < 100) throw new Error(`prerender: ${path} rendered almost nothing`);
  const title = esc(meta.title);
  const description = esc(meta.description);
  let html = replaceOnce(template, /<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`);
  for (const [attr, name, value] of [
    ["name", "description", description],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
  ]) {
    html = replaceOnce(
      html,
      new RegExp(`<meta ${attr}="${name}"\\s+content="[^"]*"`),
      () => `<meta ${attr}="${name}" content="${value}"`
    );
  }
  return replaceOnce(html, /<div id="root"><\/div>/, () => `<div id="root">${body}</div>`);
}

for (const [path, meta] of Object.entries(PAGE_META)) {
  writeFileSync(join(dist, path === "/" ? "index.html" : `${path.slice(1)}.html`), page(path, meta));
  console.log("prerendered", path);
}

const notFound = page("/404", NOT_FOUND_META).replace(
  "</head>",
  '  <meta name="robots" content="noindex" />\n</head>'
);
writeFileSync(join(dist, "404.html"), notFound);
rmSync(join(root, "dist-ssr"), { recursive: true });
