"use client";

import Link from "next/link";
import { Menu, Search, User as UserIcon, Bell } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  // Mock login state for UI demonstration
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white shadow-sm z-50 flex items-center justify-between px-4 md:px-8 border-b border-pink-100">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-2xl font-bold text-primary-600 tracking-tight">
          Asking<span className="text-secondary-400">.vn</span>
        </Link>
        <div className="hidden md:flex gap-6 ml-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-primary-500 transition-colors">Feed</Link>
          <Link href="/blog" className="hover:text-primary-500 transition-colors">Blog</Link>
          <Link href="/community" className="hover:text-primary-500 transition-colors">Cộng đồng</Link>
          <Link href="/qa" className="hover:text-primary-500 transition-colors">Hỏi đáp</Link>
          <Link href="/resources" className="hover:text-primary-500 transition-colors">Tài liệu</Link>
          <Link href="/kids/games" className="hover:text-primary-500 transition-colors">Kids Game</Link>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1.5 w-64">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm..." 
            className="bg-transparent border-none outline-none text-sm ml-2 w-full text-gray-700"
          />
        </div>

        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <Bell size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary-200 overflow-hidden cursor-pointer">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link 
              href="/auth/login"
              className="px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-full transition-colors"
            >
              Đăng nhập
            </Link>
            <Link 
              href="/auth/register"
              className="px-4 py-2 text-sm font-medium text-white bg-primary-500 hover:bg-primary-600 rounded-full shadow-sm transition-colors"
            >
              Đăng ký
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}