# phinlopal.com

PhinloPal 官网,托管在 GitHub Pages:https://www.phinlopal.com

网站在 [Lovable](https://lovable.dev) 中编辑,本仓库保存**发布版的静态镜像**,不包含源码。

## 目录

| 路径 | 说明 |
|---|---|
| `mirror/` | 静态站点本身(页面、脚本、样式、图片),部署的就是这个目录 |
| `brand/` | 网站图标(渐变色 logo),每次镜像时覆盖 Lovable 默认图标 |
| `scripts/mirror-lovable.mjs` | 镜像脚本 |

## 更新网站

1. 在 Lovable 里修改并发布(Publish)
2. 运行镜像脚本(需要 Node.js 18+;首次使用先执行 `npm install`):

   ```sh
   node scripts/mirror-lovable.mjs https://phinlo-personal-context-journal.lovable.app
   ```

3. 提交并推送,推送后自动部署:

   ```sh
   git add mirror
   git commit -m "sync: 同步 Lovable 最新发布版"
   git push
   ```

镜像脚本会抓取站点内所有页面及其引用的脚本、样式、图片,并做四件事:去掉 Lovable 角标和统计脚本;把超过 200K 的 PNG/JPG 转成 WebP(依赖 `sharp`,不安装则跳过);用 `brand/` 里的图标替换默认图标;在每个页面加入 Google Analytics 4,并把隐私政策和 Cookies 页面中与统计相关的文字改成与实际一致。

GA4 的衡量 ID 写在脚本开头的 `GA4_ID`。如果以后在 Lovable 里修改了隐私政策或 Cookies 页面的文字,脚本运行时会提示哪些替换规则匹配不到,需要同步更新脚本里的 `TEXT_REWRITES`。

## 历史版本

最初的源码工程(TanStack Start 版本)保留在 `legacy/source-v1` 分支。
