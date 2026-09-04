import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import handWatch1 from "@/assets/hand-watch-1.jpg";
import handWatch2 from "@/assets/hand-watch-2.jpg";
import handWatch3 from "@/assets/hand-watch-3.jpg";
import handWatch4 from "@/assets/hand-watch-4.jpg";
import handWatch5 from "@/assets/hand-watch-5.jpg";
import handWatch6 from "@/assets/hand-watch-6.jpg";
import handWatch7 from "@/assets/hand-watch-7.jpg";
import handWatch8 from "@/assets/hand-watch-8.jpg";

const ProductCarousel = () => {
  const [activeTab, setActiveTab] = useState("bestsellers");
  const [scrollPosition, setScrollPosition] = useState(0);

  const tabs = [
    { id: "bestsellers", label: "Best Sellers" },
    { id: "mens", label: "Men's Collection" },
    { id: "womens", label: "Women's Collection" },
  ];

  const products = {
    bestsellers: [
      { id: "1", name: "Heritage Chronograph", size: "42 mm, steel on leather", price: 2999, image: handWatch1 },
      { id: "4", name: "Royal Gold Chronograph", size: "44 mm, gold on leather", price: 4599, image: handWatch4 },
      { id: "13", name: "Rose Gold Elegance", size: "36 mm, rose gold on steel", price: 2499, image: handWatch5 },
      { id: "14", name: "Pearl Essence", size: "34 mm, steel on bracelet", price: 4299, image: handWatch6 },
    ],
    mens: [
      { id: "1", name: "Heritage Chronograph", size: "42 mm, steel on leather", price: 2999, image: handWatch1 },
      { id: "2", name: "Classic Silver", size: "40 mm, steel on steel", price: 1899, image: handWatch2 },
      { id: "3", name: "Midnight Black", size: "44 mm, black PVD on leather", price: 3499, image: handWatch3 },
      { id: "4", name: "Royal Gold Chronograph", size: "44 mm, gold on leather", price: 4599, image: handWatch4 },
    ],
    womens: [
      { id: "13", name: "Rose Gold Elegance", size: "36 mm, rose gold on steel", price: 2499, image: handWatch5 },
      { id: "14", name: "Pearl Essence", size: "34 mm, steel on bracelet", price: 4299, image: handWatch6 },
      { id: "15", name: "Diamond Luxe", size: "32 mm, diamonds on gold", price: 3899, image: handWatch7 },
      { id: "16", name: "Sapphire Blue", size: "36 mm, steel on leather", price: 2199, image: handWatch8 },
    ],
  };

  const currentProducts = products[activeTab as keyof typeof products];

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("product-carousel");
    if (container) {
      const scrollAmount = 300;
      const newPosition = direction === "left" 
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: "smooth" });
      setScrollPosition(newPosition);
    }
  };

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-8 font-serif text-2xl font-light tracking-wide text-foreground md:text-3xl">
            Choose a product collection
          </h2>

          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setScrollPosition(0);
                }}
                className={`relative text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${
                  activeTab === tab.id
                    ? "text-luxury"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-luxury"
                    layoutId="activeTab"
                  />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-background/80 shadow-lg backdrop-blur-sm hover:bg-background md:flex"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-background/80 shadow-lg backdrop-blur-sm hover:bg-background md:flex"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Products */}
          <div
            id="product-carousel"
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <AnimatePresence mode="wait">
              {currentProducts.map((product, index) => (
                <motion.div
                  key={`${activeTab}-${product.id}`}
                  className="min-w-[78vw] flex-shrink-0 sm:min-w-[280px] md:min-w-[300px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="group block"
                  >
                    {/* Image */}
                    <div className="relative mb-4 aspect-square overflow-hidden bg-secondary">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Info */}
                    <div className="space-y-2 text-center">
                      <h3 className="font-serif text-lg font-light text-foreground">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {product.size}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        ₹{product.price.toLocaleString()}
                      </p>
                      <span className="inline-block border-b border-luxury pb-1 text-[10px] font-medium tracking-[0.2em] text-luxury opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        SHOP NOW
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
