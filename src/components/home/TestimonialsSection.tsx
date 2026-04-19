import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

import { api } from "@/lib/api";

const TestimonialsSection = () => {
  const { data: testimonials = [], isLoading } = useQuery({
    queryFn: api.getTestimonials,
    queryKey: ["testimonials"],
    staleTime: 5 * 60 * 1000,
  });

  const cards = isLoading && testimonials.length === 0 ? Array.from({ length: 3 }) : testimonials;

  return (
    <section className="py-20 bg-solar-warm">
      <div className="solar-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="solar-badge mx-auto mb-4">
            <Star className="h-3.5 w-3.5" /> Testimonials
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Trusted by Happy Customers
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((testimonial, index) => (
            <motion.div
              key={testimonial?.id ?? `placeholder-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="solar-card relative"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10" />
              {testimonial ? (
                <>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, ratingIndex) => (
                      <Star key={ratingIndex} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">"{testimonial.text}"</p>
                  <div className="border-t border-border pt-4">
                    <div className="font-display font-bold text-foreground">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.location} · {testimonial.systemLabel}
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-muted rounded w-20" />
                  <div className="h-3 bg-muted rounded w-full" />
                  <div className="h-3 bg-muted rounded w-5/6" />
                  <div className="h-8 bg-muted rounded w-1/2" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
