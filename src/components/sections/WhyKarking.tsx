import Image from 'next/image';
import { WHY_KARKING_ITEMS, PROMO_ITEMS } from '@/lib/constants';

export default function WhyKarking() {
  return (
    <section id="why-karking" className="bg-white">
      {/* Section Header */}
      <div className="pt-6 md:pt-10 pb-4 md:pb-5 px-4" data-aos="fade-up">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-1 h-6 md:h-8 bg-[#333]" />
            <h2 className="text-xl md:text-[28px] font-bold text-[#333]">
              카킹의 필요성
            </h2>
          </div>
        </div>
      </div>

      {/* 4 Cards Grid */}
      <div className="py-6 md:py-10 px-4 pb-12 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {WHY_KARKING_ITEMS.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-[#e5e5e5] overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3 md:p-4 px-4 md:px-5">
                  <h3 className="text-base md:text-lg font-bold text-[#333] mb-1 md:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#2969B0] text-sm md:text-lg whitespace-pre-line leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Promo Section with Background Image */}
      <div className="relative py-8 md:py-10 pb-16 md:pb-24">
        <Image
          src="/images/promo-bg.jpg"
          alt="배경"
          fill
          className="object-cover object-center"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {PROMO_ITEMS.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg overflow-hidden shadow-lg"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                {/* Card Image */}
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Card Content */}
                <div className="p-4 md:p-6 text-center">
                  <h3 className="text-lg md:text-xl font-bold text-[#333] mb-2 md:mb-4">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
