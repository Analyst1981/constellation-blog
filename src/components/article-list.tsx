// 文章卡片列表
import { ArticleCard } from './article-card';

export function ArticleList() {
  const articles = [
    {
      id: 1,
      title: '白羊座本周运势',
      excerpt: '本周白羊座在事业上会有突破...',
      constellation: 'aries',
      date: '2023-11-20'
    },
    // 更多文章数据...
  ];

  return (
    <div className="space-y-6">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}