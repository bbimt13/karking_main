import Image from 'next/image';
import { IOT_SPECS } from '@/lib/constants';

export default function IoTSection() {
  return (
    <section className="py-10 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12" data-aos="fade-up">
          <h2 className="text-xl md:text-[28px] font-bold text-[#333] mb-4">
            카킹 IoT 컨트롤러
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
          {/* Text Column - Left (but appears first in mobile) */}
          <div className="w-full md:w-5/12 order-2 md:order-1" data-aos="fade-right">
            <h3 className="text-lg md:text-xl font-bold text-[#333] mb-3 md:mb-4" style={{ fontFamily: "'Gmarket Sans', sans-serif" }}>
              [주요기능]
            </h3>
            <ul className="space-y-1 md:space-y-2 list-disc list-inside">
              {IOT_SPECS.map((spec, index) => (
                <li key={index} className="text-sm md:text-lg text-[#333]" style={{ fontFamily: "'Gmarket Sans', sans-serif", lineHeight: 1.75 }}>
                  {spec.label}: {spec.value}
                </li>
              ))}
            </ul>
          </div>

          {/* Image Column - Right */}
          <div className="w-full md:w-7/12 order-1 md:order-2 flex justify-center" data-aos="fade-left">
            <div className="relative w-full max-w-[300px] md:max-w-[500px] aspect-square">
              <Image
                src="/images/iot-controller.png"
                alt="카킹 IoT 컨트롤러"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Compatibility Text */}
        <div className="mt-10 md:mt-16 text-center" data-aos="fade-up">
          <p
            className="text-base md:text-[22px] leading-relaxed"
            style={{ fontFamily: "'Gmarket Sans', sans-serif" }}
          >
            카킹 <span className="font-bold" style={{ color: 'rgb(184, 49, 47)' }}>IoT컨트롤러</span>와{' '}
            <span className="font-bold" style={{ color: 'rgb(184, 49, 47)' }}>카킹Application</span>은 완벽하게 호환되며
          </p>
          <p
            className="text-base md:text-[22px] leading-relaxed"
            style={{ fontFamily: "'Gmarket Sans', sans-serif" }}
          >
            카킹 스마트 주차차단기는 물론 기존 리모컨 차단기에도 간편하게 설치되어 스마트 주차운영이 가능합니다.
          </p>
        </div>
      </div>
    </section>
  );
}
