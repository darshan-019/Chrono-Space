import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, ChevronLeft, Truck, Shield, RotateCcw } from "lucide-react";
import handWatch1 from "@/assets/hand-watch-1.jpg";
import handWatch2 from "@/assets/hand-watch-2.jpg";
import handWatch3 from "@/assets/hand-watch-3.jpg";
import handWatch4 from "@/assets/hand-watch-4.jpg";
import handWatch5 from "@/assets/hand-watch-5.jpg";
import handWatch6 from "@/assets/hand-watch-6.jpg";
import handWatch7 from "@/assets/hand-watch-7.jpg";
import handWatch8 from "@/assets/hand-watch-8.jpg";

const ProductDetail = () => {
  const { id } = useParams();

  // Mock product data with updated prices (₹500-₹5000 range)
  const products: Record<
    string,
    {
      name: string;
      price: number;
      image: string;
      category: string;
      description: string;
      features: string[];
    }
  > = {
    "1": {
      name: "Heritage Chronograph",
      price: 2999,
      image: handWatch1,
      category: "Men's Collection",
      description:
        "A stunning timepiece that combines classic design with modern precision. Featuring a sophisticated chronograph movement and premium leather strap.",
      features: [
        "Swiss-inspired movement",
        "Water resistant to 50m",
        "Genuine leather strap",
        "Sapphire crystal glass",
        "2-year warranty",
      ],
    },
    "2": {
      name: "Classic Silver",
      price: 1999,
      image: handWatch2,
      category: "Men's Collection",
      description:
        "Elegant and timeless, this silver watch features a stainless steel bracelet and minimalist dial design perfect for any occasion.",
      features: [
        "Stainless steel construction",
        "Date display",
        "Scratch-resistant glass",
        "Water resistant to 30m",
        "2-year warranty",
      ],
    },
    "3": {
      name: "Vintage Explorer",
      price: 2499,
      image: handWatch3,
      category: "Men's Collection",
      description:
        "Inspired by vintage exploration timepieces, this watch features a warm leather strap and classic dial with luminous hands.",
      features: [
        "Automatic movement",
        "Premium leather strap",
        "Luminous hands",
        "Water resistant to 100m",
        "3-year warranty",
      ],
    },
    "4": {
      name: "Royal Gold Chronograph",
      price: 4599,
      image: handWatch4,
      category: "Men's Collection",
      description:
        "A luxurious gold-tone chronograph with black dial and premium leather strap. This statement piece exudes sophistication and prestige.",
      features: [
        "Gold-plated case",
        "Multi-function chronograph",
        "Italian leather strap",
        "Water resistant to 100m",
        "3-year warranty",
      ],
    },
    "5": {
      name: "Diamond Prestige",
      price: 4999,
      image: handWatch5,
      category: "Men's Collection",
      description:
        "The epitome of luxury. Rose gold case adorned with premium crystals, featuring an elegant dial and leather strap.",
      features: [
        "Rose gold plating",
        "Premium crystal embellishments",
        "Date display",
        "Water resistant to 30m",
        "5-year warranty",
      ],
    },
    "6": {
      name: "Azure Blue Elite",
      price: 3499,
      image: handWatch6,
      category: "Men's Collection",
      description:
        "A modern classic with stunning blue dial and mesh bracelet. Perfect for the contemporary gentleman who values elegance.",
      features: [
        "Stainless steel mesh bracelet",
        "Sapphire crystal",
        "Anti-reflective coating",
        "Water resistant to 50m",
        "2-year warranty",
      ],
    },
    "7": {
      name: "Skeleton Masterpiece",
      price: 3999,
      image: handWatch7,
      category: "Men's Collection",
      description:
        "Experience watchmaking artistry with this skeleton automatic timepiece. Every gear and spring visible through the transparent dial.",
      features: [
        "Automatic skeleton movement",
        "Visible mechanical components",
        "Premium leather strap",
        "Water resistant to 30m",
        "5-year warranty",
      ],
    },
    "8": {
      name: "Black Ceramic Luxury",
      price: 3299,
      image: handWatch8,
      category: "Men's Collection",
      description:
        "Bold and sophisticated, this black ceramic watch with gold accents makes a powerful statement of modern luxury.",
      features: [
        "Scratch-resistant ceramic",
        "Gold-tone details",
        "Multi-function display",
        "Water resistant to 100m",
        "3-year warranty",
      ],
    },
    "9": {
      name: "Midnight Classic",
      price: 1499,
      image: handWatch1,
      category: "Men's Collection",
      description: "A timeless classic with midnight blue dial and leather strap for everyday elegance.",
      features: ["Quartz movement", "Leather strap", "Water resistant to 30m", "1-year warranty"],
    },
    "10": {
      name: "Executive Pro",
      price: 2799,
      image: handWatch3,
      category: "Men's Collection",
      description: "Professional elegance for the modern executive. Features a sleek design with precision movement.",
      features: ["Swiss quartz", "Sapphire crystal", "Stainless steel", "Water resistant to 50m", "2-year warranty"],
    },
    "11": {
      name: "Titan Series",
      price: 3599,
      image: handWatch7,
      category: "Men's Collection",
      description: "Built for strength and style. The Titan Series combines robust construction with refined aesthetics.",
      features: ["Titanium case", "Automatic movement", "Anti-scratch coating", "Water resistant to 100m", "3-year warranty"],
    },
    "12": {
      name: "Noir Edition",
      price: 2899,
      image: handWatch8,
      category: "Men's Collection",
      description: "A bold statement in black. The Noir Edition features an all-black design with subtle gold accents.",
      features: ["Black PVD coating", "Japanese movement", "Leather strap", "Water resistant to 50m", "2-year warranty"],
    },
    "13": {
      name: "Rose Gold Elegance",
      price: 2499,
      image: handWatch2,
      category: "Women's Collection",
      description: "Feminine sophistication meets timeless elegance. A rose gold masterpiece for the modern woman.",
      features: ["Rose gold plating", "Crystal embellishments", "Mesh bracelet", "Water resistant to 30m", "2-year warranty"],
    },
    "14": {
      name: "Pearl Essence",
      price: 4299,
      image: handWatch5,
      category: "Women's Collection",
      description: "Inspired by the ocean's treasures. Features a mother-of-pearl dial with diamond hour markers.",
      features: ["Mother-of-pearl dial", "Diamond markers", "Ceramic bracelet", "Water resistant to 50m", "3-year warranty"],
    },
    "15": {
      name: "Silver Moon",
      price: 1299,
      image: handWatch2,
      category: "Women's Collection",
      description: "Minimalist beauty under the moonlight. A sleek silver design perfect for everyday wear.",
      features: ["Japanese quartz", "Stainless steel", "Slim profile", "Water resistant to 30m", "1-year warranty"],
    },
    "16": {
      name: "Golden Hour",
      price: 3899,
      image: handWatch4,
      category: "Women's Collection",
      description: "Capture the magic of golden hour. This luxurious timepiece radiates warmth and elegance.",
      features: ["18K gold plating", "Sapphire crystal", "Italian leather strap", "Water resistant to 50m", "3-year warranty"],
    },
    "17": {
      name: "Sapphire Dreams",
      price: 3199,
      image: handWatch6,
      category: "Women's Collection",
      description: "Deep blue sapphire dial with sparkling crystal accents. A dream for the sophisticated woman.",
      features: ["Sapphire dial", "Crystal bezel", "Mesh bracelet", "Water resistant to 30m", "2-year warranty"],
    },
    "18": {
      name: "Crystal Luxe",
      price: 2799,
      image: handWatch5,
      category: "Women's Collection",
      description: "Adorned with premium crystals for maximum sparkle. The ultimate statement of feminine luxury.",
      features: ["Swarovski crystals", "Rose gold accents", "Leather strap", "Water resistant to 30m", "2-year warranty"],
    },
    "19": {
      name: "Velvet Rose",
      price: 1899,
      image: handWatch2,
      category: "Women's Collection",
      description: "Soft and romantic, like velvet petals. A delicate timepiece with a rose-tinted charm.",
      features: ["Rose gold case", "Velvet strap", "Slim design", "Water resistant to 30m", "1-year warranty"],
    },
    "20": {
      name: "Eternal Grace",
      price: 4599,
      image: handWatch4,
      category: "Women's Collection",
      description: "Timeless grace that transcends trends. An heirloom-quality watch for generations.",
      features: ["18K gold plating", "Diamond accents", "Sapphire crystal", "Water resistant to 50m", "5-year warranty"],
    },
    "21": {
      name: "Diamond Aura",
      price: 4999,
      image: handWatch5,
      category: "Women's Collection",
      description: "Surrounded by an aura of diamonds. Our most luxurious women's timepiece.",
      features: ["Diamond-set bezel", "Mother-of-pearl dial", "White gold accents", "Water resistant to 30m", "5-year warranty"],
    },
    "22": {
      name: "Celestial Beauty",
      price: 3499,
      image: handWatch6,
      category: "Women's Collection",
      description: "Inspired by the night sky. Features a starry dial that captures celestial wonder.",
      features: ["Starry dial design", "Stainless steel", "Crystal markers", "Water resistant to 50m", "2-year warranty"],
    },
    "23": {
      name: "Ivory Classic",
      price: 1599,
      image: handWatch2,
      category: "Women's Collection",
      description: "Pure and classic ivory aesthetics. A versatile piece for any occasion.",
      features: ["Ivory dial", "Leather strap", "Japanese movement", "Water resistant to 30m", "1-year warranty"],
    },
    "24": {
      name: "Luxe Petite",
      price: 2199,
      image: handWatch4,
      category: "Women's Collection",
      description: "Small but mighty in style. A petite watch with big luxury appeal.",
      features: ["Compact case", "Gold plating", "Crystal accents", "Water resistant to 30m", "2-year warranty"],
    },
  };

  const product = products[id || "1"];

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center space-y-6">
          <h1 className="font-serif text-3xl font-light">Product Not Found</h1>
          <Button 
            variant="outline" 
            className="rounded-full px-8 text-xs tracking-[0.2em]"
            asChild
          >
            <Link to="/products">BACK TO COLLECTION</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-28">
        {/* Breadcrumb */}
        <div className="container mb-8">
          <Link 
            to="/products" 
            className="inline-flex items-center text-xs font-medium tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            BACK TO COLLECTION
          </Link>
        </div>

        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Product Image */}
            <div className="relative aspect-[3/4] overflow-hidden bg-secondary/50">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="lg:py-8 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground">
                  {product.category.toUpperCase()}
                </p>
                <h1 className="font-serif text-3xl font-light md:text-4xl">
                  {product.name}
                </h1>
                <p className="text-2xl font-medium">₹{product.price.toLocaleString('en-IN')}</p>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              <div className="space-y-4">
                <h3 className="text-xs font-medium tracking-[0.2em]">FEATURES</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-muted-foreground">
                      <span className="mr-3 h-1 w-1 rounded-full bg-foreground/40" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="flex-1 rounded-full bg-foreground text-background hover:bg-foreground/90 text-xs tracking-[0.15em]"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  ADD TO CART
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-4"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>

              {/* Service Features */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div className="text-center space-y-2">
                  <Truck className="h-5 w-5 mx-auto text-muted-foreground" />
                  <p className="text-[10px] font-medium tracking-wider">FREE SHIPPING</p>
                </div>
                <div className="text-center space-y-2">
                  <Shield className="h-5 w-5 mx-auto text-muted-foreground" />
                  <p className="text-[10px] font-medium tracking-wider">2 YEAR WARRANTY</p>
                </div>
                <div className="text-center space-y-2">
                  <RotateCcw className="h-5 w-5 mx-auto text-muted-foreground" />
                  <p className="text-[10px] font-medium tracking-wider">30-DAY RETURNS</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 bg-primary text-primary-foreground">
          <div className="container py-12">
            <div className="text-center">
              <h3 className="font-serif text-xl tracking-[0.2em] mb-4">CHRONIVA</h3>
              <p className="text-sm text-primary-foreground/70">
                © 2024 CHRONIVA. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ProductDetail;
