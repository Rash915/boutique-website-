import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutUs } from '../components/AboutUs';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { PromoCards } from '../components/PromoCards';
import { FeaturedCollections } from '../components/FeaturedCollections';
import { EditorialEleganceShowcase } from '../components/EditorialEleganceShowcase';
import { KurtisSection } from '../components/KurtisSection';
import { SareesLehengas } from '../components/SareesLehengas';
import { PromotionalCards } from '../components/PromotionalCards';
import { AariBlouseShowcase } from '../components/AariBlouseShowcase';
import { Testimonials } from '../components/Testimonials';
import { KidsCollectionsHero } from '../components/KidsCollectionsHero';
import { InstagramGallery } from '../components/InstagramGallery';
import { CustomOrder } from '../components/CustomOrder';
import { Newsletter } from '../components/Newsletter';

export const HomePage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      <AboutUs />
      <WhyChooseUs />
      <PromoCards />
      <FeaturedCollections />
      <EditorialEleganceShowcase />
      <KurtisSection />
      <SareesLehengas />
      <PromotionalCards />
      <AariBlouseShowcase />
      <Testimonials />
      <KidsCollectionsHero />
      <InstagramGallery />
      <CustomOrder />
      <Newsletter />
    </div>
  );
};
