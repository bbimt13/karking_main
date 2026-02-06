'use client';

import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function InquiryPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '78px' }}>
        <section className="relative py-8 md:py-16 min-h-screen">
          {/* Background Image */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/inquiry-bg.jpg"
              alt="배경"
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative z-10 w-full max-w-[640px] md:max-w-[700px] mx-auto px-2 md:px-4">
            {/* Google Form Embed */}
            <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSeEW6Ak9A241MU2BH12UDuuT-b7h1Bda5DTl1zMAtjj_IrY-Q/viewform?embedded=true"
                className="w-full"
                style={{
                  border: 0,
                  height: '1600px'
                }}
                title="카킹 상담 신청서"
              >
                로드 중…
              </iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
