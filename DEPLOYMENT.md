# 🚀 星座博客部署指南

## 项目概述
星座博客是一个基于 Next.js 15 + React 19 + TypeScript 的现代化星座主题网站，具有响应式设计、SEO优化和多种部署选项。

## 📋 部署前检查清单

### 系统要求
- ✅ Node.js >= 18.0.0 (当前: v22.16.0)
- ✅ npm >= 8.0.0 (当前: v10.9.2)
- ✅ Git (用于版本控制)

### 项目状态
- ✅ 依赖安装完成
- ✅ TypeScript 类型检查通过
- ✅ ESLint 代码检查通过
- ✅ 项目构建成功
- ✅ 开发服务器运行正常
- ✅ 健康检查 API 可用

## 🌐 部署方案

### 方案一：Vercel 部署 (推荐)

**优势**：
- 零配置部署
- 全球 CDN 加速
- 自动 HTTPS
- 分支预览功能
- 免费额度充足

**部署步骤**：
```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署项目
vercel --prod

# 或使用 npm 脚本
npm run deploy:vercel
```

**环境变量配置**：
```bash
# 在 Vercel 控制台设置
NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
NODE_ENV=production
```

### 方案二：Netlify 部署

**优势**：
- 静态站点优化
- 表单处理功能
- 分支部署
- 边缘函数支持

**部署步骤**：
```bash
# 1. 安装 Netlify CLI
npm install -g netlify-cli

# 2. 登录 Netlify
netlify login

# 3. 构建并部署
npm run build
netlify deploy --prod --dir=.next

# 或使用 npm 脚本
npm run deploy:netlify
```

**netlify.toml 配置**：
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 方案三：Docker 部署

**优势**：
- 环境一致性
- 容器化部署
- 易于扩展
- 支持多平台

**部署步骤**：
```bash
# 1. 构建 Docker 镜像
docker build -t constellation-blog:latest .

# 2. 运行容器
docker run -d \
  --name constellation-blog \
  -p 3000:3000 \
  --restart unless-stopped \
  constellation-blog:latest

# 3. 使用 Docker Compose (推荐)
docker-compose up -d

# 或使用 npm 脚本
npm run deploy:docker
```

### 方案四：腾讯云 CloudBase

**优势**：
- 国内访问速度快
- 一站式云服务
- 静态托管 + 云函数
- 中文支持完善

**部署步骤**：
```bash
# 1. 安装 CloudBase CLI
npm install -g @cloudbase/cli

# 2. 登录 CloudBase
tcb login

# 3. 初始化项目
tcb init

# 4. 部署静态资源
npm run build
tcb hosting deploy .next -e your-env-id
```

## 🔧 环境配置

### 环境变量设置
复制 `.env.example` 为 `.env.local` 并配置：

```bash
# 基础配置
NEXT_PUBLIC_BASE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME=星座博客
NODE_ENV=production

# 可选配置
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
REDIS_URL=redis://localhost:6379
```

### 域名配置
1. 购买域名
2. 配置 DNS 解析
3. 设置 SSL 证书
4. 更新环境变量中的域名

## 📊 性能优化

### 已实现的优化
- ✅ 图片优化 (WebP/AVIF)
- ✅ 代码分割
- ✅ 静态生成
- ✅ CSS 优化
- ✅ 包导入优化
- ✅ 缓存策略

### 监控和分析
```bash
# 构建分析
npm run build:analyze

# 健康检查
curl http://your-domain.com/api/health

# 性能测试
npm run lighthouse
```

## 🛡️ 安全配置

### 已实现的安全措施
- ✅ 安全头设置
- ✅ HTTPS 强制
- ✅ XSS 防护
- ✅ CSRF 保护
- ✅ 内容安全策略

### SSL 证书
- Vercel/Netlify: 自动配置
- 自托管: 使用 Let's Encrypt

## 🔍 SEO 优化

### 已实现的 SEO 功能
- ✅ 网站地图 (`/sitemap.xml`)
- ✅ Robots.txt (`/robots.txt`)
- ✅ 结构化数据
- ✅ Open Graph 标签
- ✅ 语义化 HTML

## 📈 监控和维护

### 健康检查
```bash
# API 健康检查
GET /api/health

# 响应示例
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0",
  "uptime": 3600,
  "memory": {
    "used": 45,
    "total": 128
  }
}
```

### 日志监控
- 使用 Vercel Analytics
- 配置错误追踪
- 设置性能监控

## 🚨 故障排除

### 常见问题

**构建失败**：
```bash
# 清理缓存
npm run clean
npm install
npm run build
```

**类型错误**：
```bash
# 类型检查
npm run type-check
```

**端口占用**：
```bash
# 查找占用进程
netstat -ano | findstr :3000
# 终止进程
taskkill /PID <PID> /F
```

## 📞 技术支持

如遇到部署问题，请检查：
1. Node.js 版本是否符合要求
2. 环境变量是否正确配置
3. 网络连接是否正常
4. 域名解析是否生效

## 🎉 部署完成检查

部署完成后，请验证以下功能：
- [ ] 首页正常加载
- [ ] 星座列表页面工作正常
- [ ] 星座详情页面可访问
- [ ] 每日运势功能正常
- [ ] 响应式设计在移动端正常
- [ ] SEO 元数据正确显示
- [ ] 健康检查 API 返回正常

---

**祝您部署顺利！** 🌟