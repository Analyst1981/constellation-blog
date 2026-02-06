"use client"

import { Navigation } from "@/components/navigation"
import { ConstellationCard } from "@/components/constellation-card"
import { constellations } from "@/lib/constellation-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [visibleCards, setVisibleCards] = useState(4)

  useEffect(() => {
    setMounted(true)
    
    // 检测屏幕尺寸来调整显示的卡片数量
    const updateVisibleCards = () => {
      if (window.innerWidth >= 1280) {
        setVisibleCards(8) // xl: 4 columns
      } else if (window.innerWidth >= 1024) {
        setVisibleCards(6) // lg: 3 columns
      } else if (window.innerWidth >= 768) {
        setVisibleCards(4) // md: 2 columns
      } else {
        setVisibleCards(4) // sm: 1 column
      }
    }

    updateVisibleCards()
    window.addEventListener('resize', updateVisibleCards)
    
    return () => window.removeEventListener('resize', updateVisibleCards)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950">
        <Navigation />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="loading-shimmer w-32 h-32 rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950">
      <Navigation />
      
      {/* 英雄区域 - 星空主题 */}
      <section className="relative overflow-hidden starry-background text-white min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-indigo-600/20 to-blue-600/20"></div>
        <div className="absolute inset-0 aurora-effect opacity-20"></div>
        
        <div className="relative container mx-auto px-4 py-20 text-center z-10">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <div className="hero-badge mb-8 animate-float">
                <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium">✨ 探索宇宙奥秘</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 responsive-heading leading-tight">
                <span className="bg-gradient-to-r from-violet-200 via-indigo-200 to-blue-200 bg-clip-text text-transparent block">
                  探索星座的
                </span>
                <span className="bg-gradient-to-r from-blue-200 via-violet-200 to-indigo-200 bg-clip-text text-transparent block mt-2">
                  神秘世界
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl mb-12 text-slate-300 max-w-3xl mx-auto leading-relaxed responsive-text">
                深入了解十二星座的性格特点、运势分析和星座配对，发现属于您的宇宙密码
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center max-w-md sm:max-w-none mx-auto">
              <Button 
                asChild 
                size="lg" 
                className="w-full sm:w-auto btn-primary px-8 py-6 text-base sm:text-lg font-semibold min-h-[3rem]"
              >
                <Link href="/constellations">✨ 查看所有星座</Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto btn-secondary px-8 py-6 text-base sm:text-lg font-semibold min-h-[3rem]"
                asChild
              >
                <Link href="/daily">🔮 今日运势</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* 装饰性星座图标和星星 - 响应式定位 */}
        <div className="absolute top-24 sm:top-20 left-4 sm:left-10 text-2xl sm:text-4xl animate-pulse opacity-30">♈</div>
        <div className="absolute top-32 sm:top-40 right-4 sm:right-20 text-xl sm:text-3xl animate-pulse opacity-20 delay-1000">♉</div>
        <div className="absolute bottom-32 sm:bottom-40 left-4 sm:left-20 text-3xl sm:text-5xl animate-pulse opacity-25 delay-2000">♊</div>
        <div className="absolute bottom-16 sm:bottom-20 right-8 sm:right-40 text-2xl sm:text-4xl animate-pulse opacity-30 delay-500">♋</div>
        
        {/* 星星装饰 - 响应式 */}
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-twinkle"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white rounded-full animate-twinkle delay-300"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1 sm:w-1.5 h-1 sm:h-1.5 bg-white rounded-full animate-twinkle delay-700"></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-white rounded-full animate-twinkle delay-500"></div>
      </section>

      {/* 星座网格 - 优化响应式布局 */}
      <section className="container mx-auto px-4 py-16 sm:py-24 relative">
        <div className="text-center mb-12 sm:mb-16">
          <div className="hero-badge mb-6">
            <span className="w-2 h-2 bg-violet-400 rounded-full"></span>
            <span className="text-sm font-medium text-slate-200">十二星座</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gradient responsive-subheading">
            星座宇宙
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto responsive-text leading-relaxed">
            每个星座都有其独特的能量和特质，探索它们之间的神秘联系
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {constellations.slice(0, visibleCards).map((constellation, index) => (
            <div 
              key={constellation.id} 
              className="card-hover-effect gpu-accelerated"
              style={{ 
                animationDelay: `${index * 100}ms`,
                opacity: 0,
                animation: `fadeInUp 0.6s ease-out ${index * 100}ms forwards`
              }}
            >
              <ConstellationCard constellation={constellation} />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 sm:mt-16">
          <Button 
            variant="outline" 
            size="lg"
            className="btn-secondary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg"
            asChild
          >
            <Link href="/constellations">✨ 探索更多星座详情</Link>
          </Button>
        </div>
      </section>

      {/* 特色功能 - 优化移动端布局 */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-violet-900/20 to-slate-900"></div>
        <div className="absolute inset-0 starry-background opacity-20"></div>
        
        <div className="relative container mx-auto px-4 z-10">
          <div className="text-center mb-12 sm:mb-16">
            <div className="hero-badge mb-6">
              <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
              <span className="text-sm font-medium text-slate-200">特色功能</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gradient responsive-subheading">
              探索无限可能
            </h2>
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto responsive-text leading-relaxed">
              为您提供专业、准确、有趣的星座资讯和个性化建议
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: "🔮",
                title: "详细星座分析",
                description: "深入了解每个星座的性格特点、优缺点和发展方向，发现内在潜能",
                gradient: "from-violet-600 to-indigo-600",
                colors: ["violet-400", "indigo-400", "blue-400"]
              },
              {
                icon: "💫",
                title: "星座配对指南", 
                description: "了解不同星座之间的相性和关系发展潜力，找到最佳匹配",
                gradient: "from-indigo-600 to-blue-600",
                colors: ["indigo-400", "blue-400", "sky-400"]
              },
              {
                icon: "📅",
                title: "每日运势更新",
                description: "及时获取最新的星座运势和幸运提示，把握每一天的机遇",
                gradient: "from-blue-600 to-sky-600", 
                colors: ["blue-400", "sky-400", "cyan-400"]
              }
            ].map((feature, index) => (
              <div 
                key={feature.title}
                className="group text-center p-6 sm:p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-violet-500/10 hover:border-violet-500/30 transition-all duration-500 card-hover-effect"
                style={{
                  animationDelay: `${index * 200}ms`,
                  opacity: 0,
                  animation: `fadeInUp 0.8s ease-out ${index * 200 + 600}ms forwards`
                }}
              >
                <div className={`feature-icon bg-gradient-to-br ${feature.gradient}`}>
                  <span className="text-white text-2xl sm:text-3xl">{feature.icon}</span>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white group-hover:text-violet-200 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                  {feature.description}
                </p>
                
                <div className="mt-6 flex justify-center space-x-2">
                  {feature.colors.map((color, i) => (
                    <div 
                      key={i}
                      className={`w-2 h-2 bg-${color} rounded-full animate-bounce`}
                      style={{ animationDelay: `${i * 100}ms` }}
                    ></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 底部号召行动 - 优化移动端 */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-indigo-600/10 to-blue-600/10"></div>
        <div className="absolute inset-0 starry-background opacity-20"></div>
        
        <div className="relative container mx-auto px-4 text-center z-10">
          <div className="max-w-4xl mx-auto bg-slate-800/50 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-violet-500/20 p-6 sm:p-10 shadow-xl shadow-violet-500/5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-white responsive-subheading">
              准备好探索您的星座世界了吗？
            </h2>
            <p className="text-base sm:text-lg text-slate-300 mb-8 responsive-text leading-relaxed">
              加入我们，开始一段充满发现和惊喜的星座之旅
            </p>
            
            <Button 
              size="lg" 
              className="btn-primary px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold w-full sm:w-auto"
              asChild
            >
              <Link href="/constellations">✨ 立即开始探索</Link>
            </Button>
          </div>
        </div>
        
        {/* 底部装饰 */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"></div>
      </section>
      
      {/* 页脚 - 优化移动端 */}
      <footer className="py-6 sm:py-8 bg-slate-900/80 border-t border-violet-500/10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400 text-xs sm:text-sm">
            © {new Date().getFullYear()} 星座博客 | 探索宇宙奥秘，发现星座力量
          </p>
        </div>
      </footer>
    </div>
  )
}

// 添加动画样式
const styles = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style')
  styleSheet.textContent = styles
  document.head.appendChild(styleSheet)
}