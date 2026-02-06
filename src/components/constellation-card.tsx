"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Constellation } from "@/lib/constellation-data"

interface ConstellationCardProps {
  constellation: Constellation
}

export function ConstellationCard({ constellation }: ConstellationCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Card className="constellation-card loading-shimmer h-80">
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-16 w-16 bg-slate-700 rounded-full mx-auto mb-4"></div>
            <div className="h-6 bg-slate-700 rounded mb-2"></div>
            <div className="h-4 bg-slate-700 rounded mb-4"></div>
            <div className="space-y-2">
              <div className="h-3 bg-slate-700 rounded"></div>
              <div className="h-3 bg-slate-700 rounded w-3/4"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const elementColors = {
    火象: "from-red-500/20 to-orange-500/20 border-red-500/30",
    土象: "from-yellow-500/20 to-amber-500/20 border-yellow-500/30", 
    风象: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
    水象: "from-indigo-500/20 to-purple-500/20 border-indigo-500/30"
  }

  const elementIcons = {
    火象: "🔥",
    土象: "🌍", 
    风象: "💨",
    水象: "💧"
  }

  const cardGradient = elementColors[constellation.element as keyof typeof elementColors] || 
                      "from-slate-500/20 to-slate-600/20 border-slate-500/30"

  return (
    <Card 
      className={`
        constellation-card group relative overflow-hidden h-80 cursor-pointer
        bg-gradient-to-br ${cardGradient}
        hover:shadow-2xl hover:shadow-purple-500/20
        transition-all duration-500 ease-out
        border border-white/10 hover:border-white/20
        backdrop-blur-sm
        ${isHovered ? 'scale-105 -translate-y-2' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-transparent"></div>
        <div className="absolute top-4 right-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity duration-500">
          {constellation.symbol}
        </div>
      </div>

      {/* 星星装饰 */}
      <div className="absolute top-2 left-2 w-1 h-1 bg-white rounded-full animate-twinkle opacity-60"></div>
      <div className="absolute top-6 right-8 w-1.5 h-1.5 bg-white rounded-full animate-twinkle opacity-40" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-8 left-6 w-1 h-1 bg-white rounded-full animate-twinkle opacity-50" style={{animationDelay: '2s'}}></div>

      <CardContent className="p-6 h-full flex flex-col relative z-10">
        {/* 头部区域 */}
        <div className="text-center mb-4">
          <div className={`
            w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center text-3xl
            bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm
            group-hover:scale-110 group-hover:rotate-12 transition-all duration-500
            border border-white/20 group-hover:border-white/40
            shadow-lg group-hover:shadow-xl
          `}>
            {constellation.symbol}
          </div>
          
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-200 group-hover:bg-clip-text transition-all duration-300">
            {constellation.name}
          </h3>
          
          <p className="text-sm text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
            {constellation.dateRange}
          </p>
        </div>

        {/* 元素和守护星 */}
        <div className="flex justify-center gap-2 mb-4">
          <Badge 
            variant="secondary" 
            className={`
              bg-white/10 text-white border-white/20 hover:bg-white/20 transition-all duration-300
              group-hover:scale-105 backdrop-blur-sm
            `}
          >
            {elementIcons[constellation.element as keyof typeof elementIcons]} {constellation.element}
          </Badge>
          <Badge 
            variant="outline" 
            className="border-white/20 text-slate-300 hover:border-white/40 hover:text-white transition-all duration-300 group-hover:scale-105 backdrop-blur-sm"
          >
            ⭐ {constellation.rulingPlanet}
          </Badge>
        </div>

        {/* 描述 */}
        <div className="flex-1 mb-4">
          <p className="text-sm text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors duration-300 line-clamp-3">
            {constellation.description}
          </p>
        </div>

        {/* 特质标签 */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1 justify-center">
            {constellation.traits.slice(0, 3).map((trait, index) => (
              <span 
                key={trait}
                className={`
                  text-xs px-2 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10
                  group-hover:bg-white/10 group-hover:text-slate-300 group-hover:border-white/20
                  transition-all duration-300 backdrop-blur-sm
                  ${isHovered ? 'animate-pulse' : ''}
                `}
                style={{animationDelay: `${index * 100}ms`}}
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="mt-auto">
          <Button 
            asChild 
            variant="ghost" 
            size="sm"
            className={`
              w-full text-white hover:bg-white/10 hover:text-white border border-white/20 hover:border-white/40
              transition-all duration-300 backdrop-blur-sm rounded-lg
              group-hover:bg-white/10 group-hover:scale-105
              ${isHovered ? 'shadow-lg' : ''}
            `}
          >
            <Link href={`/constellation/${constellation.id}`} className="flex items-center justify-center gap-2">
              <span>了解更多</span>
              <span className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}>
                →
              </span>
            </Link>
          </Button>
        </div>

        {/* 悬停时的光效 */}
        <div className={`
          absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
          bg-gradient-to-r from-transparent via-white/5 to-transparent
          ${isHovered ? 'animate-shimmer' : ''}
        `}></div>
      </CardContent>

      {/* 边框光效 */}
      <div className={`
        absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
        bg-gradient-to-r from-transparent via-violet-500/20 to-transparent
        animate-pulse
      `}></div>
    </Card>
  )
}