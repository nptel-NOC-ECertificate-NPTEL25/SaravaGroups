import { motion } from "framer-motion";
import { ClipboardCheck, Ruler, Hammer, Zap, CheckCircle } from "lucide-react";

const steps = [
  { icon: ClipboardCheck, title: "Free Consultation", desc: "Our solar experts assess your energy needs and roof suitability." },
  { icon: Ruler, title: "Custom Design", desc: "We design an optimized system for maximum energy generation." },
  { icon: Hammer, title: "Professional Installation", desc: "Our certified team installs your system in 2-3 days." },
  { icon: Zap, title: "Grid Connection", desc: "We handle all paperwork for net metering and grid connection." },
  { icon: CheckCircle, title: "Start Saving", desc: "Monitor your generation and enjoy reduced electricity bills." },
];

const ProcessSection = () => (
  <section className="py-20">
    <div className="solar-section">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <div className="solar-badge-green mx-auto mb-4">How It Works</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">5 Steps to Solar Freedom</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">From consultation to installation in as little as 7 days</p>
      </motion.div>
      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              <div className="relative z-10 mx-auto h-16 w-16 rounded-full solar-gradient-bg flex items-center justify-center mb-4 shadow-lg">
                <s.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 bg-secondary text-secondary-foreground text-xs font-bold h-6 w-6 rounded-full flex items-center justify-center z-20">
                {i + 1}
              </div>
              <h3 className="font-display font-bold text-foreground mb-1">{s.title}</h3>
              <p className="text-xs text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProcessSection;
