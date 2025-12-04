import { MessageCircle, Heart, Share2 } from "lucide-react";
import Link from "next/link";

interface FeedPostCardProps {
  id: string;
  authorName: string;
  avatarUrl?: string;
  createdAt: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
}

export default function FeedPostCard({
  authorName,
  createdAt,
  content,
  imageUrl,
  likes,
  comments,
}: FeedPostCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-pink-50 p-4 mb-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
          <img 
            src={`https://api.dicebear.com/7.x/initials/svg?seed=${authorName}`} 
            alt={authorName}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="font-bold text-sm text-gray-900">{authorName}</h4>
          <p className="text-xs text-gray-500">{createdAt}</p>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-gray-700 text-sm whitespace-pre-wrap">{content}</p>
      </div>

      {imageUrl && (
        <div className="mb-4 rounded-lg overflow-hidden h-64 w-full">
          <img src={imageUrl} alt="Post content" className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex items-center justify-between text-gray-500 text-sm pt-3 border-t border-gray-100">
        <button className="flex items-center gap-2 hover:text-pink-500 transition-colors">
          <Heart size={18} /> <span>{likes}</span>
        </button>
        <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
          <MessageCircle size={18} /> <span>{comments} bình luận</span>
        </button>
        <button className="flex items-center gap-2 hover:text-green-500 transition-colors">
          <Share2 size={18} /> <span>Chia sẻ</span>
        </button>
      </div>
    </div>
  );
}