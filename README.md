
# AeroPur 独立站导出指南

这个项目是一个基于 React + Tailwind CSS + Gemini AI 的高性能空气净化器落地页。

## 本地运行步骤

1. **环境准备**: 确保电脑已安装 [Node.js](https://nodejs.org/)。
2. **下载代码**: 将所有项目文件下载到本地文件夹。
3. **安装依赖**:
   ```bash
   npm install
   ```
4. **配置 API Key**:
   在项目根目录创建 `.env` 文件：
   ```env
   VITE_GEMINI_API_KEY=你的_GEMINI_API_KEY
   ```
   并在 `AIChat.tsx` 中将 `process.env.API_KEY` 更改为 `import.meta.env.VITE_GEMINI_API_KEY`。
5. **启动开发服务器**:
   ```bash
   npm run dev
   ```
6. **打包生产版本**:
   ```bash
   npm run build
   ```

## 部署建议
- **静态托管**: 将生成的 `dist` 目录上传至 Vercel、Netlify 或自己的云服务器（Nginx）。
- **图片建议**: 目前图片使用的是 Picsum 占位图，正式上线前请替换为你的产品真实渲染图。
