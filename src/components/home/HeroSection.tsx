import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import handWatch4 from "@/assets/hand-watch-4.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#f8f6f3]">
      {/* Background Image with Ken Burns */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      >
        <img
          src={handWatch4}
          alt="CHRONIVA Luxury Timepiece"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container">
          <div className="max-w-xl">
            {/* Overline */}
            <motion.p
              className="mb-5 text-[10px] font-medium tracking-[0.28em] text-white/70 uppercase sm:mb-6 sm:text-[11px] sm:tracking-[0.4em]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              New Collection 2024
            </motion.p>

            {/* Two-line title like Omega */}
            <motion.div
              className="mb-7 space-y-1 sm:mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h1 className="font-serif text-4xl font-light tracking-wide text-white sm:text-5xl md:text-6xl lg:text-7xl">
                CHRONIVA
              </h1>
              <p className="font-serif text-2xl font-light italic tracking-wide text-white/90 sm:text-3xl md:text-4xl lg:text-5xl">
                Royal Collection
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 border-b border-white/50 pb-2 text-[10px] font-medium tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:text-white sm:gap-3 sm:text-[11px] sm:tracking-[0.3em]"
              >
                DISCOVER THE COLLECTION
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-white/60" />
        </motion.div>
      </motion.div>

      {/* Side Text */}
      <motion.div
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 -rotate-90 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="text-[10px] font-medium tracking-[0.4em] text-white/40">
          SWISS EXCELLENCE SINCE 2024
        </span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
