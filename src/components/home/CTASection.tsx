import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { useSiteConfig } from "@/hooks/use-site-config";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  const { data: siteConfig } = useSiteConfig();

  return (
    <section className="py-20 solar-gradient-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
      <div className="solar-section relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Go Solar?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Get a free consultation and a customized savings report. Join hundreds of customers already reducing their power bills with {siteConfig.brandName}.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="solar-dark" size="lg" className="text-base px-8 py-6" asChild>
              <Link to="/calculator">
                Calculate Savings <ArrowRight className="h-5 w-5 ml-1" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base px-8 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <a href={`tel:${siteConfig.phoneE164}`}>
                <Phone className="h-5 w-5 mr-1" /> Call {siteConfig.phone}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
