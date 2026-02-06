import Image from 'next/image';
import { PLAN_ITEMS, SITE_CONFIG } from '@/lib/constants';

export default function Plans() {
  return (
    <section id="plans" className="py-8 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12" data-aos="fade-up">
          <h2 className="text-xl md:text-[28px] font-bold text-[#333] mb-4">
            스마트 주차 플랜
          </h2>
          <p className="text-sm md:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
            우리 건물 상황에 딱 맞는 주차 플랜을 선택하세요!<br />
            <br />
            어떤 플랜이 필요한지 모르시면 전문가에게 문의해주세요.<br />
            무상으로 현장 분석 후 최적의 플랜을 제안드립니다.<br />
            <span className="font-bold text-[#2969B0]">T.{SITE_CONFIG.phone}</span>
          </p>
        </div>

        {/* Plans List */}
        <div className="space-y-12 md:space-y-16">
          {PLAN_ITEMS.map((plan, planIndex) => (
            <div key={plan.id} id={plan.id} data-aos="fade-up">
              {/* Plan Header with Green Line */}
              <div className="mb-4 md:mb-8">
                <hr
                  className="border-0 h-[3px] w-[60px] md:w-[100px] mb-3 md:mb-4"
                  style={{ backgroundColor: '#03d663' }}
                />
                <h3 className="text-xl md:text-[28px] font-bold text-[#333]">
                  플랜{String.fromCharCode(65 + planIndex)}. {plan.title}
                </h3>
              </div>

              {/* Banner Image - Only if available */}
              {plan.bgImage && (
                <div className="relative w-full h-[60px] sm:h-[80px] md:h-[120px] lg:h-[150px] mb-4 md:mb-8 rounded-md overflow-hidden">
                  <Image
                    src={plan.bgImage}
                    alt={plan.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Plan Content - 2 columns */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-8">
                {/* Emoji Image - Left */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="relative w-48 h-48 md:w-80 md:h-80">
                    <Image
                      src={plan.emojiImage}
                      alt={plan.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Description and Features - Right */}
                <div className="w-full md:w-1/2">
                  {/* Description - Centered */}
                  <div className="text-center mb-4 md:mb-6">
                    <p className="text-base md:text-xl font-bold text-black whitespace-pre-line leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-1 md:space-y-2 list-disc list-inside">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className="text-sm md:text-lg"
                        style={{
                          fontFamily: "'Gmarket Sans', sans-serif",
                          lineHeight: 1.9,
                          color: feature.highlight ? 'rgb(226, 80, 65)' : '#333'
                        }}
                      >
                        {feature.highlightText ? (
                          <>
                            {feature.text}
                            <span style={{ color: 'rgb(226, 80, 65)' }}>{feature.highlightText}</span>
                          </>
                        ) : (
                          feature.text
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Purchase Inquiry Button */}
        <div className="mt-8 md:mt-12 text-center">
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#2969B0] text-white font-bold rounded-lg hover:bg-[#1e5a9a] transition-colors text-base md:text-lg"
          >
            📞 구입 문의 T. {SITE_CONFIG.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
