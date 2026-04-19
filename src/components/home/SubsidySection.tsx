import { motion } from "framer-motion";
import { IndianRupee } from "lucide-react";

const SubsidySection = () => (
  <section className="py-20 bg-muted">
    <div className="solar-section">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <div className="solar-badge-green mx-auto mb-4"><IndianRupee className="h-3.5 w-3.5" /> Government Subsidy</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">PM Surya Ghar Yojana Subsidy</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">Central government subsidy for residential solar installations</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto solar-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="solar-gradient-bg text-primary-foreground">
              <th className="text-left px-6 py-4 font-display font-semibold">System Size</th>
              <th className="text-left px-6 py-4 font-display font-semibold">Subsidy Amount</th>
              <th className="text-left px-6 py-4 font-display font-semibold">Effective Cost</th>
            </tr>
          </thead>
          <tbody>
            {[
              { size: "1 kW", subsidy: "₹30,000", cost: "₹25,000–35,000" },
              { size: "2 kW", subsidy: "₹60,000", cost: "₹50,000–70,000" },
              { size: "3 kW", subsidy: "₹78,000", cost: "₹75,000–1,00,000" },
              { size: "5 kW", subsidy: "₹78,000", cost: "₹1,80,000–2,50,000" },
              { size: "10 kW", subsidy: "₹78,000", cost: "₹4,00,000–5,50,000" },
            ].map((r, i) => (
              <tr key={r.size} className={i % 2 === 0 ? "bg-background" : "bg-muted"}>
                <td className="px-6 py-4 font-semibold text-foreground">{r.size}</td>
                <td className="px-6 py-4 font-bold text-secondary">{r.subsidy}</td>
                <td className="px-6 py-4 text-muted-foreground">{r.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  </section>
);

export default SubsidySection;
