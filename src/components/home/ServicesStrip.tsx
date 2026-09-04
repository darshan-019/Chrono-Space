import { motion } from "framer-motion";

const ServicesStrip = () => {
  const services = [
    { title: "Free Shipping", desc: "On orders over ₹3,000" },
    { title: "2 Year Warranty", desc: "International guarantee" },
    { title: "Secure Payment", desc: "100% protected checkout" },
    { title: "Expert Support", desc: "24/7 dedicated service" },
  ];

  return (
    <section className="border-y border-border bg-background">
      <div className="container py-12 md:py-16">
        <motion.div
          className="grid gap-8 text-center sm:grid-cols-2 md:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {services.map((item, i) => (
            <motion.div
              key={i}
              className="space-y-2"
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <h3 className="text-xs font-medium tracking-[0.15em] text-foreground uppercase">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesStrip;
