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

// ---------- 网站级改写(每次镜像都会应用) ----------
// Google Analytics 4 衡量 ID;置空则不加载统计
const GA4_ID = "G-TV56J3QTLL";
const GA4_TAG = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${GA4_ID}");</script>`;

// 让隐私相关的文字与实际情况一致(已启用 GA4;站点托管在 GitHub Pages)。
// 同一段文字在页面 HTML 和脚本里各有一份,写法略有差异(如 ' 与 &#x27;),所以分别列出。
// 某条规则匹配不到时脚本会给出提示:多半是 Lovable 里的原文改过了,需要同步更新这里。

// Cookies 页面第 1 节对 Google Analytics 的说明
const VISIT_MEASUREMENT =
  "Visit measurement is provided by Google Analytics 4, a service of Google. It sets first-party cookies that store a random identifier used to distinguish visitors; these cookies remain valid for up to two years. " +
  "Google Analytics receives the pages viewed, the approximate location derived from the IP address, and browser and device information. " +
  "No advertising tools are configured as of the date of this notice, and visitors are not tracked for advertising.";

const TEXT_REWRITES = [
  // 页面上的提示条
  ["No analytics tools are configured in the app.",
   "Google Analytics 4 is used to measure how visitors use the site; see Cookies & storage for details."],
  // 隐私政策
  ["The application uses browser storage only as described in the Cookies page; it has no configured analytics or advertising tools.",
   "The application uses browser storage as described in the Cookies page. Google Analytics 4 is used to measure how visitors use the site, and no advertising tools are configured."],
  ["It is published through Lovable hosting; font requests go to Google Fonts and some image requests go to Lovable Assets.",
   "It is published through GitHub Pages; font requests go to Google Fonts and visit measurement is provided by Google Analytics."],
  ["The app currently sets no HTTP cookies and has no configured analytics or advertising tools.",
   "The app sets no HTTP cookies of its own and has no configured advertising tools. Google Analytics 4 sets first-party cookies to distinguish visitors and measure visits, as listed on the Cookies page."],
  ["an empty app cookie list is not a claim about every infrastructure provider",
   "the cookie list above does not describe every infrastructure provider"],
  // Cookies 页面
  ["No app-configured analytics or advertising cookies.",
   "Google Analytics 4 sets cookies for visit measurement; no advertising cookies."],
  ["App-set HTTP cookies: none.",
   "App-set HTTP cookies: none set by the app itself."],
  ["No analytics or advertising tools are configured in the application as of this notice's update date. We do not currently use application cookies to measure page views or track you for advertising.",
   VISIT_MEASUREMENT],
  ["No analytics or advertising tools are configured in the application as of this notice&#x27;s update date. We do not currently use application cookies to measure page views or track you for advertising.",
   VISIT_MEASUREMENT],
  ["The site loads fonts from Google Fonts and some images through Lovable Assets.",
   "The site loads fonts from Google Fonts."],
  ["These are resource requests, not an app-configured analytics service.",
   "These are resource requests. Visit measurement is provided separately by Google Analytics, as described in section 1."],
  ["Dismissing the notice is not consent to analytics, advertising or marketing.",
   "Google Analytics runs for all visitors and is not tied to this notice. You can block its cookies through the cookie settings of your browser, or with the Google Analytics opt-out browser add-on."],
  ["If we add analytics, marketing tools or other storage, we will update this inventory with each name, provider, purpose and duration before activation, and offer consent choices where legally required.",
   "If we add marketing tools or other storage, we will update this inventory with each name, provider, purpose and duration before activation."],
  ["Non-essential tools that require consent will not be activated merely because you dismissed this notice.",
   "Analytics is activated for all visitors as described in section 1, independently of this notice."],
  // 两个政策页面的最后更新日期
  ["updated:`2026-11-11`", "updated:`2026-12-31`"],
  ['dateTime="2026-11-11">2026-11-11</time>', 'dateTime="2026-12-31">2026-12-31</time>'],
];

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

// 在每个页面末尾加入 GA4 统计代码
const withGa4 = (html) => (GA4_ID && html.includes("</body>")) ? html.replace("</body>", `${GA4_TAG}\n</body>`) : html;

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
  const html = withGa4(stripLovable(await res.text()));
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
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "404.html"), withGa4(stripLovable(await notFound.text())));
}
// 用品牌图标覆盖 Lovable 默认图标(渐变色 logo)
await mkdir(join(OUT), { recursive: true });
await writeFile(join(OUT, "favicon.png"), await readFile(join(BRAND, "favicon.png")));
await writeFile(join(OUT, "apple-touch-icon.png"), await readFile(join(BRAND, "apple-touch-icon.png")));
await writeFile(join(OUT, ".nojekyll"), "");

// ---------- 5. 文字改写:对所有页面和脚本应用 TEXT_REWRITES ----------
{
  const textFiles = [], rewriteHits = new Map(TEXT_REWRITES.map(([from]) => [from, 0]));
  const collectText = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await collectText(p);
      else if (/\.(html|js)$/.test(e.name)) textFiles.push(p);
    }
  };
  await collectText(OUT);
  for (const file of textFiles) {
    let text = await readFile(file, "utf8");
    for (const [from, to] of TEXT_REWRITES) {
      const n = text.split(from).length - 1;
      if (!n) continue;
      rewriteHits.set(from, rewriteHits.get(from) + n);
      text = text.split(from).join(to);
    }
    await writeFile(file, text);
  }
  const missed = TEXT_REWRITES.filter(([from]) => !rewriteHits.get(from));
  console.log(`文字改写:${TEXT_REWRITES.length - missed.length}/${TEXT_REWRITES.length} 条规则生效`);
  for (const [from] of missed) console.warn(`  ! 未匹配到原文,请检查规则: ${from.slice(0, 70)}…`);
}

// ---------- 汇总 ----------
const ok = [...pages.values()].filter(Boolean).length;
console.log(`\n页面 ${ok}/${pages.size},资源 ${done.size} 个(含可选),失败 ${failures.length} 项`);
for (const f of failures) console.error("  ✗ " + f);
if (failures.some((f) => f.startsWith("页面"))) process.exit(1);
