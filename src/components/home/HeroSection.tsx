import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, TrendingUp, Zap } from "lucide-react";
import { Link } from "react-router-dom";

import { useSiteConfig } from "@/hooks/use-site-config";
import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";

const statIconMap = {
  shield: Shield,
  "trending-up": TrendingUp,
  zap: Zap,
};

const HeroSection = () => {
  const { data: siteConfig } = useSiteConfig();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-solar-warm via-background to-solar-orange-light" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-3xl" />

      <div className="solar-section relative z-10 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="solar-badge mb-6">
              <Zap className="h-3.5 w-3.5" /> Trusted solar installer across South India
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-6">
              Switch to Solar and
              <br />
              Save up to <span className="text-gradient-solar">{formatCurrency(siteConfig.hero.annualSavingsHighlight)}</span>
              <br />
              Every Year
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Premium solar installations with end-to-end design, subsidy guidance, and after-sales support. Start saving from day one with {siteConfig.brandName}.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Button variant="solar" size="lg" className="text-base px-8 py-6" asChild>
                <Link to="/calculator">
                  Calculate Your Savings <ArrowRight className="h-5 w-5 ml-1" />
                </Link>
              </Button>
              <Button variant="solar-outline" size="lg" className="text-base px-8 py-6" asChild>
                <Link to="/contact">
                  <Play className="h-5 w-5 mr-1" /> Book Free Consultation
                </Link>
              </Button>
            </div>
            <div className="flex gap-8">
              {siteConfig.hero.stats.map((stat) => {
                const Icon = statIconMap[stat.icon];

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-center"
                  >
                    <Icon className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center p-12">
                <div className="w-32 h-32 mx-auto mb-6 solar-gradient-bg rounded-full flex items-center justify-center animate-pulse-glow">
                  <Zap className="h-16 w-16 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">Clean Energy</h3>
                <p className="text-muted-foreground capitalize">{siteConfig.tagline}</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 solar-card p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full solar-gradient-green flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">
                    {formatCurrency(siteConfig.hero.monthlySavingsExample)}
                  </div>
                  <div className="text-xs text-muted-foreground">Typical monthly savings</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
