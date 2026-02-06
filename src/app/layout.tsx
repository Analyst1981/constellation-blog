import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "星座博客 - 探索十二星座的奥秘",
  description: "深入了解十二星座的性格特点、运势分析和星座配对。提供专业的星座知识和每日运势更新。",
  keywords: "星座,十二星座,星座运势,星座配对,星座性格,白羊座,金牛座,双子座,巨蟹座,狮子座,处女座,天秤座,天蝎座,射手座,摩羯座,水瓶座,双鱼座",
  authors: [{ name: "星座博客团队" }],
  creator: "星座博客",
  publisher: "星座博客",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  themeColor: "#7C3AED",
  colorScheme: "dark",
  openGraph: {
    title: "星座博客 - 探索十二星座的奥秘",
    description: "深入了解十二星座的性格特点、运势分析和星座配对",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "星座博客 - 探索十二星座的奥秘",
    description: "深入了解十二星座的性格特点、运势分析和星座配对",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="antialiased min-h-screen bg-background text-foreground overflow-x-hidden">
        <div id="root" className="relative">
          {children}
        </div>
        
        {/* 性能监控脚本 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // 防止 getBoundingClientRect 错误
              if (typeof window !== 'undefined') {
                const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect;
                Element.prototype.getBoundingClientRect = function() {
                  try {
                    return originalGetBoundingClientRect.call(this);
                  } catch (error) {
                    console.warn('getBoundingClientRect error caught:', error);
                    return {
                      top: 0,
                      left: 0,
                      bottom: 0,
                      right: 0,
                      width: 0,
                      height: 0,
                      x: 0,
                      y: 0
                    };
                  }
                };
                
                // 错误处理
                window.addEventListener('error', function(e) {
                  console.warn('Global error caught:', e.error);
                });
                
                window.addEventListener('unhandledrejection', function(e) {
                  console.warn('Unhandled promise rejection:', e.reason);
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}