import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import handWatch2 from "@/assets/hand-watch-2.jpg";

const CollectionBanner = () => {
  return (
    <section className="relative h-[80vh] overflow-hidden">
      {/* Background with parallax effect */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <img
          src={handWatch2}
          alt="CHRONIVA Men's Collection"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container">
          <motion.div
            className="max-w-lg"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {/* Two-line title */}
            <p className="mb-2 text-[11px] font-medium tracking-[0.4em] text-white/70 uppercase">
              Men's Collection
            </p>
            <h2 className="mb-6 font-serif text-4xl font-light tracking-wide text-white md:text-5xl lg:text-6xl">
              Heritage
              <br />
              <span className="italic text-white/90">Series</span>
            </h2>

            <Link
              to="/products?category=men"
              className="group inline-flex items-center gap-3 border-b border-white/50 pb-2 text-[11px] font-medium tracking-[0.3em] text-white transition-all duration-300 hover:border-white"
            >
              DISCOVER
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

      {/* Video play hint (decorative) */}
      <motion.div
        className="absolute bottom-8 right-8 hidden items-center gap-2 text-white/60 md:flex"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
          <div className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white/80" />
        </div>
        <span className="text-[10px] font-medium tracking-[0.2em]">WATCH VIDEO</span>
      </motion.div>
    </section>
  );
};

export default CollectionBanner;
