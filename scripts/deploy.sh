#!/bin/bash

# 星座博客部署脚本
# 使用方法: ./scripts/deploy.sh [vercel|netlify|docker|cloudbase]

set -e

DEPLOY_TYPE=${1:-vercel}
PROJECT_NAME="constellation-blog"

echo "🚀 开始部署 $PROJECT_NAME 到 $DEPLOY_TYPE..."

# 检查 Node.js 版本
check_node_version() {
    NODE_VERSION=$(node --version | cut -d'v' -f2)
    REQUIRED_VERSION="18.0.0"
    
    if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
        echo "❌ Node.js 版本过低，需要 >= $REQUIRED_VERSION，当前版本: $NODE_VERSION"
        exit 1
    fi
    echo "✅ Node.js 版本检查通过: $NODE_VERSION"
}

# 安装依赖
install_dependencies() {
    echo "📦 安装依赖..."
    npm ci --production=false
    echo "✅ 依赖安装完成"
}

# 运行测试和检查
run_checks() {
    echo "🔍 运行代码检查..."
    npm run lint
    echo "✅ 代码检查通过"
    
    echo "🏗️ 构建项目..."
    npm run build
    echo "✅ 项目构建成功"
}

# Vercel 部署
deploy_vercel() {
    echo "🌐 部署到 Vercel..."
    
    if ! command -v vercel &> /dev/null; then
        echo "📦 安装 Vercel CLI..."
        npm install -g vercel
    fi
    
    vercel --prod
    echo "✅ Vercel 部署完成"
}

# Netlify 部署
deploy_netlify() {
    echo "🌐 部署到 Netlify..."
    
    if ! command -v netlify &> /dev/null; then
        echo "📦 安装 Netlify CLI..."
        npm install -g netlify-cli
    fi
    
    netlify deploy --prod --dir=.next
    echo "✅ Netlify 部署完成"
}

# Docker 部署
deploy_docker() {
    echo "🐳 Docker 部署..."
    
    # 构建镜像
    docker build -t $PROJECT_NAME:latest .
    
    # 停止旧容器
    docker stop $PROJECT_NAME 2>/dev/null || true
    docker rm $PROJECT_NAME 2>/dev/null || true
    
    # 启动新容器
    docker run -d \
        --name $PROJECT_NAME \
        -p 3000:3000 \
        --restart unless-stopped \
        $PROJECT_NAME:latest
    
    echo "✅ Docker 部署完成，访问 http://localhost:3000"
}

# CloudBase 部署
deploy_cloudbase() {
    echo "☁️ 部署到腾讯云 CloudBase..."
    
    if ! command -v tcb &> /dev/null; then
        echo "📦 安装 CloudBase CLI..."
        npm install -g @cloudbase/cli
    fi
    
    # 构建静态文件
    npm run build
    
    # 部署到静态托管
    tcb hosting deploy .next -e your-env-id
    
    echo "✅ CloudBase 部署完成"
}

# 主函数
main() {
    check_node_version
    install_dependencies
    run_checks
    
    case $DEPLOY_TYPE in
        vercel)
            deploy_vercel
            ;;
        netlify)
            deploy_netlify
            ;;
        docker)
            deploy_docker
            ;;
        cloudbase)
            deploy_cloudbase
            ;;
        *)
            echo "❌ 不支持的部署类型: $DEPLOY_TYPE"
            echo "支持的类型: vercel, netlify, docker, cloudbase"
            exit 1
            ;;
    esac
    
    echo "🎉 部署完成！"
}

main