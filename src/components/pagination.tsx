// 分页控制器
'use client';

export function Pagination({ currentPage = 1, totalPages = 10 }) {
  return (
    <div className="flex justify-center mt-8">
      <div className="flex space-x-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            className={`w-10 h-10 rounded-full flex items-center justify-center 
              ${currentPage === page 
                ? 'bg-orange-500 text-white' 
                : 'bg-blue-700 text-blue-100 hover:bg-blue-600'}`}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
}