export default function SidebarRight() {
  return (
    <div className="hidden xl:block w-72 sticky top-20 h-[calc(100vh-80px)] overflow-y-auto pl-4">
      <div className="mb-6">
        <h3 className="font-bold text-gray-800 mb-4">Cộng đồng nổi bật</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-pink-50 hover:border-pink-200 transition-all cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-secondary-100 flex-shrink-0" />
              <div className="overflow-hidden">
                <h4 className="text-sm font-semibold truncate">Hội Rồng Con 2024</h4>
                <p className="text-xs text-gray-500">2.5k thành viên</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-gray-800 mb-4">Bài viết hay</h3>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-pink-50">
           <ul className="space-y-4">
             <li className="text-sm">
                <span className="text-xs text-primary-500 font-semibold block mb-1">DINH DƯỠNG</span>
                <a href="#" className="font-medium hover:text-primary-600 hover:underline">Thực đơn ăn dặm kiểu Nhật cho bé 6 tháng</a>
             </li>
             <li className="text-sm">
                <span className="text-xs text-secondary-500 font-semibold block mb-1">TÂM LÝ</span>
                <a href="#" className="font-medium hover:text-primary-600 hover:underline">Khủng hoảng tuổi lên 3: Mẹ cần làm gì?</a>
             </li>
           </ul>
        </div>
      </div>
    </div>
  );
}