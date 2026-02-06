import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG, NAV_ITEMS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* Contact Section */}
      <div className="bg-gray-800 py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">문의하기</h2>
            <p className="text-sm md:text-base text-gray-400">카킹에 대해 궁금한 점이 있으시면 언제든 연락주세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {/* Phone */}
            <div className="text-center p-4 md:p-6 bg-gray-700/50 rounded-xl">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#2969B0] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">고객센터</h3>
              <a href={`tel:${SITE_CONFIG.phone}`} className="text-xl md:text-2xl font-bold text-[#2969B0] hover:underline">
                {SITE_CONFIG.phone}
              </a>
              <p className="text-gray-400 text-xs md:text-sm mt-1 md:mt-2">평일 09:00 - 18:00</p>
            </div>

            {/* Email */}
            <div className="text-center p-4 md:p-6 bg-gray-700/50 rounded-xl">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#2969B0] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">이메일</h3>
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-lg md:text-xl text-[#2969B0] hover:underline">
                {SITE_CONFIG.email}
              </a>
              <p className="text-gray-400 text-xs md:text-sm mt-1 md:mt-2">24시간 접수 가능</p>
            </div>

            {/* Address */}
            <div className="text-center p-4 md:p-6 bg-gray-700/50 rounded-xl">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#2969B0] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">주소</h3>
              <p className="text-sm md:text-base text-gray-300">{SITE_CONFIG.address}</p>
              <p className="text-gray-400 text-xs md:text-sm mt-1 md:mt-2">방문 상담 가능</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="py-6 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-8">
            {/* Company Info */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <Image
                  src="/images/logo.png"
                  alt={SITE_CONFIG.name}
                  width={100}
                  height={32}
                  className="h-6 md:h-8 w-auto brightness-0 invert"
                />
              </div>
              <div className="text-gray-400 text-xs md:text-sm space-y-1">
                <p>{SITE_CONFIG.company}</p>
                <p>주소: {SITE_CONFIG.address}</p>
                <p>사업자등록번호: {SITE_CONFIG.businessNumber}</p>
                <p>통신판매업신고: {SITE_CONFIG.salesNumber}</p>
                <p>고객센터: {SITE_CONFIG.phone} | 이메일: {SITE_CONFIG.email}</p>
              </div>
            </div>

            {/* Navigation & Social */}
            <div className="lg:w-1/2 flex flex-col lg:items-end gap-4 md:gap-6">
              {/* Navigation */}
              <nav className="flex flex-wrap gap-4 md:gap-6">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-400 text-xs md:text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Social Links */}
              <div className="flex items-center gap-3 md:gap-4">
                <a
                  href={SITE_CONFIG.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 md:w-10 md:h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-600 transition-colors"
                  aria-label="회사 웹사이트"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                </a>
                <a
                  href={SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 md:w-10 md:h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 transition-colors"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-800 text-center text-gray-500 text-xs md:text-sm">
            <p>Copyrights © 2021 by K-pmc Co.,Ltd. all rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
