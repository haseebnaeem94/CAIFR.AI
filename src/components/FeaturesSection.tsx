import { motion } from "framer-motion";
import {
  Phone,
  MessageSquare,
  BarChart3,
  CreditCard,
  Globe,
  Bot,
} from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "AI Phone Ordering",
    description:
      "Human-like voice agents take phone orders accurately — upselling sides, handling modifications, and confirming details automatically.",
  },
  {
    icon: MessageSquare,
    title: "Reservation Management",
    description:
      "AI handles booking requests via phone, WhatsApp, and your website. Automatic confirmations and reminders included.",
  },
  {
    icon: Bot,
    title: "Menu Q&A Chatbot",
    description:
      "Answer questions about allergens, ingredients, hours, and specials instantly — across all your channels.",
  },
  {
    icon: BarChart3,
    title: "Customer Insights",
    description:
      "Track repeat customers, popular dishes, peak hours, and order trends to make smarter menu and staffing decisions.",
  },
  {
    icon: CreditCard,
    title: "Payment & POS Integration",
    description:
      "Orders flow directly into your POS. Accept payments over the phone and sync everything in real time.",
  },
  {
    icon: Globe,
    title: "Online Ordering Pages",
    description:
      "Launch a branded online ordering page in minutes. No commissions, no middlemen — just your food, your customers.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Everything Your Restaurant{" "}
            <span className="gradient-text">Needs</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            AI voice agents and smart automation built specifically for restaurants.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
