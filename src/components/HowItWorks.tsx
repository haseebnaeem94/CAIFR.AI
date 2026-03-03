import { motion } from "framer-motion";
import { MessageSquare, Zap, TrendingUp, Phone } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Customer Calls In",
    description: "A hungry customer calls your restaurant to order or reserve",
  },
  {
    icon: MessageSquare,
    title: "AI Agent Answers",
    description: "Your voice AI greets them, takes orders, and books tables instantly",
  },
  {
    icon: Zap,
    title: "Order Hits Your Kitchen",
    description: "Details flow into your POS — accurate, fast, no mistakes",
  },
  {
    icon: TrendingUp,
    title: "You Serve More Customers",
    description: "Zero missed calls, higher revenue, happier guests",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From phone call to plated dish — fully automated, always personal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl p-6 text-center relative group hover:border-primary/30 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-xs text-primary font-display font-semibold mb-2">
                Step {i + 1}
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
