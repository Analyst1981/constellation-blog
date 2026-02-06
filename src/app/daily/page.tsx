import { Navigation } from "@/components/navigation"
import { constellations } from "@/lib/constellation-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DailyHoroscopePage() {
  const today = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })

  const getLuckColor = (luck: number) => {
    if (luck >= 5) return 'from-green-400 to-emerald-500'
    if (luck >= 4) return 'from-yellow-400 to-orange-500'
    if (luck >= 3) return 'from-blue-400 to-cyan-500'
    return 'from-violet-400 to-indigo-500'
  }

  const getLuckText = (luck: number) => {
    const levels = ['很差', '较差', '一般', '良好', '优秀', '极佳']
    return levels[luck]
  }

  const getElementAdvice = (element: string) => {
    const advice = {
      '火象': '今天充满活力，适合主动出击追求目标，展现你的领导力',
      '土象': '保持稳定心态，脚踏实地会有意外收获，注重实际成果',
      '风象': '思维活跃，是交流沟通的好时机，发挥你的创意天赋',
      '水象': '情感丰富，多关注内心感受和人际关系，倾听直觉的声音'
    }
    return advice[element as keyof typeof advice] || '保持平和心态，相信直觉的指引'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950">
      <Navigation />
      
      <section className="relative overflow-hidden text-white py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-indigo-900/20 to-blue-900/20"></div>
        <div className="absolute inset-0 starry-background opacity-20"></div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-block relative mb-8">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent mb-6">
              今日星座运势
            </h1>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-indigo-500/20 blur-3xl -z-10 rounded-full"></div>
          </div>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {today} • 星象指引今日运势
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {constellations.map((constellation) => {
            // 生成随机运势数据
            const overallLuck = Math.floor(Math.random() * 3) + 3
            const loveLuck = Math.floor(Math.random() * 3) + 3
            const careerLuck = Math.floor(Math.random() * 3) + 3
            const wealthLuck = Math.floor(Math.random() * 3) + 3
            
            return (
              <Card key={constellation.id} className="group bg-slate-800/50 backdrop-blur-md border border-slate-700/50 hover:border-violet-500/50 transition-all duration-500 overflow-hidden rounded-2xl">
                <div className={`absolute inset-0 bg-gradient-to-br ${getLuckColor(overallLuck)} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{constellation.symbol}</div>
                    <div>
                      <CardTitle className="text-xl text-white group-hover:text-violet-200 transition-colors">
                        {constellation.name}
                      </CardTitle>
                      <CardDescription className="text-slate-400 text-sm">
                        {constellation.englishName}
                      </CardDescription>
                      <Badge className="bg-slate-700/80 text-slate-300 border-slate-600/80 mt-2 text-xs rounded-lg">
                        {constellation.element}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10 space-y-6">
                  {/* 综合运势 */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-slate-300">综合运势</span>
                      <Badge className={`bg-gradient-to-r ${getLuckColor(overallLuck)} text-white border-0 text-xs font-semibold rounded-lg`}>
                        {getLuckText(overallLuck)}
                      </Badge>
                    </div>
                    <div className="flex text-yellow-400 text-lg">
                      {'★'.repeat(overallLuck)}
                      {'☆'.repeat(5 - overallLuck)}
                    </div>
                  </div>

                  {/* 分项运势 */}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-slate-900/60 rounded-lg p-3 border border-slate-700/60">
                      <div className="text-xs text-red-400 mb-2 font-medium">💕 爱情</div>
                      <div className="flex justify-center text-red-400 text-sm">
                        {'★'.repeat(loveLuck)}
                        {'☆'.repeat(5 - loveLuck)}
                      </div>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 border border-slate-700/60">
                      <div className="text-xs text-blue-400 mb-2 font-medium">💼 事业</div>
                      <div className="flex justify-center text-blue-400 text-sm">
                        {'★'.repeat(careerLuck)}
                        {'☆'.repeat(5 - careerLuck)}
                      </div>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 border border-slate-700/60">
                      <div className="text-xs text-green-400 mb-2 font-medium">💰 财运</div>
                      <div className="flex justify-center text-green-400 text-sm">
                        {'★'.repeat(wealthLuck)}
                        {'☆'.repeat(5 - wealthLuck)}
                      </div>
                    </div>
                  </div>

                  {/* 运势建议 */}
                  <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/60">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-violet-400 text-lg">🔮</span>
                      <h4 className="text-sm font-semibold text-violet-300">今日指引</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {getElementAdvice(constellation.element)}
                    </p>
                  </div>

                  {/* 查看详情按钮 */}
                  <Link href={`/constellation/${constellation.id}`} className="block">
                    <Button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0 group-hover:shadow-lg group-hover:shadow-violet-500/25 transition-all duration-300 rounded-xl">
                      <span className="flex items-center space-x-2">
                        <span>探索详情</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="bg-slate-800/50 backdrop-blur-md border border-amber-500/30 max-w-4xl mx-auto rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-red-500/10 rounded-2xl"></div>
            <CardHeader className="relative z-10 text-center">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl">💡</span>
                </div>
                <div>
                  <CardTitle className="text-3xl text-amber-300">运势说明</CardTitle>
                  <CardDescription className="text-amber-200/80 text-lg">
                    理性看待星象指引
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-6 text-slate-300">
                <div className="bg-slate-900/60 rounded-xl p-6 border border-amber-500/20">
                  <h4 className="font-semibold text-amber-300 mb-3 flex items-center text-lg">
                    <span className="mr-3 text-xl">🎯</span>
                    理性参考
                  </h4>
                  <p className="text-base leading-relaxed">
                    每日运势仅供参考，请理性对待。每个人的命运都掌握在自己手中，
                    星座运势只是提供一种思考和生活的角度。保持积极乐观的心态，
                    相信自己的努力和智慧，才能创造更美好的未来。
                  </p>
                </div>
                
                <div className="bg-slate-900/60 rounded-xl p-6 border border-amber-500/20">
                  <h4 className="font-semibold text-amber-300 mb-3 flex items-center text-lg">
                    <span className="mr-3 text-xl">✨</span>
                    积极心态
                  </h4>
                  <p className="text-base leading-relaxed">
                    无论运势如何，都请保持开放的心态。星座指引可以为您的生活增添乐趣和思考，
                    但真正的改变来自于您的行动和选择。愿每一天都充满希望和机遇！
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}