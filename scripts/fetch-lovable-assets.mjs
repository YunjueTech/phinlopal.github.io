// 一次性脚本:从 Lovable 发布站点下载所有 .asset.json 引用的图片字节到 src/assets/
// 用法: node scripts/fetch-lovable-assets.mjs <发布站点URL>
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const BASE = process.argv[2] ?? "https://phinlo-research-journal.lovable.app";
const ASSETS_DIR = new URL("../src/assets/", import.meta.url).pathname;

const files = (await readdir(ASSETS_DIR)).filter((f) => f.endsWith(".asset.json"));
console.log(`发现 ${files.length} 个 asset.json,开始下载…`);

let ok = 0;
const failures = [];
for (const f of files) {
  const meta = JSON.parse(await readFile(join(ASSETS_DIR, f), "utf8"));
  const url = `${BASE}${meta.url}`;
  const res = await fetch(url);
  if (!res.ok) {
    failures.push(`${res.status} ${url}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length !== meta.size) {
    failures.push(`size mismatch ${buf.length} != ${meta.size} ${url}`);
    continue;
  }
  await writeFile(join(ASSETS_DIR, meta.original_filename), buf);
  ok++;
  console.log(`  ✓ ${meta.original_filename} (${(meta.size / 1024).toFixed(1)} KB)`);
}

console.log(`\n完成: ${ok}/${files.length}`);
if (failures.length) {
  console.error("失败列表:");
  for (const f of failures) console.error("  ✗ " + f);
  process.exit(1);
}
