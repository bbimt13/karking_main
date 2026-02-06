import Image from 'next/image';
import { APP_FEATURES } from '@/lib/constants';

export default function AppSection() {
  return (
    <section id="app" className="py-10 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12" data-aos="fade-up">
          <h2 className="text-xl md:text-[28px] font-bold text-[#333] mb-4">
            카킹 Application
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
          {/* App Image - Left */}
          <div className="w-full md:w-7/12 flex justify-center" data-aos="fade-right">
            <div className="relative w-full max-w-[300px] md:max-w-[500px] aspect-[4/3]">
              <Image
                src="/images/app-screen.png"
                alt="카킹 앱"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Content - Right */}
          <div className="w-full md:w-5/12" data-aos="fade-left">
            <h3 className="text-lg md:text-xl font-bold text-[#333] mb-3 md:mb-4" style={{ fontFamily: "'Gmarket Sans', sans-serif" }}>
              [주요기능]
            </h3>
            <ul className="space-y-1 md:space-y-2 list-disc list-inside">
              {APP_FEATURES.map((feature, index) => (
                <li key={index} className="text-sm md:text-lg text-[#333]" style={{ fontFamily: "'Gmarket Sans', sans-serif", lineHeight: 1.75 }}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
