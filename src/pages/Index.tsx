import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import FeaturedCarsCarousel from "@/components/cars/FeaturedCarsCarousel";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCarStore } from "@/hooks/useCarStore";
import {
  Shield,
  CheckCircle,
  FileCheck,
  Sparkles,
  Car,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";

const Index = () => {
  const { getFeaturedCars } = useCarStore();
  const featuredCars = getFeaturedCars().slice(0, 8);

  const stats = [
    { icon: Car, value: "50+", label: "Cars Available" },
    { icon: Award, value: "35+", label: "Years Experience" },
    { icon: Users, value: "2000+", label: "Happy Customers" },
  ];

  const usps = [
    {
      icon: Shield,
      title: "Verified & Inspected",
      description: "Every car undergoes a thorough 150-point inspection before listing.",
    },
    {
      icon: CheckCircle,
      title: "Warranty Options",
      description: "Extended warranty available on select vehicles for peace of mind.",
    },
    {
      icon: Sparkles,
      title: "Transparent Pricing",
      description: "No hidden charges. What you see is what you pay.",
    },
    {
      icon: FileCheck,
      title: "Complete Documentation",
      description: "RC, insurance, pollution - all documents verified and ready.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.3),transparent_50%)]" />
        </div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6 bg-primary/20 text-primary border-primary/30">
              Trusted Since 2010
            </Badge>
            <h1 className="mb-6 font-display text-4xl font-bold tracking-tight text-secondary md:text-5xl lg:text-6xl animate-fade-in">
              Affordable Pre-Owned Cars in{" "}
              <span className="text-primary">Perfect Condition</span>
            </h1>
            <p className="mb-8 text-lg text-secondary/70 md:text-xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
              At Onkar Motor, we believe everyone deserves a quality car. Each vehicle
              is meticulously inspected, documented, and priced fairly.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Button size="lg" asChild className="text-base">
                <Link to="/cars">
                  View Available Cars
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base border-primary/50 bg-transparent text-primary hover:bg-primary/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-border bg-muted/50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-1">
                <stat.icon className="mx-auto h-6 w-6 text-primary" />
                <p className="font-display text-2xl font-bold md:text-3xl">{stat.value}</p>
                <p className="text-xs text-muted-foreground md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
              Why Choose <span className="text-primary">Onkar Motor</span>?
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              We've built our reputation on trust, quality, and customer satisfaction.
              Here's what sets us apart.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {usps.map((usp, index) => (
              <div
                key={index}
                className="group rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <usp.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{usp.title}</h3>
                <p className="text-sm text-muted-foreground">{usp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="mb-2 font-display text-3xl font-bold md:text-4xl">
                Featured Cars
              </h2>
              <p className="text-muted-foreground">
                Hand-picked selections from our latest inventory
              </p>
            </div>
            <Button variant="outline" asChild className="hidden md:flex">
              <Link to="/cars">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <FeaturedCarsCarousel cars={featuredCars} />
          <div className="mt-8 text-center md:hidden">
            <Button asChild>
              <Link to="/cars">
                View All Cars
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-charcoal py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-secondary md:text-4xl">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-secondary/70">
            Visit our showroom or get in touch with our team. We're here to help you
            find the right car at the right price.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">
                Talk to Us Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary/50 bg-transparent text-primary hover:bg-primary/10">
              <a href="tel:+918800567666">Call: +91 88005 67666</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
