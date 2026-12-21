# Contributing

感谢你对 **CoreFlow · 静息律动** 的关注！欢迎提交 Issue 或 Pull Request。

## 本地开发

本项目前端完全零依赖：

1. 直接用浏览器打开 `public/index.html` 即可预览和调试。
2. 如需模拟 Cloudflare Workers 环境（含 `/health` 与响应头）：
   ```bash
   npm install
   npm run dev
   ```

## 提交规范

- 尽量保持 `public/index.html` 零外部依赖（不引入第三方 CDN 字体或脚本）。
- 涉及 UI 改动时，请在 PR 中附带桌面端和移动端（如 390px 宽）截图。
- 涉及节奏参数或阶段编排改动时，请同步更新 `README.md` 与 `README.en.md` 中的编排表格。
- 请勿在提交中混入个人域名、Cloudflare 账号 ID 或任何密钥。

## 反馈与建议

如果你有新的节奏方案、配色主题或无障碍改进想法，欢迎直接开 Issue 讨论。
