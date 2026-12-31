#!/usr/bin/env node
// 把 Lovable 发布站点镜像为纯静态文件(供 GitHub Pages 托管),不依赖源码。
// 做法:抓取全部页面 HTML → 抓取 HTML/JS/CSS 引用的所有资源 → 去掉 Lovable 徽标。
//
// 用法: node scripts/mirror-lovable.mjs [发布站点URL] [输出目录]
//   发布站点URL  默认 https://phinlo-personal-context-journal.lovable.app
//   输出目录     默认 mirror/
import { mkdir, writeFile, rm, readFile, readdir, stat } from "node:fs/promises";
import { basename, dirname, join, posix } from "node:path";

const BASE = (process.argv[2] ?? "https://phinlo-personal-context-journal.lovable.app").replace(/\/+$/, "");
const OUT = process.argv[3] ?? "mirror";
const BRAND = new URL("../brand/", import.meta.url).pathname;

const PAGE_EXT = /\.(html?)$/i;
const ASSET_EXT = /\.(js|mjs|css|map|png|jpe?g|webp|gif|svg|ico|avif|mp4|webm|mp3|woff2?|ttf|otf|json|txt|xml|webmanifest)$/i;
// 页面路径一律以 /index.html 结尾,其余一律按原路径落盘
const toFile = (path) => path === "/" ? "index.html" : path.replace(/^\/+/, "").replace(/\/+$/, "") + (ASSET_EXT.test(path) ? "" : "/index.html");

const failures = [];
const save = async (path, buf) => {
  const file = join(OUT, toFile(path));
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, buf);
};

// 去掉 Lovable 徽标:样式、角标、配套内联脚本、统计脚本
const stripLovable = (html) => html
  .replace(/<style>\s*#lovable-badge[\s\S]*?<\/style>/g, "")
  .replace(/<aside\s+id="lovable-badge"[\s\S]*?<\/aside>/g, "")
  .replace(/<script>\s*\(\(\)\s*=>\s*\{[^<]*lovable-badge[^<]*\}\)\(\);\s*<\/script>/g, "")
  .replace(/<script[^>]*\ssrc="\/__l5e\/events[^"]*"[^>]*><\/script>/g, "");

// ---------- 1. 抓取页面(BFS 内链) ----------
const assetQueue = new Set(["/favicon.png", "/robots.txt", "/sitemap.xml"]);
const pages = new Map(); // 路径 → 是否成功
const pageQueue = ["/"];
while (pageQueue.length) {
  const path = pageQueue.shift();
  if (pages.has(path)) continue;
  pages.set(path, false);
  const res = await fetch(BASE + path, { redirect: "follow" });
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.includes("text/html")) {
    failures.push(`页面 ${path} → HTTP ${res.status}`);
    continue;
  }
  const html = stripLovable(await res.text());
  await save(path, html);
  pages.set(path, true);
  console.log(`  ✓ ${path}`);
  for (const m of html.matchAll(/(?:href|src|content)="([^"]+)"/g)) {
    let href = m[1];
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    href = href.replace(/[#?].*$/, "");
    if (!href || href === path) continue;
    if (ASSET_EXT.test(href)) assetQueue.add(href);
    else if (!pageQueue.includes(href) && !pages.has(href)) pageQueue.push(href);
  }
}

// ---------- 2. 抓取资源(递归解析 JS/CSS 内的引用) ----------
const done = new Set();
while (assetQueue.size) {
  const batch = [...assetQueue].filter((p) => !done.has(p)).slice(0, 8);
  if (!batch.length) break;
  await Promise.all(batch.map(async (path) => {
    assetQueue.delete(path);
    done.add(path);
    const res = await fetch(BASE + path);
    if (!res.ok) {
      // 404 只提示不中断:部分引用是可选资源(如 sitemap、旧版本残留)
      console.warn(`  ! 资源 ${path} → HTTP ${res.status}(已跳过)`);
      return;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await save(path, buf);
    const ref = async (target, baseDir) => {
      let t = target.split(/[?#]/)[0];
      if (!t || t.startsWith("data:") || /^https?:/i.test(t) || t.startsWith("//")) return;
      const abs = t.startsWith("/") ? t : "/" + posix.normalize(posix.join(baseDir, t));
      if (abs.startsWith("/..") || abs.includes("/../")) return;
      if (!assetQueue.has(abs) && !done.has(abs)) assetQueue.add(abs);
    };
    if (/\.js$/i.test(path)) {
      const dir = posix.dirname(path.replace(/^\//, ""));
      const code = buf.toString("utf8");
      // "./x.js" 相对当前文件;"assets/x.js"(打包器的依赖清单)相对站点根
      for (const m of code.matchAll(/["'`]((?:\.{1,2}\/|assets\/)[^"'`\s]+?\.js)["'`]/g)) {
        ref(m[1].startsWith("assets/") ? "/" + m[1] : m[1], dir);
      }
      for (const m of code.matchAll(/["'`](\/(?:__l5e\/|assets\/)[^"'`\s]+)["'`]/g)) ref(m[1], dir);
      for (const m of code.matchAll(/["'`](\/[A-Za-z0-9._-]+\.(?:png|jpe?g|webp|svg|gif|ico|mp4|webm|json|txt|xml|woff2?))["'`]/g)) ref(m[1], dir);
    } else if (/\.css$/i.test(path)) {
      const dir = posix.dirname(path.replace(/^\//, ""));
      for (const m of buf.toString("utf8").matchAll(/url\(\s*["']?([^)"'\s]+)["']?\s*\)/g)) ref(m[1], dir);
    }
  }));
}

// ---------- 3. 压缩大图(可选):超过 200K 的 PNG/JPG 转为 WebP,并改写引用 ----------
let sharp;
try { sharp = (await import("sharp")).default; } catch { console.warn("  ! 未安装 sharp,跳过大图压缩(npm install 后可启用)"); }
if (sharp) {
  const texts = [], big = [];
  const collect = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await collect(p);
      else if (/\.(html|js|css)$/.test(e.name)) texts.push(p);
      else if (/\.(png|jpe?g)$/i.test(e.name) && (await stat(p)).size > 200 * 1024) big.push(p);
    }
  };
  await collect(OUT);
  for (const file of big) {
    const name = basename(file), out = file.replace(/\.(png|jpe?g)$/i, ".webp");
    if (big.filter((f) => basename(f) === name).length > 1) { console.warn(`  ! 文件名重复,跳过压缩: ${name}`); continue; }
    const before = (await stat(file)).size;
    await sharp(file).webp({ quality: 85, effort: 6 }).toFile(out);
    await rm(file);
    for (const t of texts) await writeFile(t, (await readFile(t, "utf8")).replaceAll(name, basename(out)));
    console.log(`  ↓ ${name}: ${(before / 1024).toFixed(0)}K → ${((await stat(out)).size / 1024).toFixed(0)}K`);
  }
}

// ---------- 4. 404 页 + 品牌图标 ----------
const notFound = await fetch(BASE + "/__mirror_404_probe__", { redirect: "follow" });
if (notFound.status === 404 && (notFound.headers.get("content-type") ?? "").includes("text/html")) {
  await save("/404.html", stripLovable(await notFound.text()));
}
// 用品牌图标覆盖 Lovable 默认图标(渐变色 logo)
await mkdir(join(OUT), { recursive: true });
await writeFile(join(OUT, "favicon.png"), await readFile(join(BRAND, "favicon.png")));
await writeFile(join(OUT, "apple-touch-icon.png"), await readFile(join(BRAND, "apple-touch-icon.png")));
await writeFile(join(OUT, ".nojekyll"), "");

// ---------- 汇总 ----------
const ok = [...pages.values()].filter(Boolean).length;
console.log(`\n页面 ${ok}/${pages.size},资源 ${done.size} 个(含可选),失败 ${failures.length} 项`);
for (const f of failures) console.error("  ✗ " + f);
if (failures.some((f) => f.startsWith("页面"))) process.exit(1);
