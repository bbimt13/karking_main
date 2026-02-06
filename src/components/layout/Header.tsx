'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm"
      style={{ height: '78px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link href="/" className="flex items-center" style={{ lineHeight: '78px' }}>
            <Image
              src="/images/logo.png"
              alt={SITE_CONFIG.name}
              width={135}
              height={45}
              className="h-[45px] w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center" style={{ height: '78px' }}>
            {NAV_ITEMS.map((item) => (
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 font-medium text-gray-700 transition-colors hover:text-[#2969B0]"
                  style={{ lineHeight: '78px' }}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 font-medium text-gray-700 transition-colors hover:text-[#2969B0]"
                  style={{ lineHeight: '78px' }}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="메뉴"
          >
            <div className="flex flex-col gap-1.5">
              <span className="block w-6 h-0.5 bg-gray-700" />
              <span className="block w-6 h-0.5 bg-gray-700" />
              <span className="block w-6 h-0.5 bg-gray-700" />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden absolute left-0 right-0 top-[78px] bg-white shadow-md">
            <div className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-4 text-gray-700 font-medium hover:text-[#2969B0] hover:bg-gray-50 border-b border-gray-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-6 py-4 text-gray-700 font-medium hover:text-[#2969B0] hover:bg-gray-50 border-b border-gray-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
