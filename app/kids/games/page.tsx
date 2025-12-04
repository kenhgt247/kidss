import Link from "next/link";
import { Gamepad2 } from "lucide-react";

export default function GamesPage() {
  const games = [
    { id: 1, title: "Học đếm số cùng Gấu", slug: "count-with-bear", color: "bg-orange-100 text-orange-600" },
    { id: 2, title: "Tô màu động vật", slug: "coloring-animals", color: "bg-purple-100 text-purple-600" },
    { id: 3, title: "Ghép hình thông minh", slug: "puzzle", color: "bg-green-100 text-green-600" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Gamepad2 className="text-pink-500" />
        Góc Bé Chơi Mà Học
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {games.map(game => (
          <Link href={`/kids/games/${game.slug}`} key={game.id} className="block group">
            <div className={`aspect-square rounded-2xl ${game.color} flex flex-col items-center justify-center p-6 transition-transform group-hover:scale-105 shadow-sm`}>
              <Gamepad2 size={48} className="mb-4 opacity-80" />
              <h3 className="font-bold text-center text-lg">{game.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}