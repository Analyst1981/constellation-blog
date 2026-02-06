/**
 * 星座数据定义
 * 包含12星座的基本信息和特性
 */

export interface Constellation {
  id: string
  name: string
  englishName: string
  symbol: string
  dateRange: string
  element: string
  rulingPlanet: string
  traits: string[]
  description: string
  luckyNumbers: number[]
  luckyColors: string[]
  compatibility: string[]
}

export const constellations: Constellation[] = [
  {
    id: "aries",
    name: "白羊座",
    englishName: "Aries",
    symbol: "♈",
    dateRange: "3月21日 - 4月19日",
    element: "火象",
    rulingPlanet: "火星",
    traits: ["勇敢", "冲动", "领导力", "热情", "直接"],
    description: "白羊座是黄道十二宫的第一个星座，象征着新的开始和冒险精神。作为火象星座，白羊座的人充满活力和热情，总是勇于尝试新事物。",
    luckyNumbers: [1, 9, 19],
    luckyColors: ["红色", "橙色", "黄色"],
    compatibility: ["狮子座", "射手座", "双子座"]
  },
  {
    id: "taurus",
    name: "金牛座",
    englishName: "Taurus",
    symbol: "♉",
    dateRange: "4月20日 - 5月20日",
    element: "土象",
    rulingPlanet: "金星",
    traits: ["稳定", "固执", "实际", "感性", "耐心"],
    description: "金牛座代表着稳定和坚持，是最脚踏实地的星座之一。他们重视安全感和物质享受，对生活品质有着独特的追求。",
    luckyNumbers: [2, 6, 11],
    luckyColors: ["绿色", "粉色", "棕色"],
    compatibility: ["处女座", "摩羯座", "巨蟹座"]
  },
  {
    id: "gemini",
    name: "双子座",
    englishName: "Gemini",
    symbol: "♊",
    dateRange: "5月21日 - 6月20日",
    element: "风象",
    rulingPlanet: "水星",
    traits: ["好奇", "多变", "聪明", "社交", "适应性强"],
    description: "双子座象征着沟通和变化，拥有双重性格。他们思维敏捷，善于表达，总是充满好奇心和学习欲望。",
    luckyNumbers: [3, 5, 14],
    luckyColors: ["黄色", "蓝色", "白色"],
    compatibility: ["天秤座", "水瓶座", "白羊座"]
  },
  {
    id: "cancer",
    name: "巨蟹座",
    englishName: "Cancer",
    symbol: "♋",
    dateRange: "6月21日 - 7月22日",
    element: "水象",
    rulingPlanet: "月亮",
    traits: ["敏感", "保护欲", "直觉强", "情感丰富", "记忆力好"],
    description: "巨蟹座是最具母性光辉的星座，情感细腻且富有同情心。他们重视家庭和情感安全，有着强烈的保护欲和直觉力。",
    luckyNumbers: [4, 7, 22],
    luckyColors: ["银色", "白色", "蓝色"],
    compatibility: ["天蝎座", "双鱼座", "金牛座"]
  },
  {
    id: "leo",
    name: "狮子座",
    englishName: "Leo",
    symbol: "♌",
    dateRange: "7月23日 - 8月22日",
    element: "火象",
    rulingPlanet: "太阳",
    traits: ["自信", "慷慨", "领导力", "创造力", "戏剧性"],
    description: "狮子座是黄道十二宫中的王者，充满自信和魅力。他们天生具有领导才能，喜欢成为焦点，慷慨大方且富有创造力。",
    luckyNumbers: [1, 5, 9],
    luckyColors: ["金色", "橙色", "红色"],
    compatibility: ["白羊座", "射手座", "天秤座"]
  },
  {
    id: "virgo",
    name: "处女座",
    englishName: "Virgo",
    symbol: "♍",
    dateRange: "8月23日 - 9月22日",
    element: "土象",
    rulingPlanet: "水星",
    traits: ["完美主义", "分析能力强", "谦虚", "实际", "细致"],
    description: "处女座追求完美和细节，有着出色的分析能力。他们实际、谨慎，总是努力改进自己和周围的环境。",
    luckyNumbers: [5, 14, 23],
    luckyColors: ["绿色", "棕色", "米色"],
    compatibility: ["金牛座", "摩羯座", "巨蟹座"]
  },
  {
    id: "libra",
    name: "天秤座",
    englishName: "Libra",
    symbol: "♎",
    dateRange: "9月23日 - 10月22日",
    element: "风象",
    rulingPlanet: "金星",
    traits: ["和谐", "公正", "社交", "优雅", "犹豫不决"],
    description: "天秤座象征着平衡和和谐，是最具外交手腕的星座。他们追求公平正义，重视人际关系，有着优雅的气质和审美眼光。",
    luckyNumbers: [6, 15, 24],
    luckyColors: ["粉色", "蓝色", "绿色"],
    compatibility: ["双子座", "水瓶座", "狮子座"]
  },
  {
    id: "scorpio",
    name: "天蝎座",
    englishName: "Scorpio",
    symbol: "♏",
    dateRange: "10月23日 - 11月21日",
    element: "水象",
    rulingPlanet: "冥王星",
    traits: ["神秘", "洞察力强", "热情", "坚定", "复仇心"],
    description: "天蝎座是最神秘的星座，拥有强大的洞察力和直觉。他们热情而深沉，做事专注且意志坚定，不轻易表露内心。",
    luckyNumbers: [8, 11, 18],
    luckyColors: ["黑色", "红色", "深紫色"],
    compatibility: ["巨蟹座", "双鱼座", "处女座"]
  },
  {
    id: "sagittarius",
    name: "射手座",
    englishName: "Sagittarius",
    symbol: "♐",
    dateRange: "11月22日 - 12月21日",
    element: "火象",
    rulingPlanet: "木星",
    traits: ["乐观", "冒险", "哲学", "自由", "直率"],
    description: "射手座是追求自由和真理的冒险家，充满乐观精神。他们热爱旅行和探索，思想开放，有着哲学家的思维和幽默感。",
    luckyNumbers: [3, 9, 21],
    luckyColors: ["紫色", "蓝色", "红色"],
    compatibility: ["白羊座", "狮子座", "水瓶座"]
  },
  {
    id: "capricorn",
    name: "摩羯座",
    englishName: "Capricorn",
    symbol: "♑",
    dateRange: "12月22日 - 1月19日",
    element: "土象",
    rulingPlanet: "土星",
    traits: ["务实", "责任感强", "野心", "谨慎", "传统"],
    description: "摩羯座是最有责任感和野心的星座，追求事业成功和社会地位。他们务实、谨慎，有着强烈的自律精神和传统价值观。",
    luckyNumbers: [4, 8, 22],
    luckyColors: ["棕色", "黑色", "灰色"],
    compatibility: ["金牛座", "处女座", "天蝎座"]
  },
  {
    id: "aquarius",
    name: "水瓶座",
    englishName: "Aquarius",
    symbol: "♒",
    dateRange: "1月20日 - 2月18日",
    element: "风象",
    rulingPlanet: "天王星",
    traits: ["独立", "创新", "人道主义", "叛逆", "理性"],
    description: "水瓶座是最具创新精神的星座，思想前卫且独立。他们关注社会议题，追求自由和平等，有着独特的见解和人道主义精神。",
    luckyNumbers: [7, 14, 25],
    luckyColors: ["蓝色", "银色", "水绿色"],
    compatibility: ["双子座", "天秤座", "射手座"]
  },
  {
    id: "pisces",
    name: "双鱼座",
    englishName: "Pisces",
    symbol: "♓",
    dateRange: "2月19日 - 3月20日",
    element: "水象",
    rulingPlanet: "海王星",
    traits: ["浪漫", "直觉强", "同情心", "艺术气质", "逃避现实"],
    description: "双鱼座是最具浪漫和艺术气质的星座，拥有丰富的想象力和同情心。他们敏感、善良，常常沉浸在自己的精神世界中。",
    luckyNumbers: [6, 12, 21],
    luckyColors: ["海蓝色", "紫色", "绿色"],
    compatibility: ["巨蟹座", "天蝎座", "摩羯座"]
  }
]

/**
 * 根据ID获取星座信息
 */
export function getConstellationById(id: string): Constellation | undefined {
  return constellations.find(c => c.id === id)
}

/**
 * 获取指定月份的星座
 */
export function getConstellationsByMonth(month: number): Constellation[] {
  return constellations.filter(c => {
    const startMonth = parseInt(c.dateRange.split('月')[0])
    const endMonth = parseInt(c.dateRange.split('月')[1])
    return month >= startMonth && month <= endMonth
  })
}