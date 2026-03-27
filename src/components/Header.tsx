"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-xl font-bold text-primary">
            한빛미디어 <span className="text-accent">B2B</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#guide" className="text-sm text-text-secondary hover:text-primary transition-colors">
              교육 가이드
            </a>
            <a href="#courses" className="text-sm text-text-secondary hover:text-primary transition-colors">
              플래그십 과정
            </a>
            <a href="#roadmap" className="text-sm text-text-secondary hover:text-primary transition-colors">
              교육 로드맵
            </a>
            <a href="#contact" className="text-sm text-text-secondary hover:text-primary transition-colors">
              교육 문의
            </a>
            <a
              href="#download"
              className="px-5 py-2 bg-accent text-white text-sm font-semibold rounded-lg hover:bg-accent-light transition-colors"
            >
              무료 가이드 받기
            </a>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴 열기"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100 flex flex-col gap-4">
            <a href="#guide" className="text-sm text-text-secondary" onClick={() => setMenuOpen(false)}>교육 가이드</a>
            <a href="#courses" className="text-sm text-text-secondary" onClick={() => setMenuOpen(false)}>플래그십 과정</a>
            <a href="#roadmap" className="text-sm text-text-secondary" onClick={() => setMenuOpen(false)}>교육 로드맵</a>
            <a href="#contact" className="text-sm text-text-secondary" onClick={() => setMenuOpen(false)}>교육 문의</a>
            <a href="#download" className="px-5 py-2 bg-accent text-white text-sm font-semibold rounded-lg text-center" onClick={() => setMenuOpen(false)}>
              무료 가이드 받기
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
