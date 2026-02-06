// 单篇文章卡片
import Link from 'next/link';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  constellation: string;
  date: string;
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="bg-blue-800/30 backdrop-blur-sm rounded-xl p-6 border border-blue-700/50 hover:border-orange-500/50 transition group">
      <div className="flex items-center mb-2">
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-orange-500/20 text-orange-300">
          {article.constellation}
        </span>
        <span className="ml-4 text-sm text-blue-300">{article.date}</span>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-300 transition">
        <Link href={`/article/${article.id}`}>{article.title}</Link>
      </h3>
      <p className="text-blue-200 mb-4">{article.excerpt}</p>
      <div className="flex space-x-4">
        <button className="text-orange-400 hover:text-orange-300 text-sm font-medium">
          点赞
        </button>
        <button className="text-blue-300 hover:text-blue-200 text-sm font-medium">
          评论
        </button>
      </div>
    </article>
  );
}