import { motion } from "framer-motion";

const stats = [
  { value: "50M+", label: "Orders Taken" },
  { value: "100%", label: "Calls Answered" },
  { value: "12K+", label: "Restaurants Served" },
  { value: "24/7", label: "Always Online" },
];

const StatsBar = () => {
  return (
    <section className="relative py-16 border-y border-border">
      <div className="container px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-display font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
