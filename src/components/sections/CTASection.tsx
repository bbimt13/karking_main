import Link from 'next/link';
import Image from 'next/image';

export default function CTASection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-bg.jpg"
          alt="CTA 배경"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center" data-aos="fade-up">
        <h2
          className="text-lg md:text-[30px] font-bold text-white mb-3 md:mb-4"
          style={{ fontFamily: "'Gmarket Sans', sans-serif" }}
        >
          부담없이 연락주시면 친절하게 상담해드리겠습니다!
        </h2>
        <p
          className="text-base md:text-[24px] font-bold text-white mb-6 md:mb-8"
          style={{ fontFamily: "'Gmarket Sans', sans-serif" }}
        >
          지금 바로 시작하세요!
        </p>
        <Link
          href="/inquiry"
          className="inline-block px-6 md:px-10 py-3 md:py-4 text-white font-bold rounded-[5px] text-sm md:text-lg transition-colors hover:opacity-90"
          style={{
            backgroundColor: 'rgb(71, 137, 231)',
            fontFamily: "'Gmarket Sans', sans-serif"
          }}
        >
          무상 상담 신청하기
        </Link>
      </div>
    </section>
  );
}
