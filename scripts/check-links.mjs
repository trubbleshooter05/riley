import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const root = process.cwd();
const pagesDir = join(root, "pages");

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const pageFiles = walk(pagesDir).filter((path) => [".md", ".mdx", ".js", ".jsx", ".ts", ".tsx"].includes(extname(path)));
const routes = new Set();

for (const file of pageFiles) {
  const relativePath = relative(pagesDir, file).replace(extname(file), "");
  if (relativePath.startsWith("_")) continue;

  const parts = relativePath.split("/");
  const route = parts.at(-1) === "index" ? `/${parts.slice(0, -1).join("/")}` : `/${relativePath}`;
  routes.add(route === "/" ? "/" : route.replace(/\/$/, ""));
}

const broken = [];
const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;

for (const file of pageFiles) {
  const content = readFileSync(file, "utf8");
  for (const match of content.matchAll(linkPattern)) {
    const target = match[1].split("#")[0].trim();
    if (!target || target.startsWith("#") || target.startsWith("http") || target.startsWith("mailto:")) continue;

    if (target.startsWith("/")) {
      const normalized = target === "/" ? "/" : target.replace(/\/$/, "");
      if (!routes.has(normalized)) {
        broken.push(`${relative(root, file)} -> ${match[1]}`);
      }
    }

    if (!target.startsWith("/") && target.endsWith(".md")) {
      broken.push(`${relative(root, file)} -> ${match[1]} (relative .md link will not resolve in the docs site)`);
    }
  }
}

if (broken.length) {
  console.error("Broken internal links found:");
  for (const item of broken) console.error(`- ${item}`);
  process.exit(1);
}

console.log(`Checked ${pageFiles.length} page files and ${routes.size} routes. No broken internal links found.`);
