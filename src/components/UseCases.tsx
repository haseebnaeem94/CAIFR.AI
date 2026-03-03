import { motion } from "framer-motion";

const useCases = [
  {
    title: "Phone Orders",
    stat: "3x",
    statLabel: "more orders handled",
    description:
      "AI answers every call, takes accurate orders with upsells, and sends them straight to your kitchen — no hold times.",
  },
  {
    title: "Table Reservations",
    stat: "95%",
    statLabel: "booking accuracy",
    description:
      "Voice AI manages reservations, sends confirmations, and handles cancellations — freeing your host staff for guests.",
  },
  {
    title: "Customer Retention",
    stat: "60%",
    statLabel: "more repeat orders",
    description:
      "Automated follow-ups, loyalty reminders, and personalized offers via SMS and WhatsApp keep diners coming back.",
  },
];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-24 relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Built for <span className="gradient-text">Restaurants</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See how restaurants are boosting revenue and cutting missed calls with AI voice agents.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px] group-hover:bg-primary/10 transition-colors" />
              <div className="relative z-10">
                <span className="text-xs font-display font-semibold text-primary uppercase tracking-wider">
                  {uc.title}
                </span>
                <div className="mt-4 mb-2">
                  <span className="text-5xl font-display font-bold gradient-text">
                    {uc.stat}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground mb-4">
                  {uc.statLabel}
                </div>
                <p className="text-sm text-secondary-foreground leading-relaxed">
                  {uc.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
