import SidebarLeft from "@/components/layout/SidebarLeft";
import SidebarRight from "@/components/layout/SidebarRight";
import FeedPostCard from "@/components/FeedPostCard";

export default function Home() {
  // In a real app, fetch posts from Prisma here
  const posts = [
    {
      id: "1",
      authorName: "Mẹ Bé Sữa",
      createdAt: "2 giờ trước",
      content: "Các mẹ ơi, bé nhà mình 6 tháng bắt đầu ăn dặm thì nên dùng bột ngọt hay bột mặn trước ạ? Mình đang phân vân quá.",
      likes: 12,
      comments: 5,
    },
    {
      id: "2",
      authorName: "Nguyễn Thu Hà",
      createdAt: "4 giờ trước",
      content: "Hôm nay dẫn bé đi chơi công viên, trộm vía bé rất thích!",
      imageUrl: "https://picsum.photos/seed/baby1/600/400",
      likes: 45,
      comments: 10,
    },
    {
      id: "3",
      authorName: "Bác sĩ Nhi (Admin)",
      createdAt: "1 ngày trước",
      content: "Lịch tiêm chủng mở rộng tháng 10 cho các bé đã có. Các mẹ lưu ý đưa bé đi tiêm đúng lịch nhé. Xem chi tiết tại phần Tài liệu.",
      likes: 120,
      comments: 34,
    }
  ];

  return (
    <div className="container mx-auto px-4">
      <div className="flex gap-6 justify-center">
        <SidebarLeft />
        
        <div className="w-full max-w-xl pb-10">
          {/* Create Post Input Placeholder */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-pink-50 flex gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
            <input 
              type="text" 
              placeholder="Mẹ ơi, hôm nay bé thế nào? (Chia sẻ ngay)" 
              className="flex-1 bg-gray-50 rounded-full px-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
            />
          </div>

          <div className="mb-4">
             <h2 className="text-lg font-bold text-gray-800 mb-4">Bảng tin</h2>
             {posts.map(post => (
               <FeedPostCard key={post.id} {...post} />
             ))}
          </div>
        </div>

        <SidebarRight />
      </div>
    </div>
  );
}