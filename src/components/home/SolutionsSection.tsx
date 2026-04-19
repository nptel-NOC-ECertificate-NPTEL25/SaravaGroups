import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Building2, Factory, BatteryCharging, Car, ArrowRight } from "lucide-react";

const solutions = [
  { icon: Home, title: "Residential Solar", desc: "3kW–10kW rooftop systems for homes. Save up to ₹1 lakh/year.", tag: "Most Popular", href: "/solutions" },
  { icon: Building2, title: "Commercial Solar", desc: "10kW–100kW systems for offices, shops, and commercial buildings.", tag: "Best ROI", href: "/solutions" },
  { icon: Factory, title: "Industrial Solar", desc: "100kW+ large-scale installations for factories and warehouses.", tag: "Enterprise", href: "/solutions" },
  { icon: BatteryCharging, title: "Battery Storage", desc: "Store excess solar energy for use during nights and power cuts.", tag: "New", href: "/solutions" },
  { icon: Car, title: "EV Solar Charging", desc: "Solar-powered EV charging stations for homes and businesses.", tag: "Trending", href: "/solutions" },
];

const SolutionsSection = () => (
  <section className="py-20 bg-muted">
    <div className="solar-section">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <div className="solar-badge mx-auto mb-4">Our Solutions</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">Solar Solutions for Every Need</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">From homes to factories, we design and install customized solar systems</p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {solutions.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="solar-card group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:solar-gradient-bg transition-all">
                <s.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <span className="solar-badge text-[10px]">{s.tag}</span>
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
            <Link to={s.href} className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Button variant="solar" size="lg" asChild>
          <Link to="/solutions">View All Solutions <ArrowRight className="h-5 w-5 ml-1" /></Link>
        </Button>
      </div>
    </div>
  </section>
);

export default SolutionsSection;
