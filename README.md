# 拾帧

浏览器中的互动相册。使用活动邀请链接进入，首次打开需要下载约 48 MB。可在「文件」里另存可编辑网页，保留进度并离线打开。

公开页面只负责加载。相册、音频、动画和编辑器按块压缩后使用 AES-256-GCM 加密，解锁参数仅随专用链接提供。请勿将完整链接提交到本仓库。

## 更新站点

把打包后的 `index.html` 和 `album/` 中的加密文件提交到 `main`，再执行 `git push origin main`。GitHub Actions 会运行 `node scripts/verify.cjs`，逐块校验文件。检查通过后会快进更新 `gh-pages`，等待 GitHub Pages 构建，并从线上读取入口文件核对。可在 Actions 中查看 Publish album 和 Pages 的发布记录，或手动重跑 Publish album。

解锁密钥、参与者入口、相册源文件和主持人手册只留在本地。更新时沿用相同密钥即可让旧邀请链接打开新版本。不要直接提交离线版网页。
