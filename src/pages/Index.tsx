import Navigation from "@/components/Navigation";
import HeroSection from "@/components/home/HeroSection";
import ProductCarousel from "@/components/home/ProductCarousel";
import CollectionBanner from "@/components/home/CollectionBanner";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import StorySection from "@/components/home/StorySection";
import ServicesStrip from "@/components/home/ServicesStrip";
import Footer from "@/components/home/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ProductCarousel />
      <CollectionBanner />
      <CategoryShowcase />
      <StorySection />
      <ServicesStrip />
      <Footer />
    </div>
  );
};

export default Index;
