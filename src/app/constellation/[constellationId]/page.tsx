import { Navigation } from "@/components/navigation"
import { constellations, getConstellationById } from "@/lib/constellation-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"

interface ConstellationPageProps {
  params: Promise<{
    constellationId: string
  }>
}

export async function generateStaticParams() {
  return constellations.map((constellation) => ({
    constellationId: constellation.id,
  }))
}

export default async function ConstellationPage({ params }: ConstellationPageProps) {
  const { constellationId } = await params
  const constellation = getConstellationById(constellationId)

  if (!constellation) {
    notFound()
  }

  const getElementColor = (element: string) => {
    const colors = {
      '火象': { bg: 'from-red-500/20 to-orange-500/20', border: 'border-red-500/40', text: 'text-red-300' },
      '土象': { bg: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/40', text: 'text-green-300' },
      '风象': { bg: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/40', text: 'text-blue-300' },
      '水象': { bg: 'from-violet-500/20 to-indigo-500/20', border: 'border-violet-500/40', text: 'text-violet-300' }
    }
    return colors[element as keyof typeof colors] || colors['水象']
  }

  const elementColor = getElementColor(constellation.element)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950">
      <Navigation />
      
      {/* 星座头部 */}
      <section className="relative overflow-hidden text-white py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-indigo-900/20 to-blue-900/20"></div>
        <div className="absolute inset-0 starry-background opacity-20"></div>
        
        <div className="relative container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-12">
            <Avatar className="h-36 w-36 bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border-4 border-violet-500/50 hover:border-indigo-500/50 transition-all duration-500 hover:scale-105 rounded-2xl">
              <AvatarFallback className="text-6xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                {constellation.symbol}
              </AvatarFallback>
            </Avatar>
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
                {constellation.name}
              </h1>
              <p className="text-2xl text-slate-300 mb-3">{constellation.englishName}</p>
              <p className="text-xl text-slate-400">{constellation.dateRange}</p>
              
              {/* 元素属性徽章 */}
              <div className="mt-6">
                <Badge className={`bg-gradient-to-r ${elementColor.bg} ${elementColor.border} ${elementColor.text} border backdrop-blur-sm px-6 py-3 text-lg font-semibold rounded-xl`}>
                  {constellation.element} • {constellation.rulingPlanet}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧主要信息 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 基本描述 */}
            <Card className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 hover:border-violet-500/50 transition-all duration-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-violet-300 flex items-center space-x-3">
                  <span className="text-3xl">📖</span>
                  <span>星座描述</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed text-lg">{constellation.description}</p>
              </CardContent>
            </Card>

            {/* 主要特质 */}
            <Card className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-indigo-300 flex items-center space-x-3">
                  <span className="text-3xl">✨</span>
                  <span>主要特质</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {constellation.traits.map((trait) => (
                    <Badge key={trait} className="bg-gradient-to-r from-violet-500/20 to-indigo-500/20 border border-violet-500/40 text-violet-200 hover:border-violet-300/60 transition-all duration-300 px-4 py-2 text-base rounded-lg">
                      {trait}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 幸运信息 */}
            <Card className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-300 flex items-center space-x-3">
                  <span className="text-3xl">🍀</span>
                  <span>幸运信息</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-yellow-300 text-lg flex items-center">
                    <span className="mr-2">🔢</span>
                    幸运数字
                  </h4>
                  <div className="flex gap-3">
                    {constellation.luckyNumbers.map((number) => (
                      <Badge key={number} className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/40 text-yellow-200 hover:border-yellow-300/60 transition-all duration-300 px-4 py-2 text-lg font-bold rounded-lg">
                        {number}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-pink-300 text-lg flex items-center">
                    <span className="mr-2">🌈</span>
                    幸运颜色
                  </h4>
                  <div className="flex gap-3">
                    {constellation.luckyColors.map((color) => (
                      <Badge key={color} className="bg-gradient-to-r from-pink-500/20 to-violet-500/20 border border-pink-500/40 text-pink-200 hover:border-pink-300/60 transition-all duration-300 px-4 py-2 text-base rounded-lg">
                        {color}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 星座配对 */}
            <Card className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 hover:border-red-500/50 transition-all duration-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-red-300 flex items-center space-x-3">
                  <span className="text-3xl">💕</span>
                  <span>最配星座</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {constellation.compatibility.map((compatibleSign) => {
                    const compatibleConstellation = constellations.find(c => c.name === compatibleSign)
                    return (
                      <Link
                        key={compatibleSign}
                        href={`/constellation/${compatibleConstellation?.id || ''}`}
                        className="block"
                      >
                        <Card className="bg-slate-900/60 backdrop-blur-sm border border-slate-700/60 hover:border-red-500/50 hover:bg-slate-800/60 transition-all duration-300 cursor-pointer group rounded-xl">
                          <CardContent className="p-6 text-center">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                              {compatibleConstellation?.symbol || '♈'}
                            </div>
                            <p className="font-semibold text-base text-slate-300 group-hover:text-red-300 transition-colors">{compatibleSign}</p>
                            <p className="text-sm text-slate-500 group-hover:text-slate-400 transition-colors">
                              {compatibleConstellation?.englishName}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧基本信息 */}
          <div className="space-y-8">
            <Card className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-cyan-300 flex items-center space-x-3">
                  <span className="text-3xl">🎯</span>
                  <span>基本信息</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <CardDescription className="text-sm font-medium mb-2 text-slate-400">元素属性</CardDescription>
                  <Badge className={`bg-gradient-to-r ${elementColor.bg} ${elementColor.border} ${elementColor.text} border backdrop-blur-sm px-4 py-3 text-lg font-bold w-full justify-center rounded-lg`}>
                    {constellation.element}
                  </Badge>
                </div>
                <div>
                  <CardDescription className="text-sm font-medium mb-2 text-slate-400">守护星</CardDescription>
                  <p className="text-lg text-slate-300 font-semibold">{constellation.rulingPlanet}</p>
                </div>
                <div>
                  <CardDescription className="text-sm font-medium mb-2 text-slate-400">日期范围</CardDescription>
                  <p className="text-lg text-slate-300 font-semibold">{constellation.dateRange}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 hover:border-yellow-500/50 transition-all duration-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-yellow-300 flex items-center space-x-3">
                  <span className="text-3xl">⭐</span>
                  <span>今日运势</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/60">
                    <CardDescription className="text-sm font-medium mb-2 text-yellow-300 flex items-center">
                      <span className="mr-2">🌟</span>
                      综合运势
                    </CardDescription>
                    <div className="flex items-center space-x-3">
                      <div className="flex text-yellow-400 text-lg">
                        {'★'.repeat(Math.floor(Math.random() * 2) + 4)}
                        {'☆'.repeat(5 - (Math.floor(Math.random() * 2) + 4))}
                      </div>
                      <span className="text-sm text-slate-400 font-semibold">4.2/5</span>
                    </div>
                  </div>
                  <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/60">
                    <CardDescription className="text-sm font-medium mb-2 text-red-300 flex items-center">
                      <span className="mr-2">💕</span>
                      爱情运势
                    </CardDescription>
                    <div className="flex items-center space-x-3">
                      <div className="flex text-red-400 text-lg">
                        {'★'.repeat(Math.floor(Math.random() * 3) + 3)}
                        {'☆'.repeat(5 - (Math.floor(Math.random() * 3) + 3))}
                      </div>
                      <span className="text-sm text-slate-400 font-semibold">3.8/5</span>
                    </div>
                  </div>
                  <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/60">
                    <CardDescription className="text-sm font-medium mb-2 text-blue-300 flex items-center">
                      <span className="mr-2">💼</span>
                      事业运势
                    </CardDescription>
                    <div className="flex items-center space-x-3">
                      <div className="flex text-blue-400 text-lg">
                        {'★'.repeat(Math.floor(Math.random() * 2) + 4)}
                        {'☆'.repeat(5 - (Math.floor(Math.random() * 2) + 4))}
                      </div>
                      <span className="text-sm text-slate-400 font-semibold">4.5/5</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 返回按钮 */}
        <div className="text-center mt-16">
          <Button asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0 px-8 py-4 text-lg font-semibold hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 rounded-xl">
            <Link href="/constellations" className="flex items-center space-x-3">
              <span>✨</span>
              <span>返回星座列表</span>
              <span>✨</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}