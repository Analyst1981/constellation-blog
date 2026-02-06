"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigationItems = [
    {
      title: "星座",
      href: "/constellations",
      description: "探索十二星座的奥秘",
      icon: "✨"
    },
    {
      title: "每日运势",
      href: "/daily",
      description: "获取今日星座运势",
      icon: "🔮"
    },
    {
      title: "星座配对",
      href: "/compatibility",
      description: "了解星座间的相性",
      icon: "💕"
    },
    {
      title: "关于我们",
      href: "/about",
      description: "了解星座博客",
      icon: "ℹ️"
    }
  ]

  return (
    <header className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${isScrolled 
        ? 'bg-slate-900/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-purple-500/5' 
        : 'bg-transparent'
      }
    `}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 group"
          >
            <div className={`
              w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 
              flex items-center justify-center text-white font-bold text-lg
              group-hover:scale-110 group-hover:rotate-12 transition-all duration-300
              shadow-lg group-hover:shadow-xl group-hover:shadow-violet-500/25
            `}>
              ✨
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-indigo-400 group-hover:bg-clip-text transition-all duration-300">
                星座博客
              </h1>
              <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                探索宇宙奥秘
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <NavigationMenu>
              <NavigationMenuList className="flex space-x-1">
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className={`
                          group inline-flex h-10 w-max items-center justify-center rounded-lg
                          px-4 py-2 text-sm font-medium text-slate-300 hover:text-white
                          hover:bg-white/10 backdrop-blur-sm transition-all duration-300
                          focus:bg-white/10 focus:text-white focus:outline-none
                          border border-transparent hover:border-white/20
                        `}
                      >
                        <span className="mr-2 group-hover:scale-110 transition-transform duration-300">
                          {item.icon}
                        </span>
                        {item.title}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* CTA Button */}
          <div className="hidden sm:block">
            <Button 
              asChild
              className={`
                bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700
                text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300
                shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40
                hover:scale-105 border-0
              `}
            >
              <Link href="/daily">
                🔮 今日运势
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`
                block w-5 h-0.5 bg-current transition-all duration-300
                ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}
              `}></span>
              <span className={`
                block w-5 h-0.5 bg-current transition-all duration-300
                ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}
              `}></span>
              <span className={`
                block w-5 h-0.5 bg-current transition-all duration-300
                ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}
              `}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`
          md:hidden overflow-hidden transition-all duration-500 ease-out
          ${isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}
        `}>
          <div className="bg-slate-800/50 backdrop-blur-md rounded-xl border border-white/10 p-4 space-y-2">
            {navigationItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center space-x-3 p-3 rounded-lg text-slate-300 hover:text-white
                  hover:bg-white/10 transition-all duration-300 group
                  ${isMobileMenuOpen ? 'animate-fade-in' : ''}
                `}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                <div>
                  <div className="font-medium">{item.title}</div>
                  <div className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                    {item.description}
                  </div>
                </div>
              </Link>
            ))}
            
            <div className="pt-2 border-t border-white/10">
              <Button 
                asChild
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold rounded-lg"
              >
                <Link href="/daily" onClick={() => setIsMobileMenuOpen(false)}>
                  🔮 今日运势
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Navigation glow effect */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent
        transition-opacity duration-500
        ${isScrolled ? 'opacity-100' : 'opacity-0'}
      `}></div>
    </header>
  )
}

/* 添加动画样式 */
const styles = `
  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
  }
`

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style')
  styleSheet.textContent = styles
  document.head.appendChild(styleSheet)
}