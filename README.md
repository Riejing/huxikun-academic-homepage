# 个人学术主页（中英双语 · 纯静态）

一个参考学术个人主页信息架构、但完全原创实现的轻量静态网站：**HTML + CSS + 原生 JavaScript**，无框架、无构建步骤、无外部字体与 CDN 依赖，可直接部署到 GitHub Pages 项目仓库。

> ⚠️ **演示内容声明**
> 当前站点中的“hxk / 电子科学学院”、论文、新闻、课程、链接、邮箱（`hxk@example.edu`）与配图均为**虚构示例**，仅用于展示版式与功能。正式公开前请按本文档替换为你的真实资料，并把 `assets/js/data.js` 中的 `meta.demo` 设为 `false`。

- **仓库**：<https://github.com/Riejing/huxikun-academic-homepage>
- **预期访问地址**：<https://riejing.github.io/huxikun-academic-homepage/>
- **示例人物设定**：`hxk`，电子科学学院副教授（Associate Professor, School of Electronic Science），主要研究方向为自动目标识别（Automatic Target Recognition, ATR）。

---

## 1. 已实现的功能

- **中英双语**：中文页面在根目录，英文页面在 `/en/`，导航栏一键切换并停留在当前页面的对应语言版本。
- **六个页面**：首页、研究、论文、教学、新闻、联系，中英文各一套，另有 404 页面。
- **视觉与主题**：参考站同款克制学术风；支持亮色 / 暗色 / 跟随系统三种主题，选择保存在浏览器 `localStorage`（键名 `academic-theme`）。
- **站内搜索**：点击导航栏搜索按钮或按 `Ctrl + K`（macOS 为 `⌘ + K`），可搜索页面、研究方向、论文、新闻与课程；支持方向键、Enter 与 Esc。
- **论文管理**：按研究主题、年份筛选；展开 / 复制 BibTeX；支持 `?pub=论文id` 深链定位（例如 `publications/?pub=hxk2026-fusion`）。
- **联系表单**：填写后调用访客本机的邮件客户端（`mailto:`），不经过任何后端，也不存储数据。
- **响应式与无障碍**：手机 / 平板 / 桌面适配，移动端汉堡菜单，跳转正文链接、键盘焦点样式、语义化标签、`prefers-reduced-motion` 支持。
- **SEO 基础**：每页独立标题与描述、Open Graph / Twitter Card、`hreflang` 双语互链、JSON-LD（首页）、`sitemap.xml`、`robots.txt`。
- **零外部请求**：字体使用系统字体栈，图标为内联 SVG，图片全部本地化，国内访问无 CDN 障碍。

---

## 2. 本地预览

站内页面链接使用目录形式（如 `research/`），**建议通过本地 HTTP 服务预览**，不要直接双击 HTML 文件：

```powershell
cd "D:\atr_project\个人简历网站"
python -m http.server 8000
```

然后打开：

- 中文首页：<http://localhost:8000/>
- 英文首页：<http://localhost:8000/en/>
- 论文页：<http://localhost:8000/publications/>

也可以使用 VS Code 的 Live Server 插件。停止服务按 `Ctrl + C`。

---

## 3. 目录结构

```text
个人简历网站/
├─ index.html                  # 中文首页
├─ research/index.html         # 中文研究页
├─ publications/index.html     # 中文论文页
├─ teaching/index.html         # 中文教学页
├─ news/index.html             # 中文新闻页
├─ contact/index.html          # 中文联系页
├─ en/                         # 对应英文页面（结构相同）
│  ├─ index.html
│  ├─ research/index.html
│  ├─ publications/index.html
│  ├─ teaching/index.html
│  ├─ news/index.html
│  └─ contact/index.html
├─ 404.html                    # 404 页面（内联样式，自动适配项目子路径）
├─ assets/
│  ├─ css/style.css            # 全部样式与设计变量
│  ├─ js/
│  │  ├─ theme.js              # 首屏主题初始化（防止闪烁）
│  │  ├─ data.js               # ★ 全部可复用双语内容（个人资料、论文、新闻、课程等）
│  │  ├─ app.js                # 列表渲染、筛选、搜索、BibTeX、复制、表单
│  │  └─ main.js               # 导航、主题切换、进度条、返回顶部、首屏动效
│  ├─ img/                     # 头像占位图、ATR 研究配图、分享封面、favicon
│  └─ files/                   # 预留给 PDF 简历、附件等
├─ robots.txt
├─ sitemap.xml
├─ .nojekyll                   # 告诉 GitHub Pages 不要用 Jekyll 处理
└─ README.md
```

---

## 4. 替换为你的真实内容

### 4.1 先关闭“演示模式”

打开 `assets/js/data.js`，找到最上方的：

```js
meta: {
  demo: true,
  ...
}
```

改成 `demo: false` 后：

- 顶部“演示站点”提示条不再显示；
- 首页头像上的“示例头像 · 请替换”标签隐藏；
- 论文页底部的演示条目说明隐藏。

提示条关闭状态会记录在浏览器 `localStorage` 中；如果关闭演示模式后仍看到提示条，请清除站点数据或换一个无痕窗口。

### 4.2 在 `assets/js/data.js` 中修改结构化内容

所有需要重复展示或经常增删的内容都在这个文件里，每条文字都包含 `zh`（中文）和 `en`（英文）两个字段：

| 数据项 | 用途 |
|---|---|
| `profile` | 姓名、头衔、学院、标语、简介、邮箱、办公室、办公时间、研究兴趣 |
| `socials` | 首页与联系页的社交 / 学术主页链接；`email` 项会自动使用 `profile.email` |
| `research` | 三个研究方向：多源感知与目标特性、智能识别与场景理解、轻量化部署与系统评测 |
| `vision` | 研究页底部的研究愿景与三个原则 |
| `publications` | 论文条目：标题、作者、期刊、年份、卷页、主题、DOI / PDF / 代码链接、BibTeX、是否精选、属于哪个研究方向 |
| `news` | 新闻动态：日期、标签（`paper` / `talk` / `award` / `service` / `team`）、正文、链接 |
| `teaching.courses` | 课程：编号、层次、标题、简介、角色、学期、标签 |
| `teaching.lectures` | 讲座与工作坊 |
| `pages` | 各页面在站内搜索中显示的标题与描述 |
| `ui` | 搜索、主题切换、复制提示、新闻标签等界面文案 |

当前三个研究方向的 `id`：

| `id` | 中文方向 | 英文方向 |
|---|---|---|
| `multisource-target` | 多源感知与目标特性 | Multi-source Sensing and Target Characteristics |
| `intelligent-recognition` | 智能识别与场景理解 | Intelligent Recognition and Scene Understanding |
| `deployment-evaluation` | 轻量化部署与系统评测 | Lightweight Deployment and System Evaluation |

**新增一篇论文**时，在 `publications` 数组里加入一个对象（字段可参考现有条目）：

```js
{
  id: "hxk2027keyword",               // 唯一英文 id，用于锚点与搜索深链
  badge: "IEEE TGRS",                 // 论文列表左侧的短徽标
  title: { zh: "中文标题", en: "English title" },
  authors: [
    { name: { zh: "hxk", en: "hxk" }, self: true }, // self: true 会加粗显示
    { name: { zh: "合作者", en: "Coauthor" } }
  ],
  venue: { zh: "Journal Name", en: "Journal Name" },
  year: 2027,
  month: { zh: "3 月", en: "Mar" },
  volume: "12",
  pages: "100–112",
  topics: ["multisource-target"],     // 可填 1–3 个研究方向 id
  doi: "https://doi.org/...",
  pdf: "https://...",                 // 可留空 ""
  code: "https://github.com/...",     // 可留空 ""
  featured: true,                     // 是否出现在首页“代表性论文”（首页取最新的 4 篇）
  selectedIn: ["multisource-target"], // 出现在哪个研究方向下的“代表性论文”（每方向取前 2 篇）
  bibtex: `@article{hxk2027keyword,
  title   = {English title},
  author  = {hxk and Coauthor},
  journal = {Journal Name},
  year    = {2027},
  doi     = {10.xxxx/xxxxx}
}`
}
```

- 论文列表按 `year` 倒序排列；主题筛选按钮来自 `research` 数组的 `id`。
- 首页精选论文：`featured: true` 中最新 4 篇；研究方向代表论文：`selectedIn` 包含对应主题 id 的前 2 篇。
- 论文页的“年份”下拉选项、顶部统计数字（论文数、年份跨度、提供代码链接的篇数）都会根据 `publications` 自动生成与更新，无需手动改 HTML。

**新增一条新闻**：

```js
{
  id: "news-2027-01",
  date: "2027-01-15",
  tag: "paper", // paper | talk | award | service | team
  text: { zh: "中文内容", en: "English text" },
  link: "https://..." // 没有链接就写 ""
}
```

**新增课程 / 讲座**：在 `teaching.courses` / `teaching.lectures` 中追加对象即可，字段参考现有条目。

### 4.3 修改页面中的叙述性文字

以下内容直接写在 HTML 里（中英文各一份），用编辑器全局替换或逐段修改：

- 首页：按钮文字、各区块标题与引导语、底部联系区（`index.html`、`en/index.html`）。
- 研究页：研究总述、四步流程图（`research/index.html`、`en/research/index.html`）。
- 教学页：教学理念、学生指导说明与清单（`teaching/index.html`、`en/teaching/index.html`）。
- 联系页：联系说明、表单文案、三个“可以聊些什么”卡片（`contact/index.html`、`en/contact/index.html`）。
- 各页 `<head>` 中的 `<title>`、`meta description`、`og:title` 等。

以下内容由 `data.js` 在浏览器中**自动同步**到页面（HTML 中保留了一份初始内容，作为无 JavaScript 时的后备展示，无需手动维护）：

- 首页的姓名、头衔、标语、学院、个人简介、研究兴趣与三个研究方向卡片；
- 研究页的三个研究方向（关键问题、方法、尺度、关键词、配图、图注、代表论文）与研究愿景；
- 论文页的统计数字、年份下拉选项与论文列表；
- 教学页的课程与讲座列表、新闻页的时间线；
- 联系页的邮箱、学院、办公地址、办公时间，以及页头 / 页脚的姓名、缩写标识与邮箱。

因此，只改 `data.js` 中的 `profile` 就能同步更新首页主体、联系信息和页头页脚姓名；但各页 `<title>`、`meta description` 与社交分享标题仍在 HTML 中，**如果改了姓名或头衔，请同时更新这些标签**。`data.js` 的 `pages` 只影响站内搜索的标题与描述，不会自动改 HTML 标题。

> 小技巧：在 VS Code 中按 `Ctrl + Shift + F` 搜索 `hxk` 或“电子科学学院”，可以快速找全需要替换的位置。

### 4.4 替换图片

图片都在 `assets/img/`：

| 文件 | 位置 | 建议 |
|---|---|---|
| `portrait-placeholder.svg` | 首页头像 | 换成你的照片（建议 4:5 竖图，800×1000 以上），可另存为 `portrait.jpg`，然后修改 `index.html` 与 `en/index.html` 中头像的 `src` 与 `alt` |
| `research-multisource.svg` | 研究页方向 01 配图（多源感知） | 换成你的论文图 / 方法示意图，建议 3:2，1200×800 左右；同步修改 `data.js` 中 `research[0].figure` 的文件名、alt 与图注 |
| `research-recognition.svg` | 研究页方向 02 配图（智能识别） | 同上（`research[1].figure`） |
| `research-deployment.svg` | 研究页方向 03 配图（部署评测） | 同上（`research[2].figure`） |
| `og-cover.png` | 社交分享封面 | 建议 1200×630，可换成你的姓名、头衔与照片 |
| `favicon.svg` | 浏览器标签图标 | 当前为字母 `H`，可替换为你的缩写或标志 |

如果图片文件名不变，直接覆盖同名文件即可；若扩展名变化（如 `.svg` → `.jpg`），请记得修改 HTML / `data.js` 中的引用路径。

### 4.5 网址与示例链接

全站 `canonical`、`hreflang`、Open Graph、`sitemap.xml`、`robots.txt` 已经统一使用真实地址：

```text
https://riejing.github.io/huxikun-academic-homepage/
```

- 如果以后绑定自定义域名，请把全站上述地址全局替换为新域名（涉及 `.html`、`sitemap.xml`、`robots.txt`）。
- 站内导航与静态资源全部使用**相对路径**，在项目子路径下无需修改。
- `data.js` 中的 `socials`、`publications` 里的 `doi` / `pdf` / `code`、`news` 里的 `link` 目前仍为 `example.org` 示例链接，正式上线前请替换为真实地址；没有的链接可以删掉对应字段或设为空字符串。

---

## 5. 部署到 GitHub Pages（项目仓库）

- **仓库**：<https://github.com/Riejing/huxikun-academic-homepage>
- **Pages 地址**：<https://riejing.github.io/huxikun-academic-homepage/>

### 5.1 本地仓库与远程

本地目录已初始化为 Git 仓库（`main` 分支），并关联远程 `origin`：

```text
origin  https://github.com/Riejing/huxikun-academic-homepage.git
```

如果需要在另一台电脑或重新初始化，可执行：

```powershell
cd "D:\atr_project\个人简历网站"
git init -b main
git add .
git commit -m "Initial commit: hxk academic homepage"
git remote add origin https://github.com/Riejing/huxikun-academic-homepage.git
git push -u origin main
```

> GitHub Pages 免费账户要求仓库为 **Public**（公开）；如果仓库设为 Private，需要 GitHub Pro 等付费方案才能开启 Pages。

### 5.2 开启 Pages

1. 打开仓库页面 → **Settings** → **Pages**。
2. **Build and deployment → Source** 选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待 1–3 分钟，页面顶部会出现访问地址；打开 <https://riejing.github.io/huxikun-academic-homepage/> 即可。

仓库根目录已包含 `.nojekyll`，GitHub Pages 会按纯静态文件原样发布，不需要 Jekyll 构建。

### 5.3 后续更新

每次修改内容后：

```powershell
git add .
git commit -m "Update publications"
git push
```

GitHub Pages 会自动重新发布，通常 1–2 分钟生效。若浏览器看到旧内容，按 `Ctrl + F5` 强制刷新。

### 5.4 绑定自定义域名（可选）

如果以后买了域名（例如 `hxk.example.com`）：

1. 在仓库 **Settings → Pages → Custom domain** 填入域名并保存（会在仓库生成 `CNAME` 文件）。
2. 到域名服务商处添加 DNS 记录：
   - 根域名 `A` 记录指向 GitHub Pages 的四个 IP：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`；
   - 或 `www` 子域名 `CNAME` 指向 `riejing.github.io`。
3. 等待 DNS 生效后，在 Pages 设置中勾选 **Enforce HTTPS**。
4. 把全站的 `https://riejing.github.io/huxikun-academic-homepage/` 替换为自定义域名地址。

---

## 6. 替换清单（上线前逐项确认）

- [ ] `assets/js/data.js` 中 `meta.demo` 改为 `false`
- [ ] 替换真实姓名、头衔、学院、简介、邮箱、办公室、办公时间
- [ ] 替换头像 `assets/img/portrait-placeholder.svg` 及首页 `<img>` 的 `src` / `alt`
- [ ] 替换三个 ATR 研究方向的文字、配图与图注
- [ ] 替换论文列表、BibTeX、DOI / PDF / 代码链接
- [ ] 替换新闻、课程、讲座内容
- [ ] 替换 `socials` 中的 Google Scholar、ORCID、GitHub、LinkedIn 链接
- [ ] 替换 `og-cover.png`、`favicon.svg`
- [ ] 如绑定自定义域名，全局替换 `https://riejing.github.io/huxikun-academic-homepage/`
- [ ] 本地 `python -m http.server 8000` 预览中文与英文所有页面、手机尺寸与暗色模式
- [ ] 推送到 GitHub 并开启 Pages，线上复查

---

## 7. 维护与扩展说明

- **没有构建步骤**：修改保存后刷新浏览器即可；不需要 `npm install`，也不需要安装 Ruby / Jekyll。
- **主题色**：在 `assets/css/style.css` 顶部的 `:root` 与 `html[data-theme="dark"]` 中修改 `--accent` 等变量即可换色。
- **增删导航页面**：导航在 `assets/js/data.js` 的 `pages` 中定义，同时需要修改每个 HTML 页面中的 `<nav>`、`<footer>` 链接，以及 `assets/js/app.js` 中的 `NAV_KEYS`（如需新增页面）。
- **搜索**：搜索索引在浏览器端由 `data.js` 与 `pages` 自动生成，新增论文、新闻、课程后无需额外配置；中文搜索按子串匹配，英文按空格分词。
- **联系表单**：没有后端，提交时调用访客默认邮件客户端。如果希望访客在网页内直接提交，可后续接入 Formspree、Getform 等服务，或改为纯邮箱链接。
- **隐私**：本站不使用 Cookie、统计脚本、第三方字体或跟踪像素；主题与提示条关闭状态只保存在访客本地浏览器中。
- **浏览器支持**：面向现代浏览器（Chrome / Edge / Firefox / Safari 近两年版本）。IE 不支持。

---

## 8. 版权与素材说明

- 页面结构、样式与脚本均为原创实现，仅参考了公开个人主页的信息组织方式，未复制参考站的文字、图片、校徽或品牌标识。
- 当前示例人物、论文、新闻、课程与链接均为虚构演示内容，不代表任何真实个人或机构。
- 字体使用系统字体栈（Georgia、Palatino、PingFang SC、Microsoft YaHei 等），不随站点分发第三方字体文件。
- 你可以自由修改并用于自己的个人主页。
