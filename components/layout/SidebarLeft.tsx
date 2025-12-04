import Link from "next/link";
import { Users, Hash, CalendarHeart, Info } from "lucide-react";

export default function SidebarLeft() {
  return (
    <div className="hidden lg:block w-64 sticky top-20 h-[calc(100vh-80px)] overflow-y-auto pr-4">
      {/* Profile Card Placeholder */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-pink-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0">
             {/* Avatar Placeholder */}
          </div>
          <div>
            <p className="font-bold text-gray-800">Khách</p>
            <p className="text-xs text-gray-500">Tham gia để chia sẻ</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">Khám phá</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/community" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors">
                <Users size={18} />
                <span className="font-medium">Cộng đồng mẹ & bé</span>
              </Link>
            </li>
            <li>
              <Link href="/community?type=age" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors">
                <CalendarHeart size={18} />
                <span className="font-medium">Nhóm theo độ tuổi</span>
              </Link>
            </li>
            <li>
              <Link href="/qa" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors">
                <Hash size={18} />
                <span className="font-medium">Chủ đề thảo luận</span>
              </Link>
            </li>
             <li>
              <Link href="/about" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors">
                <Info size={18} />
                <span className="font-medium">Giới thiệu Asking.vn</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}