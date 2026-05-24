#!/usr/bin/env node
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

const pageFiles = walk(pagesDir).filter((path) =>
  [".md", ".mdx", ".js", ".jsx", ".ts", ".tsx"].includes(extname(path))
);

const routes = new Set();

for (const file of pageFiles) {
  const relativePath = relative(pagesDir, file).replace(extname(file), "");
  if (relativePath.split("/").some((part) => part.startsWith("_"))) continue;

  const parts = relativePath.split("/");
  const route =
    parts.at(-1) === "index" ? `/${parts.slice(0, -1).join("/")}` : `/${relativePath}`;
  routes.add(route === "/" ? "/" : route.replace(/\/$/, ""));
}

const broken = [];
const mdLeaks = [];

const mdLink = /\[[^\]]+\]\(([^)]+)\)/g;
const htmlHref = /href\s*=\s*["']([^"']+)["']/g;

function inspect(file, raw) {
  const target = raw.split("#")[0].trim();
  if (!target) return;
  if (target.startsWith("#")) return;
  if (target.startsWith("http://") || target.startsWith("https://")) return;
  if (target.startsWith("mailto:") || target.startsWith("tel:")) return;

  if (target.endsWith(".md")) {
    mdLeaks.push(`${relative(root, file)} -> ${raw}`);
    return;
  }

  if (target.startsWith("/")) {
    const normalized = target === "/" ? "/" : target.replace(/\/$/, "");
    if (!routes.has(normalized)) {
      broken.push(`${relative(root, file)} -> ${raw}`);
    }
  }
}

for (const file of pageFiles) {
  const content = readFileSync(file, "utf8");
  for (const match of content.matchAll(mdLink)) inspect(file, match[1]);
  for (const match of content.matchAll(htmlHref)) inspect(file, match[1]);
}

let failed = false;

if (mdLeaks.length) {
  console.error("Found raw .md links (these will not resolve in the docs site):");
  for (const item of mdLeaks) console.error(`- ${item}`);
  failed = true;
}

if (broken.length) {
  console.error("Found internal links that do not match any page route:");
  for (const item of broken) console.error(`- ${item}`);
  failed = true;
}

if (failed) {
  process.exit(1);
}

console.log(
  `Checked ${pageFiles.length} page files against ${routes.size} routes. No broken internal links found.`
);
