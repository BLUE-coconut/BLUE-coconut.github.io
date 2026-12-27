# Blue AI应用思考笔记的站内排版

## 新文章沿用统一模板

1. 从 `categories.ts` 选择分类，保留原有分类和文章的 URL。新增分类时填写分类元数据及兼容色值，博客页仍统一使用品牌蓝。
2. 把正文存为 `src/blogs/<目录>/<文章 id>.html`。使用三端发布稿时，取 `网站.html` 中 `#copy` 的子元素，去掉内联样式，保留文字、语义标签、链接、标题锚点和图像说明。刊头、主标题、目录、栏目和翻页由站点生成。
3. 把原图放在 `public/images/blog/<文章 id>/`，正文使用以 `/images/blog/` 开头的路径。写入实际宽高，减少图片加载后目录定位偏移。列表题图用独立的 `coverImage`，不插入正文。
4. 在 `index.ts` 的 `posts` 中注册文章。`htmlPath` 相对当前目录，须与文件位置完全一致。首页按 `updateTime` 倒序，第一篇显示为头条。
5. 运行 `npm run dev`，检查 `/blog`、`/blog/llm-agent` 和 `/blog/llm-agent/skydive` 等实际路由。发布前运行 `npm run test:unit -- --run` 和 `npm run build`。

## 分类、栏目和关键词分别维护

以 Skydive 为例，以下字段各有用途。

| 字段 | 示例 | 用途 |
| --- | --- | --- |
| `categoryId` | `llm-agent` | 分类导航、文章网址和上下篇 |
| `column` | `Human-AI Interaction` | 列表和正文左下角的栏目标签。省略时显示分类名称 |
| `tags` | `['GUI Agent', '人机交互']` | 与标题、摘要、栏目一起参与搜索 |
| `issue` | `'01'` | 刊号，可省略 |
| `highlight` | `'Skydive'` | 标题中出现一次的重点词。此前文字单独一行，该词使用蓝色斜体 |
| `illustration` | `0` | 旧文列表使用的插图编号，按四列三行从 0 开始。新文章有独立题图时省略 |

`id`、`categoryId`、`title`、`description`、`updateTime` 和 `htmlPath` 为必填项。`updateTime` 使用 `YYYY-MM-DD`，`readTime` 例如 `8 min`。完整示例见 `index.ts` 的 `skydive` 条目。

## 正文只保留内容和层级

```html
<!doctype html>
<html lang="zh-CN">
<head><meta charset="utf-8"><title>文章标题</title></head>
<body>
  <p class="drop">开篇段落。</p>
  <h2 id="section-01"><span class="number">01</span>　章节标题</h2>
  <p>正文段落。</p>
  <h3 id="topic">小节标题</h3>
  <p class="accent">重点段落。</p>
</body>
</html>
```

- 每个 `h2` 和 `h3` 使用唯一的英文数字锚点，可带连字符。小节已用 `h3 .number` 编号时，正文和目录保留“一、”等中文章号。其他稿件沿用原有的数字章号转换规则。已有链接继续使用原锚点。
- `useBlogPost.ts` 读取受信任的本地 HTML 并提取正文与目录。不要写脚本、事件属性、Vue 表达式或正文内的样式表。
- 站点只读取 `body`。旧文的 `head` 样式仅供独立打开旧文件时使用。独立分享请使用发布工作流导出的 `网站.html`。
- 刊头位于 `src/components/Layout/AppHeader.vue`。博客纸色、字体和栏目标签在 `src/styles/blog.css`，正文在 `src/blogs/styles/content.css`。列表、标题和文章布局在 `src/views/blog/` 及其 `components/` 中。
