import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QuoteModal from "@/components/cars/QuoteModal";
import ImageGallery from "@/components/cars/ImageGallery";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCarStore } from "@/hooks/useCarStore";
import {
  Calendar,
  Gauge,
  Fuel,
  Palette,
  MapPin,
  Shield,
  User,
  CheckCircle,
  XCircle,
  Phone,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

const CarDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { getCarById } = useCarStore();
  const car = getCarById(id || "");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  if (!car) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="mb-4 font-display text-2xl font-bold">Car Not Found</h1>
          <p className="mb-8 text-muted-foreground">
            The car you're looking for doesn't exist or has been sold.
          </p>
          <Button asChild>
            <Link to="/cars">Browse Available Cars</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatKms = (kms: number) => {
    return new Intl.NumberFormat("en-IN").format(kms);
  };

  const specs = [
    { icon: Calendar, label: "Year", value: car.year.toString() },
    { icon: Gauge, label: "KMs Driven", value: `${formatKms(car.kms)} km` },
    { icon: Fuel, label: "Fuel Type", value: car.fuelType },
    { icon: Palette, label: "Color", value: car.color },
    { icon: MapPin, label: "Registration", value: car.registrationPrefix },
    { icon: User, label: "Ownership", value: car.ownership },
  ];

  const statuses = [
    {
      label: "Warranty",
      status: car.warranty,
      active: "Available",
      inactive: "Not Available",
    },
    {
      label: "Pollution Certificate",
      status: car.pollutionStatus === "Active",
      active: "Active",
      inactive: "Expired",
    },
    {
      label: "Insurance",
      status: car.insuranceStatus === "Active",
      active: "Active",
      inactive: "Expired",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link to="/cars" className="hover:text-primary">
              Cars
            </Link>
            <span>/</span>
            <span className="text-foreground">
              {car.company} {car.model}
            </span>
          </nav>

          <Link
            to="/cars"
            className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all cars
          </Link>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Image Gallery */}
            <ImageGallery images={car.images} alt={`${car.company} ${car.model}`} />

            {/* Details */}
            <div className="space-y-6">
              {/* Title & Price */}
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{car.condition}</Badge>
                  {car.warranty && (
                    <Badge className="bg-success text-white">Warranty</Badge>
                  )}
                </div>
                <p className="text-muted-foreground">{car.company}</p>
                <h1 className="font-display text-3xl font-bold md:text-4xl">
                  {car.model}
                </h1>
                <p className="mt-4 font-display text-3xl font-bold text-primary">
                  {formatPrice(car.price)}
                </p>
              </div>

              <Separator />

              {/* Specs Grid */}
              <div>
                <h2 className="mb-4 font-display text-lg font-semibold">
                  Specifications
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {specs.map((spec, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-border bg-muted/30 p-3"
                    >
                      <div className="mb-1 flex items-center gap-2 text-muted-foreground">
                        <spec.icon className="h-4 w-4" />
                        <span className="text-xs">{spec.label}</span>
                      </div>
                      <p className="font-medium">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Status Badges */}
              <div>
                <h2 className="mb-4 font-display text-lg font-semibold">
                  Documentation & Status
                </h2>
                <div className="space-y-3">
                  {statuses.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-muted-foreground">{item.label}</span>
                      <div className="flex items-center gap-2">
                        {item.status ? (
                          <>
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span className="font-medium text-success">
                              {item.active}
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-destructive" />
                            <span className="font-medium text-destructive">
                              {item.inactive}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* CTAs */}
              <div className="space-y-3">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setQuoteModalOpen(true)}
                >
                  <Shield className="mr-2 h-5 w-5" />
                  Request a Quote
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="lg" asChild>
                    <a href="tel:+918800567666">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Now
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <a
                      href={`https://wa.me/918800567666?text=Hi, I'm interested in the ${car.company} ${car.model} (${car.year}) listed on your website.`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <QuoteModal
        open={quoteModalOpen}
        onOpenChange={setQuoteModalOpen}
        car={car}
      />
    </div>
  );
};

export default CarDetails;
