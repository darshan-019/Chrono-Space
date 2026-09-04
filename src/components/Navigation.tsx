import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchBar from "./SearchBar";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Men", path: "/products?category=men" },
    { name: "Women", path: "/products?category=women" },
    { name: "Collections", path: "/products" },
  ];

  // On homepage before scroll, use light text for dark hero background
  const isLightText = isHomePage && !isScrolled;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass border-b border-border py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className={`md:hidden hover:bg-transparent ${
              isLightText 
                ? "text-white hover:text-white/80" 
                : "text-foreground hover:text-foreground/80"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          {/* Left Nav - Desktop */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link text-xs font-medium tracking-[0.2em] transition-colors duration-300 ${
                  isLightText 
                    ? "text-white/90 hover:text-white nav-link-light" 
                    : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </nav>

          {/* Logo - Center */}
          <Link
            to="/"
            className={`absolute left-1/2 -translate-x-1/2 font-serif text-xl md:text-2xl tracking-[0.2em] transition-colors duration-300 ${
              isLightText 
                ? "text-white hover:text-white/80" 
                : "text-foreground hover:text-foreground/80"
            }`}
          >
            CHRONIVA
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={`hover:bg-transparent transition-colors duration-300 ${
                isLightText 
                  ? "text-white/90 hover:text-white" 
                  : "text-foreground/80 hover:text-foreground"
              }`}
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`hidden md:flex hover:bg-transparent transition-colors duration-300 ${
                isLightText 
                  ? "text-white/90 hover:text-white" 
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              <User className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`hover:bg-transparent transition-colors duration-300 ${
                isLightText 
                  ? "text-white/90 hover:text-white" 
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-full glass border-b border-border md:hidden">
            <nav className="container flex flex-col py-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-medium tracking-[0.15em] text-foreground/80 hover:text-foreground transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name.toUpperCase()}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navigation;