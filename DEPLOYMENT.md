# 部署说明

本站只有一套 GitHub Pages 部署。`master` 或 `main` 有新提交后，`.github/workflows/deploy-static.yml` 会构建静态文件，并通过 GitHub Pages 官方 Actions（`upload-pages-artifact` + `deploy-pages`）直接发布到 `https://ge25nab.github.io/`。

## GitHub 仓库设置

在 **Settings → Pages** 中确认：

- **Source**：GitHub Actions
- **Custom domain**：留空（原自定义域名 `xingcheng-zhou.com` 已过期，不再使用）
- **Enforce HTTPS**：开启

工作流不再使用 `gh-pages` 分支，因此这里的 Source 需要选择 GitHub Actions，而不是 Deploy from a branch。

## 发布更新

将改动提交并推送到 `master`（或 `main`）。随后查看仓库的 **Actions → Build and Deploy**，确认 `build` 和 `deploy` 都成功。站点通常会在几分钟内更新，不需要手动上传文件或修改 DNS。

本地构建可使用 `NEXT_PUBLIC_BASE_URL=https://ge25nab.github.io npm run build`。输出在 `out/`，推送源代码后由工作流重新构建；本地 `out/` 不提交到仓库。

如果部署失败，先查看失败步骤。若部署成功但线上仍是旧版，再核对 Pages 设置和浏览器缓存。
