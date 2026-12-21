<p align="center">
  <img src="docs/banner.svg" alt="CoreFlow · 静息律动 Banner" width="100%" />
</p>

<p align="center">
  <strong>坐在工位上也能隐蔽完成的盆底律动节奏跟练 Web 应用，零依赖单文件，开箱部署至 Cloudflare Workers。</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.0.0-5eead4?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-60a5fa?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/dependencies-0-fcd38d?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Cloudflare-Workers-f38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/PWA-ready-c4b5fd?style=flat-square" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/index.html-~66KB-8aa5a3?style=flat-square" alt="Bundle Size" />
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="#-一键部署">一键部署</a> · <a href="#-预览">界面预览</a>
</p>

---

## 💡 为什么做这个

- **面向久坐人群**：用约 2 分钟的坐姿节律微练习打断长时间久坐，无需起身或换场地。
- **真正隐蔽可做**：视觉低噪、配色克制，可关闭提示音改用手机轻震动或纯视觉节拍跟随，开会或办公间隙也能使用。
- **零 App 权限**：纯静态网页 + PWA，不申请相机/麦克风/定位权限，不要求注册账号，打开即练。

---

## 🖼️ 预览

<p align="center">
  <img src="docs/screenshots/hero-desktop.png" alt="首页桌面端预览" width="88%" />
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/training-track.png" alt="Canvas 透视节奏轨道与粒子反馈" width="100%" /><br />
      <sub><strong>训练进行中</strong> · 琥珀金长提光带 + 命中区粒子与双视图呼吸引导</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/phase-switch.png" alt="阶段切换提示与倒计时环" width="100%" /><br />
      <sub><strong>阶段切换</strong> · 浮动提示条 + 3-2-1 倒计时进度环</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/settings.png" alt="偏好设置面板" width="100%" /><br />
      <sub><strong>个性化设置</strong> · 长提强度与放松间隔倍率实时保存</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-fullscreen.png" alt="移动端 390px 全屏沉浸态" width="52%" /><br />
      <sub><strong>移动端沉浸态</strong> · 390px 全屏适配，支持添加到主屏幕</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/streak.png" alt="近 7 日打卡条" width="420" /><br />
  <sub><strong>近 7 日打卡进度</strong> · 全部保存在本地 <code>localStorage</code>，无需登录</sub>
</p>

---

## ✨ 功能特性

- 🎯 **三阶段 57 次编排**：覆盖热身、交替与耐力，支持全流程连练或单段专注，训练中点击顶部阶段条即可跳转。
- 🌌 **高 DPI 透视节奏轨道**：Canvas 绘制地平线渐隐、圆角短提胶囊、锥形长提光带与中轴脊线，落线触发波纹与爆裂粒子，点击轨道也可手动触发脉冲。
- 🫁 **双视图呼吸同步**：多层有机拱形 SVG 与双环同心呼吸光圈随收放实时形变，帮助降低憋气与代偿夹臀。
- 🔊 **多感官节拍提示**：Web Audio API 实时合成轻柔提示音，叠加移动端 `navigator.vibrate` 震动与 `0.75x / 1.0x / 1.25x` 倍速控制。
- ⚙️ **强度与间隔可调**：设置面板支持长提保持倍率（`0.8x / 1.0x / 1.25x`）与放松间隔倍率（`0.85x / 1.0x / 1.25x`），改动即时重算预计时长。
- ⌨️ **顺手交互控制**：提供 `-5s / +5s` 进度微调、3-2-1 倒计时环、阶段切换浮动提示，桌面端支持 `Space` 键暂停/继续。
- 📱 **离线友好 PWA**：单一 `index.html`（约 66KB，零外链字体与脚本），附带 `manifest.json` 与内联 SVG 图标，可安装到主屏幕。
- 🔒 **纯本地隐私存储**：偏好与 7 日打卡仅存于浏览器 `localStorage`，无统计脚本、无账号体系、无数据上报。

---

## 📋 训练编排

| 阶段 | 名称 | 次数 | 节奏结构 | 单段时长（标准倍率） |
| :--- | :--- | :---: | :--- | :---: |
| 01 | 轻快唤醒 | 10 次 | 匀速短提（`0.75s` 提 / `1.05s` 松） | ~18s |
| 02 | 交替律动 | 21 次 | 7 组 ×（`0.65s` 短提 × 2 + `1.6s` 长持） | ~43s |
| 03 | 稳态耐力 | 26 次 | 2 短 1 长组合，尾段长持由 `1.7s` 递进至 `2.2s` | ~58s |

**为什么这样设计节奏？**  
训练以**短提快放**开场，帮助建立对目标肌群发力与彻底放松的感知；中段通过**快慢交替**同时训练神经募集速度与控制力；末段引入**递进长持与充足间歇**提升耐力并避免疲劳代偿，每组之间留出明确放松窗口，减少憋气和过度紧张。

---

## 🚀 一键部署

### 一键按钮（Cloudflare Workers）

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cowcatt-sudo/coreflow-rhythm)

### 方式一：Wrangler CLI（三行上线）

```bash
npm install
npx wrangler login
npx wrangler deploy
```

本地调试运行 `npm run dev`，即可模拟 Cloudflare Workers 响应头与 `/health` 端点。

### 方式二：GitHub Actions 自动部署

仓库已内置 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)，Fork 后在 GitHub 仓库进入 **Settings → Secrets and variables → Actions**，添加以下两个 Secret，推送到 `main` 分支即会自动通过 `cloudflare/wrangler-action@v3` 部署：

| Secret 名称 | 获取方式 |
| :--- | :--- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare Dashboard → My Profile → API Tokens → 创建含 **Edit Cloudflare Workers** 模板权限的 Token |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare Dashboard → 右侧栏 **Account ID**（或在 Worker 概览页查看） |

> 未配置上述 Secrets 前该工作流会运行失败，不影响仓库正常使用。

### 方式三：单文件直开 / 本地预览

无需任何服务器或构建工具，直接双击打开 `public/index.html` 即可完整使用。

---

## 🧩 技术实现

- **Canvas 透视轨道**：通过透视插值将时间轴映射为近大远小的 3D 轨道坐标，使用 `devicePixelRatio` 适配高分屏；长提音符绘制渐变梯形光带与中心脊线，命中线实时渲染进度条、扩散椭圆波纹与阻尼粒子系统。
- **Web Audio 提示音**：不加载任何音频文件，利用 `AudioContext` + `OscillatorNode` + `GainNode` 指数包络实时合成轻提、长持、放松和倒计时提示音，并在用户首次点击时安全解锁音频上下文。
- **Worker 静态托管与缓存策略**：`src/index.js` 通过 `env.ASSETS.fetch()` 提供 `./public` 静态文件，对 HTML 下发 `Cache-Control: no-cache`，其余资源 `public, max-age=86400`，并附带 `X-Content-Type-Options`、`Referrer-Policy`、`Permissions-Policy` 安全响应头及 `/health` JSON 检查接口。

### `localStorage` 数据结构

| Key | 示例内容 | 用途 |
| :--- | :--- | :--- |
| `coreflow_prefs_v1` | `{"soundOn":true,"vibeOn":true,"holdScale":1,"restScale":1}` | 保存音效、震动、长提倍率与放松间隔倍率 |
| `coreflow_history_v1` | `{"2026-12-21":57,"2026-12-20":57}` | 按 `YYYY-MM-DD` 记录每日累计完成次数，用于绘制近 7 日打卡条 |

### 架构示意

```mermaid
flowchart LR
  User["浏览器 / PWA 手机"] -->|HTTPS| CF["Cloudflare Workers (src/index.js)"]
  CF -->|"/health"| Health["JSON 状态响应"]
  CF -->|"静态资源 + 安全响应头"| Assets["ASSETS Binding (./public)"]
  Assets --> HTML["index.html (Canvas + Web Audio + SVG)"]
  HTML <-->|读写| Store["浏览器 localStorage"]
```

---

## 🔐 隐私

- 不接入任何第三方分析、埋点、广告或 CDN 字体/脚本。
- 默认响应头声明 `Referrer-Policy: no-referrer` 与 `Permissions-Policy: camera=(), microphone=(), geolocation=()`。
- 所有训练记录和设置仅保存在你自己的浏览器本地，清除站点数据即可一键清空。

## 🩺 免责声明

本项目仅为日常坐姿律动节奏辅助工具，**不构成任何医疗诊断、治疗或康复建议**。练习时请保持自然呼吸、放松臀腿与腹部；如存在孕产期特殊情况、术后恢复期、疼痛或任何不适，请立即停止并咨询专业医生或物理治疗师。

## 🗺️ Roadmap

- [ ] **多语言支持**：内置中 / 英界面切换，跟随浏览器语言自动识别。
- [ ] **自定义节奏方案导入导出**：支持通过 JSON 定义和分享个人阶段编排。
- [ ] **Apple Watch / 穿戴触觉联动**：探索更轻柔的腕部震动节拍提醒方案。
- [ ] **暗 / 亮主题切换**：补充柔和浅色主题以适配强光办公环境。
- [ ] **离线 Service Worker 缓存**：进一步提升无网络环境下的 PWA 启动体验。

---

## 🤝 贡献

欢迎提交 Issue 或 Pull Request！提交前请阅读简短的 [CONTRIBUTING.md](CONTRIBUTING.md)。变更记录见 [CHANGELOG.md](CHANGELOG.md)。

## 📄 协议

本项目基于 [MIT License](LICENSE) 开源。

## 🙏 致谢

感谢所有在久坐健康、节奏交互设计以及开源前端工具链方向提供灵感的项目与社区。
