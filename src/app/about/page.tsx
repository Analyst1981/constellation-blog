import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  const features = [
    {
      title: "详细星座分析",
      description: "深入解析12星座的性格特点、行为模式和情感需求，帮助用户全面了解自己和他人的星座特质",
      icon: "📊",
      color: "from-purple-500 to-blue-500"
    },
    {
      title: "星座配对指南",
      description: "基于星座相性原理，分析不同星座之间的匹配度，为爱情、友情和职场关系提供参考建议",
      icon: "💝",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "每日运势推送",
      description: "提供每日星座运势分析，包括爱情、事业、财运等方面，为用户的生活决策提供灵感和指导",
      icon: "🌟",
      color: "from-cyan-500 to-sky-500"
    },
    {
      title: "个性化内容",
      description: "根据用户星座提供个性化的内容推荐，让每个人都能找到最相关的星座资讯",
      icon: "🎯",
      color: "from-sky-500 to-purple-500"
    }
  ]

  const guideSteps = [
    {
      step: "如何查看星座信息？",
      description: "在首页或星座列表页面，点击任意星座卡片即可查看该星座的详细信息，包括性格特点、幸运数字、守护星等内容",
      icon: "🔍"
    },
    {
      step: "如何查看每日运势？",
      description: "点击导航栏中的每日运势，即可查看所有星座的当日运势分析。每个星座都包含综合、爱情、事业、财运四个维度的评分",
      icon: "📅"
    },
    {
      step: "如何了解星座配对？",
      description: "在每个星座详情页面底部，可以查看该星座最匹配的星座列表。点击对应星座可跳转到详细配对信息",
      icon: "✨"
    }
  ]

  return (
    <div className="min-h-screen starry-background">
      <div className="aurora-effect"></div>
      <Navigation />
      
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/50 to-indigo-900/50"></div>
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="inline-block relative mb-8">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6">
              关于星座博客
            </h1>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-3xl -z-10"></div>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            探索星座的奥秘，了解自我与他人，连接内在的能量
          </p>
          <div className="flex justify-center mt-12">
            <div className="flex space-x-6 text-4xl animate-pulse">
              <span className="hover:scale-125 transition-transform cursor-pointer">⭐</span>
              <span className="hover:scale-125 transition-transform cursor-pointer">🌙</span>
              <span className="hover:scale-125 transition-transform cursor-pointer">☀️</span>
              <span className="hover:scale-125 transition-transform cursor-pointer">💫</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* 网站介绍 */}
          <div className="relative">
            <Card className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10"></div>
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl">🌟</span>
                  </div>
                  <div>
                    <CardTitle className="text-3xl text-white">网站介绍</CardTitle>
                    <CardDescription className="text-gray-300 text-lg">
                      了解我们的使命和愿景
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    欢迎来到星座博客，这是一个专注于星座文化和占星知识的在线平台。
                    我们致力于为星座爱好者提供准确、有趣且富有洞察力的星座内容。
                  </p>
                  <p>
                    星座学是一门古老的学问，它通过观察天体运行规律，探索人类性格、
                    命运和人际关系的奥秘。虽然现代科学对星座学的解释存在争议，
                    但星座文化作为一种心理工具和社交话题，在全球范围内拥有广泛的影响力。
                  </p>
                  <p>
                    我们相信，了解星座不仅能够帮助人们更好地认识自己，
                    还能够促进人与人之间的理解和沟通。通过星座这个独特的视角，
                    我们可以探索人性的复杂性，发现每个人独特的魅力和价值。
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-sm">文化传承</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-sm">智慧启发</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30 text-sm">生活指引</Badge>
                  <Badge className="bg-teal-500/20 text-teal-300 border-teal-500/30 text-sm">心灵成长</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 功能特色 */}
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">功能特色</h2>
              <p className="text-gray-400 text-xl">探索我们的核心功能</p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2">
              {features.map((feature, index) => (
                <Card key={index} className="group bg-slate-800/40 backdrop-blur-md border border-slate-700/40 hover:border-purple-500/50 transition-all duration-500 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-15 transition-opacity duration-500`}></div>
                  <CardHeader className="relative z-10">
                    <div className="flex items-center space-x-5">
                      <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-white text-2xl">{feature.icon}</span>
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-white group-hover:text-purple-200 transition-colors">
                          {feature.title}
                        </CardTitle>
                        <CardDescription className="text-gray-400 text-base leading-relaxed">
                          {feature.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* 使用指南 */}
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">使用指南</h2>
              <p className="text-gray-400 text-xl">如何更好地使用本网站</p>
            </div>
            
            <Card className="bg-slate-800/40 backdrop-blur-md border border-slate-700/40">
              <CardContent className="p-10">
                <div className="space-y-8">
                  {guideSteps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-6 group">
                      <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <span className="text-white text-2xl">{step.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-3">{step.step}</h3>
                        <p className="text-gray-400 text-base leading-relaxed">{step.description}</p>
                      </div>
                      <div className="flex-shrink-0 w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
                        <span className="text-purple-400 font-bold text-lg">{index + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 免责声明 */}
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">免责声明</h2>
              <p className="text-gray-400 text-xl">重要说明和使用条款</p>
            </div>
            
            <Card className="bg-slate-800/40 backdrop-blur-md border border-amber-500/30 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-red-500/10"></div>
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl">⚠️</span>
                  </div>
                  <div>
                    <CardTitle className="text-3xl text-amber-300">使用条款</CardTitle>
                    <CardDescription className="text-amber-200/80 text-lg">
                      请仔细阅读以下重要说明
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-6 text-gray-300">
                  <div className="bg-slate-900/50 rounded-xl p-6 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-300 mb-3 flex items-center text-lg">
                      <span className="mr-3 text-xl">📋</span>
                      信息用途声明
                    </h4>
                    <p className="text-base leading-relaxed">
                      本网站提供的星座内容仅供娱乐和参考之用，不应被视为科学或专业的建议。
                      星座运势和性格分析基于传统占星学理论，其准确性因人而异。
                    </p>
                  </div>
                  
                  <div className="bg-slate-900/50 rounded-xl p-6 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-300 mb-3 flex items-center text-lg">
                      <span className="mr-3 text-xl">💡</span>
                      理性使用建议
                    </h4>
                    <p className="text-base leading-relaxed">
                      我们鼓励用户以开放和理性的态度看待星座内容，不要过度依赖星座判断
                      来做出重要的人生决策。每个人的命运最终都掌握在自己手中。
                    </p>
                  </div>
                  
                  <div className="bg-slate-900/50 rounded-xl p-6 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-300 mb-3 flex items-center text-lg">
                      <span className="mr-3 text-xl">©️</span>
                      版权声明
                    </h4>
                    <p className="text-base leading-relaxed">
                      本网站内容受版权保护，转载请注明出处。如果您对星座内容有任何疑问或需要专业的心理建议，
                      建议咨询相关领域的专业人士。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 底部装饰 */}
          <div className="text-center py-16">
            <div className="inline-flex items-center space-x-6 text-gray-400 mb-6">
              <span className="text-3xl hover:scale-125 transition-transform cursor-pointer">⭐</span>
              <span className="text-xl">感谢您的访问</span>
              <span className="text-3xl hover:scale-125 transition-transform cursor-pointer">⭐</span>
            </div>
            <p className="text-gray-500 text-lg">愿星座的智慧照亮您的人生旅程</p>
            <div className="mt-6 flex justify-center space-x-4 text-2xl animate-pulse">
              <span>🌟</span>
              <span>🌙</span>
              <span>☀️</span>
              <span>💫</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}