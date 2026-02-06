import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const DETAIL_IMAGES = [
  '/images/detail-1.jpg',
  '/images/detail-2.jpg',
  '/images/detail-3.jpg',
  '/images/detail-4.jpg',
  '/images/detail-5.jpg',
  '/images/detail-6.jpg',
  '/images/detail-7.jpg',
  '/images/detail-8.jpg',
  '/images/detail-9.jpg',
  '/images/detail-10.jpg',
  '/images/detail-11.jpg',
  '/images/detail-12.jpg',
];

export default function DetailPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '78px' }}>
        {/* Image Gallery Section */}
        <section className="py-5 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="space-y-4">
              {DETAIL_IMAGES.map((src, index) => (
                <div
                  key={index}
                  className="relative w-full rounded-[10px] overflow-hidden"
                >
                  <Image
                    src={src}
                    alt={`상세 이미지 ${index + 1}`}
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="pt-5 pb-20 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="relative w-full">
              <Image
                src="/images/detail-cta.jpg"
                alt="문의하기"
                width={1920}
                height={304}
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
