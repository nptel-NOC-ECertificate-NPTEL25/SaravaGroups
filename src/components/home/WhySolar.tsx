import { motion } from "framer-motion";
import { TrendingDown, Leaf, Shield, BatteryCharging, Home, Sun } from "lucide-react";

const benefits = [
  { icon: TrendingDown, title: "Reduce Bills by 90%", desc: "Slash your electricity bills dramatically with net metering and solar power." },
  { icon: Leaf, title: "Go Green", desc: "Reduce your carbon footprint by up to 1.5 tons of CO₂ per kW per year." },
  { icon: Shield, title: "25 Year Warranty", desc: "Industry-leading warranty on panels and complete installation coverage." },
  { icon: BatteryCharging, title: "Energy Independence", desc: "Store excess energy with battery solutions for 24/7 uninterrupted power." },
  { icon: Home, title: "Increase Property Value", desc: "Solar installations can increase your property value by up to 4%." },
  { icon: Sun, title: "Government Subsidy", desc: "Get up to ₹78,000 subsidy under PM Surya Ghar Yojana scheme." },
];

const WhySolar = () => (
  <section className="py-20">
    <div className="solar-section">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <div className="solar-badge-green mx-auto mb-4"><Leaf className="h-3.5 w-3.5" /> Benefits</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">Why Go Solar?</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">Join thousands of Indian homeowners and businesses making the smart switch to solar energy</p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="solar-card group cursor-default"
          >
            <div className="h-12 w-12 rounded-xl solar-gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <b.icon className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mb-2">{b.title}</h3>
            <p className="text-sm text-muted-foreground">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhySolar;
