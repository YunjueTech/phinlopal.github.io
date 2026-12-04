// 一次性脚本:把 .asset.json 引用改写为真实图片文件引用
// 1) import x from "@/assets/foo.webp.asset.json" → import x from "@/assets/foo.webp"
// 2) x.url → x
// 3) 删除 .asset.json 文件
import { readFile, writeFile, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const FILES = [
  "src/content/site.ts",
  "src/components/home/Experience.tsx",
  "src/components/home/Grow.tsx",
  "src/components/site/Shell.tsx",
  "src/routes/about.tsx",
];

const importRe = /import\s+(\w+)\s+from\s+"([^"]+)\.asset\.json";?/g;

for (const rel of FILES) {
  const path = join(ROOT, rel);
  let src = await readFile(path, "utf8");
  const idents = [];
  src = src.replace(importRe, (_m, ident, target) => {
    idents.push(ident);
    return `import ${ident} from "${target}";`;
  });
  for (const ident of idents) {
    src = src.replaceAll(`${ident}.url`, ident);
  }
  await writeFile(path, src);
  console.log(`✓ ${rel}: 改写 ${idents.length} 个引用`);
}

// 删除所有 .asset.json(图片字节已就位)
const assetsDir = join(ROOT, "src/assets");
const jsons = (await readdir(assetsDir)).filter((f) => f.endsWith(".asset.json"));
for (const f of jsons) await rm(join(assetsDir, f));
console.log(`✓ 已删除 ${jsons.length} 个 .asset.json`);
