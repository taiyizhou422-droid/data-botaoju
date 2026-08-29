# 得壹数科 · 商业空间数据与决策服务平台 (data.botaoju.com)

> **得壹数字科技**：真实世界数据、现场核验与 AI 辅助的商业决策机构。
> **核心品牌主张**：商业空间，不靠感觉做决策。

## 🌐 访问地址
- 生产环境主域名：👉 [https://data.botaoju.com](https://data.botaoju.com)
- Cloudflare 边缘托管：Cloudflare Workers + Static Assets

## 📦 项目架构
- `public/index.html`：得壹数科 V2.0 官方高保真响应式平台
- `src/index.js`：Cloudflare Edge 路由与高性能缓存策略
- `wrangler.jsonc`：Cloudflare 资源绑定与自定义域名 `data.botaoju.com`
