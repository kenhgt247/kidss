import Link from "next/link";
import { Home, MessageCircle, Users, BookOpen, Gamepad2 } from "lucide-react";

export default function MobileNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-center justify-around z-50 pb-safe">
      <Link href="/" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-primary-500">
        <Home size={24} />
        <span className="text-[10px]">Feed</span>
      </Link>
      <Link href="/blog" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-primary-500">
        <BookOpen size={24} />
        <span className="text-[10px]">Blog</span>
      </Link>
      <Link href="/community" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-primary-500">
        <Users size={24} />
        <span className="text-[10px]">Cộng đồng</span>
      </Link>
      <Link href="/qa" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-primary-500">
        <MessageCircle size={24} />
        <span className="text-[10px]">Hỏi đáp</span>
      </Link>
      <Link href="/kids/games" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-primary-500">
        <Gamepad2 size={24} />
        <span className="text-[10px]">Game</span>
      </Link>
    </div>
  );
}