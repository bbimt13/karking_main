import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import WhyKarking from '@/components/sections/WhyKarking';
import Plans from '@/components/sections/Plans';
import AppSection from '@/components/sections/AppSection';
import IoTSection from '@/components/sections/IoTSection';
import CTASection from '@/components/sections/CTASection';

export default function MainPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '78px' }}>
        <Hero />
        <WhyKarking />
        <Plans />
        <AppSection />
        <IoTSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
