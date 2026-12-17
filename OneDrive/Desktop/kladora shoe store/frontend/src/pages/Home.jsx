import IntroSplash from '../components/IntroSplash';
import Header from '../components/Header';
import Hero from '../components/Hero';
import TrustedBrands from '../components/TrustedBrands';
import TrendingProducts from '../components/TrendingProducts';
import ProductFeatures from '../components/ProductFeatures';
import ChooseYourVibe from '../components/ChooseYourVibe';
import OurCollection from '../components/OurCollection';
import Testimonials from '../components/Testimonials';
import LimitedDrop from '../components/LimitedDrop';
import Footer from '../components/Footer';
import MtumbaHome from '../components/MtumbaHome';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <IntroSplash>
       <SEO
         title="Kladora | Shop Every Shoe, All in One Place"
         description="Browse and order sneakers and secondhand Mtumba finds from every brand you love — all on one platform. Fast checkout, real reviews, new drops weekly."
      />
      <div className="bg-[var(--kd-bg)] min-h-screen">
        <Header />
        <Hero />
        <TrustedBrands />
        <TrendingProducts />
        <ProductFeatures />
        <MtumbaHome />
        <ChooseYourVibe />
        <OurCollection />
        <Testimonials />
        <LimitedDrop />
        <Footer />
      </div>
    </IntroSplash>
  );
}