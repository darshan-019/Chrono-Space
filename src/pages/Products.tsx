import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import ProductCard from "@/components/ProductCard";
import handWatch1 from "@/assets/hand-watch-1.jpg";
import handWatch2 from "@/assets/hand-watch-2.jpg";
import handWatch3 from "@/assets/hand-watch-3.jpg";
import handWatch4 from "@/assets/hand-watch-4.jpg";
import handWatch5 from "@/assets/hand-watch-5.jpg";
import handWatch6 from "@/assets/hand-watch-6.jpg";
import handWatch7 from "@/assets/hand-watch-7.jpg";
import handWatch8 from "@/assets/hand-watch-8.jpg";

const Products = () => {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  useEffect(() => {
    const category = searchParams.get("category");
    setActiveCategory(category || "all");
  }, [searchParams]);

  const allProducts = [
    // Men's Watches - 12 products
    { id: "1", name: "Heritage Chronograph", price: 2999, image: handWatch1, category: "men", badge: "bestseller" as const },
    { id: "2", name: "Classic Silver", price: 1999, image: handWatch2, category: "men" },
    { id: "3", name: "Vintage Explorer", price: 2499, image: handWatch3, category: "men" },
    { id: "4", name: "Royal Gold Chronograph", price: 4599, image: handWatch4, category: "men", badge: "new" as const },
    { id: "5", name: "Diamond Prestige", price: 4999, image: handWatch5, category: "men", badge: "bestseller" as const },
    { id: "6", name: "Azure Blue Elite", price: 3499, image: handWatch6, category: "men" },
    { id: "7", name: "Skeleton Masterpiece", price: 3999, image: handWatch7, category: "men", badge: "new" as const },
    { id: "8", name: "Black Ceramic Luxury", price: 3299, image: handWatch8, category: "men" },
    { id: "9", name: "Midnight Classic", price: 1499, image: handWatch1, category: "men" },
    { id: "10", name: "Executive Pro", price: 2799, image: handWatch3, category: "men" },
    { id: "11", name: "Titan Series", price: 3599, image: handWatch7, category: "men" },
    { id: "12", name: "Noir Edition", price: 2899, image: handWatch8, category: "men" },
    // Women's Watches - 12 products
    { id: "13", name: "Rose Gold Elegance", price: 2499, image: handWatch2, category: "women", badge: "bestseller" as const },
    { id: "14", name: "Pearl Essence", price: 4299, image: handWatch5, category: "women", badge: "new" as const },
    { id: "15", name: "Silver Moon", price: 1299, image: handWatch2, category: "women" },
    { id: "16", name: "Golden Hour", price: 3899, image: handWatch4, category: "women" },
    { id: "17", name: "Sapphire Dreams", price: 3199, image: handWatch6, category: "women" },
    { id: "18", name: "Crystal Luxe", price: 2799, image: handWatch5, category: "women", badge: "bestseller" as const },
    { id: "19", name: "Velvet Rose", price: 1899, image: handWatch2, category: "women" },
    { id: "20", name: "Eternal Grace", price: 4599, image: handWatch4, category: "women", badge: "new" as const },
    { id: "21", name: "Diamond Aura", price: 4999, image: handWatch5, category: "women" },
    { id: "22", name: "Celestial Beauty", price: 3499, image: handWatch6, category: "women" },
    { id: "23", name: "Ivory Classic", price: 1599, image: handWatch2, category: "women" },
    { id: "24", name: "Luxe Petite", price: 2199, image: handWatch4, category: "women" },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  const categoryLabels: Record<string, string> = {
    all: "All Watches",
    men: "Men's Watches",
    women: "Women's Watches",
  };

  const categories = [
    { id: "all", label: "All" },
    { id: "men", label: "Men" },
    { id: "women", label: "Women" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Header */}
      <div className="pt-32 pb-20 border-b border-border bg-secondary">
        <div className="container text-center">
          <p className="mb-4 text-xs font-medium tracking-[0.3em] text-luxury fade-up">
            {filteredProducts.length} PRODUCTS
          </p>
          <h1 className="font-serif text-4xl font-light md:text-5xl lg:text-6xl text-foreground fade-up" style={{ animationDelay: '0.1s' }}>
            {categoryLabels[activeCategory] || "Our Collection"}
          </h1>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-[72px] z-40 bg-background border-b border-border">
        <div className="container py-5">
          <div className="flex items-center justify-center gap-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs font-medium tracking-[0.2em] transition-all duration-300 pb-1 border-b-2 ${
                  activeCategory === cat.id
                    ? "border-luxury text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.label.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 stagger-children">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              category={product.category === "men" ? "Men's Collection" : "Women's Collection"}
              badge={product.badge}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground text-background">
        <div className="container py-16">
          <div className="text-center">
            <h3 className="font-serif text-2xl tracking-[0.15em] mb-4">CHRONIVA</h3>
            <p className="text-sm text-background/60">
              © 2024 CHRONIVA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Products;
