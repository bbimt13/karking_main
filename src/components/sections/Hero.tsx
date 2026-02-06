'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HERO_SLIDES } from '@/lib/constants';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentContent = HERO_SLIDES[currentSlide];

  return (
    <section id="home" className="relative h-[400px] sm:h-[480px] md:h-[560px] w-full overflow-hidden">
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title || '카킹'}
            fill
            className="object-cover"
            priority={index === 0}
          />
          {/* Dark Overlay - 66% opacity */}
          <div className="absolute inset-0 bg-black/[0.66]" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">
        {currentContent.title && (
          <>
            <h1 className="text-xl sm:text-2xl md:text-[52px] font-bold mb-1 md:mb-2 leading-tight">
              {currentContent.title}
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-[52px] font-bold mb-4 md:mb-6 leading-tight">
              {currentContent.subtitle}
            </h2>
            <p className="text-xs sm:text-sm md:text-lg max-w-3xl mb-6 md:mb-8 text-gray-200 leading-relaxed whitespace-pre-line">
              {currentContent.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Link
                href="#plans"
                className="px-6 md:px-8 py-2 md:py-3 bg-[#2969B0] text-white text-sm md:text-base font-medium rounded-lg hover:bg-[#1e5a9a] transition-colors"
              >
                플랜 보기
              </Link>
              <Link
                href="/inquiry"
                className="px-6 md:px-8 py-2 md:py-3 bg-transparent border-2 border-white text-white text-sm md:text-base font-medium rounded-lg hover:bg-white hover:text-gray-900 transition-colors"
              >
                무상 상담 신청
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 p-1 md:p-2 text-white/50 hover:text-white/90 transition-opacity"
        aria-label="이전 슬라이드"
      >
        <svg className="w-6 h-6 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={goToNext}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 p-1 md:p-2 text-white/50 hover:text-white/90 transition-opacity"
        aria-label="다음 슬라이드"
      >
        <svg className="w-6 h-6 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 md:w-[10px] md:h-[10px] rounded-full transition-colors ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`슬라이드 ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
