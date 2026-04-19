import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Sun } from "lucide-react";

import { useSiteConfig } from "@/hooks/use-site-config";

const Footer = () => {
  const { data: siteConfig } = useSiteConfig();

  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="solar-section py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sun className="h-7 w-7 text-primary" />
              <span className="font-display text-xl font-bold">{siteConfig.brandName}</span>
            </div>
            <p className="text-sm text-accent-foreground/70 mb-4">
              Powering a sustainable future. Sarva Solar helps residential, commercial, and industrial customers design, finance, and install dependable solar systems.
            </p>
            <div className="space-y-2 text-sm text-accent-foreground/70">
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.postalCode}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Solar Solutions</h4>
            <div className="space-y-2 text-sm text-accent-foreground/70">
              <Link to="/solutions" className="block hover:text-primary transition-colors">
                Residential Solar
              </Link>
              <Link to="/solutions" className="block hover:text-primary transition-colors">
                Commercial Solar
              </Link>
              <Link to="/solutions" className="block hover:text-primary transition-colors">
                Industrial Solar
              </Link>
              <Link to="/solutions" className="block hover:text-primary transition-colors">
                Battery Storage
              </Link>
              <Link to="/solutions" className="block hover:text-primary transition-colors">
                EV Solar Charging
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Resources</h4>
            <div className="space-y-2 text-sm text-accent-foreground/70">
              <Link to="/calculator" className="block hover:text-primary transition-colors">
                Solar Calculator
              </Link>
              <Link to="/subsidy" className="block hover:text-primary transition-colors">
                Government Subsidy
              </Link>
              <Link to="/blog" className="block hover:text-primary transition-colors">
                Blog and Guides
              </Link>
              <Link to="/projects" className="block hover:text-primary transition-colors">
                Our Projects
              </Link>
              <Link to="/about" className="block hover:text-primary transition-colors">
                About Us
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Service Areas</h4>
            <div className="space-y-2 text-sm text-accent-foreground/70">
              {siteConfig.serviceAreas.map((area) => (
                <p key={area}>{area}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-accent-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-accent-foreground/50">
          <p>{`Copyright ${new Date().getFullYear()} ${siteConfig.brandName}. All rights reserved.`}</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
