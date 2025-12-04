import { MessageCircle, ThumbsUp } from "lucide-react";

export default function QAPage() {
  const questions = [
    { id: 1, title: "Bé 2 tuổi bị sốt 39 độ nhưng vẫn chơi bình thường, có cần uống hạ sốt không?", votes: 15, answers: 4, author: "me_bong" },
    { id: 2, title: "Xin kinh nghiệm chọn trường mầm non khu vực Cầu Giấy", votes: 8, answers: 12, author: "bo_cua_cam" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Hỏi đáp & Thảo luận</h1>
        <button className="bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors">
          Đặt câu hỏi
        </button>
      </div>

      <div className="space-y-4">
        {questions.map(q => (
          <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h3 className="font-bold text-lg text-gray-800 mb-2 hover:text-primary-600 cursor-pointer">{q.title}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1 text-primary-600 font-medium">
                <ThumbsUp size={16} /> {q.votes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle size={16} /> {q.answers} câu trả lời
              </span>
              <span>• Bởi {q.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}