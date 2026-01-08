import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-charcoal text-secondary">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-display text-2xl font-bold tracking-tight">
                ONKAR <span className="text-primary">MOTOR</span>
              </span>
            </Link>
            <p className="text-secondary/70">
              Your trusted destination for quality pre-owned cars. Every vehicle inspected,
              verified, and ready for the road.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-secondary/70 transition-colors hover:text-primary">
                Home
              </Link>
              <Link to="/cars" className="text-secondary/70 transition-colors hover:text-primary">
                Our Cars
              </Link>
              <Link to="/contact" className="text-secondary/70 transition-colors hover:text-primary">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+918800567666"
                className="flex items-center gap-2 text-secondary/70 transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                +91 88005 67666
              </a>
              <a
                href="mailto:onkarsinghtaneja@gmail.com"
                className="flex items-center gap-2 text-secondary/70 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                onkarsinghtaneja@gmail.com
              </a>
              <div className="flex items-start gap-2 text-secondary/70">
                <MapPin className="h-4 w-4 mt-0.5 text-primary" />
                <span>
                  Plot #283, Sector-28, DLF Phase-IV,<br />
                  Gurugram-122001, Haryana, India
                </span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Business Hours</h3>
            <div className="space-y-2 text-secondary/70">
              <p>Monday - Saturday</p>
              <p className="font-medium text-secondary">9:00 AM - 7:00 PM</p>
              <p className="mt-2">Sunday</p>
              <p className="font-medium text-secondary">10:00 AM - 4:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-secondary/20 pt-6 text-center text-sm text-secondary/60">
          <p>© {new Date().getFullYear()} Onkar Motor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
