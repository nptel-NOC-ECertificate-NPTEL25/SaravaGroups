import { motion } from "framer-motion";
import { Shield, Award, BadgeCheck, Clock, Headphones, Wrench } from "lucide-react";

const trust = [
  { icon: Shield, label: "MNRE Approved" },
  { icon: Award, label: "ISO 9001 Certified" },
  { icon: BadgeCheck, label: "Tier-1 Solar Panels" },
  { icon: Clock, label: "25 Year Warranty" },
  { icon: Headphones, label: "24/7 Support" },
  { icon: Wrench, label: "Free Maintenance" },
];

const TrustSection = () => (
  <section className="py-16 border-y border-border">
    <div className="solar-section">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-8">
        <h3 className="font-display text-xl font-bold text-foreground">Certifications & Trust</h3>
      </motion.div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {trust.map((t) => (
          <div key={t.label} className="flex flex-col items-center gap-2 text-center">
            <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center">
              <t.icon className="h-7 w-7 text-primary" />
            </div>
            <span className="text-xs font-semibold text-muted-foreground">{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustSection;
