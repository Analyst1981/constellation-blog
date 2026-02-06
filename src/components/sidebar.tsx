// 星座分类导航侧边栏
import Link from 'next/link';

export function Sidebar() {
  const constellations = [
    { id: 'aries', name: '白羊座' },
    // 其他星座数据...
  ];

  return (
    <aside className="w-64 p-4 bg-blue-800/50 rounded-lg mr-6">
      <h2 className="text-xl font-bold text-orange-400 mb-4">星座分类</h2>
      <nav>
        <ul className="space-y-2">
          {constellations.map((item) => (
            <li key={item.id}>
              <Link 
                href={`/constellation/${item.id}`}
                className="block px-4 py-2 text-blue-100 hover:text-orange-300 hover:bg-blue-700/50 rounded transition"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}