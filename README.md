# UniBudget — Competition website

这是一个可直接部署的静态网站，不连接、不修改 UniBudget RC7 Backend。英文页面使用正式 Logo、原版品牌配色和你的三栏草图。APK 与 PDF 已打包，Google Form 已连接；Demo Video 及可选匿名反馈图等待提供。

## 1. 本地预览
解压 ZIP 后打开 `index.html`，或者在该目录运行 `python -m http.server 8000`，打开 `http://localhost:8000`。

## 2. 添加 Demo Video
推荐先将视频上传到 YouTube（Unlisted，不公开列出），并在 `config.js` 的 `demoVideoUrl` 填写分享链接。访问网页后点击播放，使用隐私增强 YouTube 播放器。也可以将 MP4 文件命名为 `demo.mp4` 放进 `media/`，再填写 `"./media/demo.mp4"`，网页会显示原生视频播放器。不要上传含有真实个人资料或财务数据的演示视频。视频超过 GitHub 文件限制时使用外部视频托管。

## 3. 添加 Google Form
将 Google Form 发布给需要访问的测试者，复制填写链接（不是编辑链接），填入 `config.js` 的 `feedbackFormUrl`。例如表单分享链接通常是 `https://forms.gle/...` 或 `https://docs.google.com/forms/.../viewform`。当前已配置你提供的 Google Form 填写链接，点击 Open feedback form 即可在新标签页打开。尚未验证表单的公开访问权限。使用匿名浏览测试访问权限，不要要求测试者提供真实财务记录或密码。若要展示真实的匿名统计图，放入 `media/feedback-summary.png`，填写 `feedbackChartUrl: "./media/feedback-summary.png"`。没有数据时保留占位，不伪造统计。

## 4. 部署成一个可提交的公开网站链接（GitHub Pages）
建议使用新的独立 public repository `unibudget-website`，不要将公开下载文件或网页直接放进私有 Backend 仓库。此包仅包含可公开分发的项目文件；发布前请自行确认 APK 可公开分发，不包含密钥或测试资料。GitHub Pages 免费计划可使用 public repo。

由于 APK 接近 90 MB，不要使用 GitHub 网页的文件上传界面（25 MiB 限制）。使用 Git/GitHub Desktop。单个 APK 小于 Git 的 100 MiB 上限，但超过 50 MiB 会有警告。若未来 APK 大于上限，改用 GitHub Release 或其他授权文件托管，并修改下载链接。大视频建议使用 YouTube，而不是提交到 Git 历史。

**GitHub Desktop**：在 GitHub 创建一个新空仓库，clone 到电脑，把本网站解压后的全部内容复制进该仓库根目录（保留 `.nojekyll`），Commit to main，Push origin。

**或 PowerShell/Git**：进入解压后的站点目录（`index.html` 所在目录），在 GitHub 建立空的 public repo 后，用你实际的账户及仓库地址替换下面的 URL：

```powershell
git init
git add .
git commit -m "Publish UniBudget competition website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/unibudget-website.git
git push -u origin main
```

然后在该仓库 Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save。等 GitHub 页面显示 Visit site 后，打开真实网址测试。提交比赛链接时使用 GitHub 显示的 URL（不是 ZIP 或本地路径）。

官方文档：
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## 5. 发布前检查
- APK 是用户最后上传的 `UniBudget.apk`，manifest versionName 1.0.0 / versionCode 16 / minSdk 24 (Android 7.0)。大小 89,414,286 bytes。SHA-256: eb040bfe7b6d78bb46e0b4d00c33ef3cb9a2ce60ed508f51710492b0dcf2d8fe。文件没有修改。没有检测到 Notification Listener Service 声明；不等于已通过 Play Protect 或真机安全认证。保持设备安全保护开启。
- PDF 使用上一轮 9 页 V15 Quick Start Guide 原件。当前 V16 APK 的可提取字符串差异包括截图分析 prompt version 更新；未执行真机全流程，所以指南仍明确是上一版（页面仅称 Quick Start Guide）。请核对最新界面流程；若 UI 有变化替换 PDF。
- 在匿名浏览或其他手机上打开站点，下载 APK、打开 PDF、播放 Demo、打开 Google Form；验证全都可用。检查反馈图仅含匿名聚合数据。Google Form 已配置；请确认公开访问权限。Demo 尚未提供，发布最终版本前填写视频配置。
- 页面没有上传后台、数据库、虚构下载计数、虚构 feedback 数据、或自动收集访问者信息。直接替换文件或修改 config.js 后 commit/push 即可更新同一个公开链接。
