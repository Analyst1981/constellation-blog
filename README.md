# 🌟 星座博客 - Constellation Blog

一个现代化的星座主题博客网站，基于 Next.js 15 + React 19 + TypeScript 构建，提供十二星座详细信息、每日运势和星座配对等功能。

![星座博客预览](https://via.placeholder.com/800x400/7C3AED/FFFFFF?text=星座博客)

## ✨ 特性

- 🎨 **现代化设计** - 星空主题，玻璃拟态风格
- 📱 **响应式布局** - 完美适配桌面端和移动端
- ⚡ **高性能** - Next.js 15 + React 19，极速加载
- 🔍 **SEO 优化** - 完整的 SEO 配置和结构化数据
- 🌙 **星座功能** - 十二星座详情、运势、配对分析
- 🎭 **动画效果** - 流畅的交互动画和视觉效果
- 🛡️ **类型安全** - 完整的 TypeScript 支持
- 🚀 **多种部署** - 支持 Vercel、Netlify、Docker 等

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 8.0.0

### 安装和运行

```bash
# 克隆项目
git clone https://github.com/your-username/constellation-blog.git
cd constellation-blog

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 📁 项目结构

```
constellation-blog/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 首页
│   │   ├── globals.css        # 全局样式
│   │   ├── api/               # API 路由
│   │   ├── constellation/     # 星座详情页
│   │   ├── constellations/    # 星座列表页
│   │   ├── daily/             # 每日运势页
│   │   └── about/             # 关于页面
│   ├── components/            # React 组件
│   │   ├── ui/               # 基础 UI 组件
│   │   ├── navigation.tsx    # 导航组件
│   │   ├── constellation-card.tsx
│   │   └── ...
│   └── lib/                  # 工具函数和数据
│       ├── constellation-data.ts
│       └── utils.ts
├── public/                   # 静态资源
├── scripts/                  # 部署脚本
└── 配置文件
```

## 🎨 技术栈

- **框架**: Next.js 15.4.5
- **UI 库**: React 19.1.0
- **语言**: TypeScript 5.9.2
- **样式**: Tailwind CSS 4.1.13
- **组件**: Radix UI
- **图标**: Lucide React
- **部署**: Vercel / Netlify / Docker

## 🌟 功能特性

### 星座功能
- 📊 十二星座详细信息
- 🔮 每日运势更新
- 💕 星座配对分析
- 🎯 性格特点解析
- 🍀 幸运数字和颜色

### 用户体验
- 🎭 流畅的页面动画
- 🌙 星空背景效果
- 💎 玻璃拟态设计
- 📱 移动端优化
- ⚡ 快速加载

### 技术特性
- 🔍 完整 SEO 优化
- 🛡️ 类型安全
- 📊 性能监控
- 🔧 健康检查 API
- 🚀 多种部署方案

## 📱 页面展示

### 首页
- 星空主题英雄区域
- 星座网格展示
- 特色功能介绍

### 星座列表页
- 十二星座卡片展示
- 筛选和搜索功能
- 响应式网格布局

### 星座详情页
- 详细星座信息
- 性格特点分析
- 配对建议

### 每日运势页
- 实时运势更新
- 幸运提示
- 个性化建议

## 🚀 部署指南

### Vercel 部署 (推荐)
```bash
npm install -g vercel
vercel --prod
```

### Netlify 部署
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=.next
```

### Docker 部署
```bash
docker build -t constellation-blog .
docker run -p 3000:3000 constellation-blog
```

详细部署指南请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🔧 开发

### 可用脚本

```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 启动生产服务器
npm run lint         # 代码检查
npm run type-check   # 类型检查
npm run test         # 运行测试
```

### 环境配置

复制 `.env.example` 为 `.env.local` 并配置环境变量：

```bash
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=星座博客
NODE_ENV=development
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Radix UI](https://www.radix-ui.com/) - 无障碍组件库
- [Lucide](https://lucide.dev/) - 图标库

## 📞 联系方式

- 项目链接: [https://github.com/your-username/constellation-blog](https://github.com/your-username/constellation-blog)
- 演示地址: [https://constellation-blog.vercel.app](https://constellation-blog.vercel.app)

---

⭐ 如果这个项目对您有帮助，请给它一个星标！