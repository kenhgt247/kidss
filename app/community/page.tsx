import { Users } from "lucide-react";

export default function CommunityPage() {
  const communities = [
    { id: 1, name: "Hội Mẹ Bầu 2024", members: 1200, posts: 50, image: "https://picsum.photos/seed/com1/100/100" },
    { id: 2, name: "Ăn Dặm Không Nước Mắt", members: 3400, posts: 120, image: "https://picsum.photos/seed/com2/100/100" },
    { id: 3, name: "Thanh Lý Đồ Mẹ & Bé", members: 5000, posts: 300, image: "https://picsum.photos/seed/com3/100/100" },
    { id: 4, name: "Giáo Dục Sớm Montessori", members: 890, posts: 20, image: "https://picsum.photos/seed/com4/100/100" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Users className="text-primary-500" />
        Các Cộng Đồng Nổi Bật
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {communities.map(comm => (
          <div key={comm.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:border-primary-200 transition-colors cursor-pointer">
            <img src={comm.image} alt={comm.name} className="w-16 h-16 rounded-xl object-cover" />
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-800">{comm.name}</h3>
              <div className="flex gap-4 text-xs text-gray-500 mt-1">
                <span>{comm.members} thành viên</span>
                <span>{comm.posts} bài viết/ngày</span>
              </div>
            </div>
            <button className="px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold hover:bg-primary-100 transition-colors">
              Tham gia
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}