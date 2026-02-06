import { Navigation } from "@/components/navigation"
import { ConstellationCard } from "@/components/constellation-card"
import { constellations } from "@/lib/constellation-data"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function ConstellationsPage() {
  const elementStats = {
    fire: constellations.filter(c => c.element === '火象').length,
    earth: constellations.filter(c => c.element === '土象').length,
    air: constellations.filter(c => c.element === '风象').length,
    water: constellations.filter(c => c.element === '水象').length
  }

  return (
    <div className="min-h-screen starry-background">
      <div className="aurora-effect"></div>
      <Navigation />
      
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/50 to-indigo-900/50"></div>
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="inline-block relative mb-8">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6">
              十二星座大全
            </h1>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-3xl -z-10"></div>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            探索每个星座的独特魅力和神秘特质
          </p>
          
          {/* 元素统计 */}
          <div className="flex justify-center mt-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-red-500/20 backdrop-blur-sm rounded-xl p-4 border border-red-500/30">
                <div className="text-2xl mb-2">🔥</div>
                <div className="text-sm text-red-300">火象星座</div>
                <div className="text-lg font-bold text-red-200">{elementStats.fire}个</div>
              </div>
              <div className="bg-green-500/20 backdrop-blur-sm rounded-xl p-4 border border-green-500/30">
                <div className="text-2xl mb-2">🌍</div>
                <div className="text-sm text-green-300">土象星座</div>
                <div className="text-lg font-bold text-green-200">{elementStats.earth}个</div>
              </div>
              <div className="bg-blue-500/20 backdrop-blur-sm rounded-xl p-4 border border-blue-500/30">
                <div className="text-2xl mb-2">💨</div>
                <div className="text-sm text-blue-300">风象星座</div>
                <div className="text-lg font-bold text-blue-200">{elementStats.air}个</div>
              </div>
              <div className="bg-purple-500/20 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30">
                <div className="text-2xl mb-2">🌊</div>
                <div className="text-sm text-purple-300">水象星座</div>
                <div className="text-lg font-bold text-purple-200">{elementStats.water}个</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {constellations.map((constellation, index) => (
            <div key={constellation.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <ConstellationCard constellation={constellation} />
            </div>
          ))}
        </div>
      </section>

      {/* 底部装饰 */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <Card className="bg-slate-800/40 backdrop-blur-md border border-purple-500/30 max-w-3xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10"></div>
            <CardHeader className="relative z-10">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🌟</span>
                </div>
                <div>
                  <CardTitle className="text-2xl text-purple-300">探索星座奥秘</CardTitle>
                  <CardDescription className="text-purple-200/80">
                    每个星座都有其独特的魅力和故事
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      </section>
    </div>
  )
}