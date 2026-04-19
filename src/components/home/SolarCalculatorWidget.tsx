import { useDeferredValue, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, IndianRupee, Leaf, Zap } from "lucide-react";
import { Link } from "react-router-dom";

import { api } from "@/lib/api";
import { formatCurrency, formatDecimal } from "@/lib/format";
import { Button } from "@/components/ui/button";

const defaultBill = 3000;
const defaultCity = "Bangalore";

const SolarCalculatorWidget = () => {
  const [bill, setBill] = useState(defaultBill);
  const [city, setCity] = useState(defaultCity);
  const deferredBill = useDeferredValue(bill);
  const deferredCity = useDeferredValue(city);

  const { data: calculatorMeta } = useQuery({
    queryFn: api.getCalculatorMeta,
    queryKey: ["calculator-meta"],
    staleTime: 5 * 60 * 1000,
  });

  const { data: estimate, isFetching } = useQuery({
    enabled: Boolean(deferredCity) && deferredBill > 0,
    placeholderData: (previousData) => previousData,
    queryFn: () => api.getSolarEstimate(deferredBill, deferredCity),
    queryKey: ["solar-estimate", deferredBill, deferredCity],
  });

  const cityOptions = calculatorMeta?.cities ?? [{ costPerUnit: 0, name: city, state: "" }];

  useEffect(() => {
    if (!calculatorMeta) {
      return;
    }

    if (!calculatorMeta.cities.some((item) => item.name === city)) {
      setCity(calculatorMeta.defaultCity);
    }
  }, [calculatorMeta, city]);

  const calculatorHref = `/calculator?${new URLSearchParams({
    bill: String(bill),
    city,
  }).toString()}`;

  return (
    <section className="py-20 bg-solar-warm">
      <div className="solar-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="solar-badge mx-auto mb-4">
            <Calculator className="h-3.5 w-3.5" /> Quick Estimate
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            How Much Can You Save?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Enter your monthly electricity bill to get an instant backend-powered estimate.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto solar-card p-8"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Your City</label>
                <select
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  className="w-full h-12 px-4 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  {cityOptions.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Monthly Electricity Bill: {formatCurrency(bill)}
                </label>
                <input
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={bill}
                  onChange={(event) => setBill(Number(event.target.value))}
                  className="w-full h-2 rounded-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>{formatCurrency(500)}</span>
                  <span>{formatCurrency(50000)}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  {isFetching ? "Refreshing your estimate..." : "Estimates update automatically as you change the inputs."}
                </p>
              </div>
              <Button variant="solar" className="w-full py-6 text-base" asChild>
                <Link to={calculatorHref}>
                  Get Detailed Report <ArrowRight className="h-5 w-5 ml-1" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  color: "text-primary",
                  icon: Zap,
                  label: "System Size",
                  value: estimate ? `${formatDecimal(estimate.recommendedSystemSizeKw)} kW` : "--",
                },
                {
                  color: "text-secondary",
                  icon: IndianRupee,
                  label: "Annual Savings",
                  value: estimate ? formatCurrency(estimate.annualSavings) : "--",
                },
                {
                  color: "text-secondary",
                  icon: Leaf,
                  label: "CO2 Saved/Year",
                  value: estimate ? `${formatDecimal(estimate.co2SavedTons)} Tons` : "--",
                },
                {
                  color: "text-primary",
                  icon: IndianRupee,
                  label: "Govt Subsidy",
                  value: estimate ? formatCurrency(estimate.subsidy) : "--",
                },
              ].map((item) => (
                <div key={item.label} className="bg-muted rounded-xl p-4 text-center">
                  <item.icon className={`h-6 w-6 mx-auto mb-2 ${item.color}`} />
                  <div className="font-display text-xl font-bold text-foreground">{item.value}</div>
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                </div>
              ))}
              <div className="col-span-2 bg-primary/10 rounded-xl p-4 text-center">
                <div className="text-sm text-muted-foreground">Estimated Payback Period</div>
                <div className="font-display text-2xl font-bold text-primary">
                  {estimate ? `${formatDecimal(estimate.paybackYears)} Years` : "--"}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolarCalculatorWidget;
