import { FileText, Download, Lock } from "lucide-react";

export default function ResourcesPage() {
  const resources = [
    { id: 1, title: "Lịch tiêm chủng mở rộng 2024.pdf", size: "1.2 MB", free: true },
    { id: 2, title: "Thực đơn ăn dặm BLW 30 ngày.xlsx", size: "3.5 MB", free: false },
    { id: 3, title: "Sổ tay theo dõi cân nặng bé trai.pdf", size: "0.8 MB", free: true },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tài liệu nuôi dạy con</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {resources.map((res, idx) => (
          <div key={res.id} className={`p-4 flex items-center justify-between ${idx !== resources.length - 1 ? 'border-b border-gray-100' : ''}`}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="font-medium text-gray-800">{res.title}</h3>
                <p className="text-xs text-gray-500">{res.size}</p>
              </div>
            </div>
            
            <button className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${res.free ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              {res.free ? (
                <>
                  <Download size={16} /> Tải xuống
                </>
              ) : (
                <>
                  <Lock size={16} /> Đăng nhập
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}