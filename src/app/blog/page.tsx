// 博客主页面，包含分页功能和侧边栏布局
import { Pagination } from '@/components/pagination';
import { Sidebar } from '@/components/sidebar';
import { ArticleList } from '@/components/article-list';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-950">
      <div className="container mx-auto flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <ArticleList />
          <Pagination />
        </main>
      </div>
    </div>
  );
}