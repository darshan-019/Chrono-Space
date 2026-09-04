import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container py-16 md:py-20">
        <motion.div
          className="grid gap-10 md:grid-cols-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Brand */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="font-serif text-2xl tracking-[0.2em]">CHRONIVA</h3>
            <p className="max-w-xs text-sm leading-relaxed text-background/60">
              Swiss excellence since 2024. Timeless elegance for the modern connoisseur.
            </p>
          </div>

          {/* Collections */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-medium tracking-[0.3em] text-background/50 uppercase">
              Collections
            </h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li>
                <Link to="/products?category=men" className="transition-colors duration-300 hover:text-background">
                  Men's Watches
                </Link>
              </li>
              <li>
                <Link to="/products?category=women" className="transition-colors duration-300 hover:text-background">
                  Women's Watches
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors duration-300 hover:text-background">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors duration-300 hover:text-background">
                  Limited Editions
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-medium tracking-[0.3em] text-background/50 uppercase">
              Customer Service
            </h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                Contact Us
              </li>
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                Find a Store
              </li>
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                Shipping & Returns
              </li>
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                FAQ
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-medium tracking-[0.3em] text-background/50 uppercase">
              Follow Us
            </h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                Instagram
              </li>
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                Facebook
              </li>
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                YouTube
              </li>
              <li className="cursor-pointer transition-colors duration-300 hover:text-background">
                Twitter
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
          <p className="text-xs text-background/40">
            © 2024 CHRONIVA. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-background/40">
            <span className="cursor-pointer transition-colors duration-300 hover:text-background/60">
              Privacy Policy
            </span>
            <span className="cursor-pointer transition-colors duration-300 hover:text-background/60">
              Terms of Service
            </span>
            <span className="cursor-pointer transition-colors duration-300 hover:text-background/60">
              Cookie Settings
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
