import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import handWatch4 from "@/assets/hand-watch-4.jpg";

const StorySection = () => {
  return (
    <section className="bg-[#f8f6f3]">
      <div className="grid items-center md:grid-cols-2">
        {/* Image */}
        <motion.div
          className="relative aspect-square overflow-hidden md:aspect-auto md:h-full"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <img
            src={handWatch4}
            alt="CHRONIVA Craftsmanship"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          className="flex items-center justify-center p-12 md:p-16 lg:p-24"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="max-w-md text-center md:text-left">
            <motion.p
              className="mb-4 text-[11px] font-medium tracking-[0.4em] text-luxury uppercase"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Our Heritage
            </motion.p>

            <motion.h2
              className="mb-6 font-serif text-3xl font-light text-foreground md:text-4xl lg:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              The Art of
              <br />
              <span className="italic">Swiss Watchmaking</span>
            </motion.h2>

            <motion.p
              className="mb-8 leading-relaxed text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Since 2024, CHRONIVA has been dedicated to creating timepieces of 
              exceptional quality. Our master craftsmen combine centuries-old 
              techniques with cutting-edge innovation to produce watches that 
              are truly timeless.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <Link
                to="/products"
                className="group inline-flex items-center gap-3 border-b border-foreground/30 pb-2 text-[11px] font-medium tracking-[0.3em] text-foreground transition-all duration-300 hover:border-foreground"
              >
                DISCOVER OUR STORY
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StorySection;
