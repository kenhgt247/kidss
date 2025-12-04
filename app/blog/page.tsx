import Link from "next/link";

const blogPosts = [
  {
    id: "1",
    slug: "cham-soc-tre-so-sinh",
    title: "10 Điều Cần Biết Khi Chăm Sóc Trẻ Sơ Sinh",
    excerpt: "Những lưu ý quan trọng dành cho các mẹ lần đầu sinh con để bé phát triển khỏe mạnh.",
    category: "Chăm sóc bé",
    author: "Dr. Mai",
    createdAt: "12/10/2023",
    image: "https://picsum.photos/seed/baby_care/400/250"
  },
  {
    id: "2",
    slug: "dinh-duong-cho-me-bau",
    title: "Thực Đơn Dinh Dưỡng Cho Mẹ Bầu 3 Tháng Cuối",
    excerpt: "Bổ sung gì để con tăng cân nhanh mà mẹ không bị béo phì? Cùng tìm hiểu nhé.",
    category: "Mang thai",
    author: "Chuyên gia Dinh Dưỡng",
    createdAt: "10/10/2023",
    image: "https://picsum.photos/seed/pregnant/400/250"
  }
];

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Blog Mẹ & Bé</h1>
        <p className="text-gray-500">Kiến thức khoa học và kinh nghiệm thực tế</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogPosts.map(post => (
          <Link href={`/blog/${post.slug}`} key={post.id} className="group">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-pink-100 text-pink-600 text-xs px-2 py-1 rounded-full font-semibold">{post.category}</span>
                  <span className="text-xs text-gray-400">{post.createdAt}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">{post.title}</h2>
                <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}