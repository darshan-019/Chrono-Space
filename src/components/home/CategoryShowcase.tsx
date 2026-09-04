import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import handWatch5 from "@/assets/hand-watch-5.jpg";
import handWatch3 from "@/assets/hand-watch-3.jpg";

const CategoryShowcase = () => {
  const categories = [
    {
      title: "Women's",
      subtitle: "Collection",
      description: "Elegant timepieces crafted for the modern woman",
      image: handWatch5,
      link: "/products?category=women",
    },
    {
      title: "Limited",
      subtitle: "Editions",
      description: "Exclusive pieces for the discerning collector",
      image: handWatch3,
      link: "/products",
    },
  ];

  return (
    <section className="grid md:grid-cols-2">
      {categories.map((category, index) => (
        <Link
          key={category.title}
          to={category.link}
          className="group relative aspect-[4/5] overflow-hidden"
        >
          {/* Image */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src={category.image}
              alt={category.title}
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
          </motion.div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-500 group-hover:opacity-80" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <p className="mb-2 text-[10px] font-medium tracking-[0.4em] text-white/60 uppercase">
                {category.description}
              </p>
              <h2 className="mb-1 font-serif text-3xl font-light text-white md:text-4xl lg:text-5xl">
                {category.title}
              </h2>
              <p className="mb-6 font-serif text-2xl font-light italic text-white/80 md:text-3xl">
                {category.subtitle}
              </p>
              <span className="inline-flex items-center gap-2 border-b border-white/50 pb-1 text-[10px] font-medium tracking-[0.3em] text-white transition-all duration-300 group-hover:border-white">
                DISCOVER →
              </span>
            </motion.div>
          </div>
        </Link>
      ))}
    </section>
  );
};

export default CategoryShowcase;
