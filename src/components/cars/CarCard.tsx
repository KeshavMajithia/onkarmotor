import { Link } from "react-router-dom";
import { Car } from "@/types/car";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gauge, Calendar, Fuel } from "lucide-react";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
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

  return (
    <Link to={`/cars/${car.id}`}>
      <Card className="group overflow-hidden hover-lift border-border/50 hover:border-primary/50">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={car.images[0]}
            alt={`${car.company} ${car.model}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {car.warranty && (
            <Badge className="absolute left-3 top-3 bg-success text-white">
              Warranty
            </Badge>
          )}
          <Badge
            variant="secondary"
            className="absolute right-3 top-3 bg-background/90 backdrop-blur-sm"
          >
            {car.condition}
          </Badge>
        </div>

        <CardContent className="p-4">
          {/* Title */}
          <div className="mb-3">
            <p className="text-sm text-muted-foreground">{car.company}</p>
            <h3 className="font-display text-lg font-semibold group-hover:text-primary transition-colors">
              {car.model}
            </h3>
          </div>

          {/* Specs */}
          <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {car.year}
            </span>
            <span className="flex items-center gap-1">
              <Gauge className="h-4 w-4" />
              {formatKms(car.kms)} km
            </span>
            <span className="flex items-center gap-1">
              <Fuel className="h-4 w-4" />
              {car.fuelType}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-bold text-primary">
              {formatPrice(car.price)}
            </span>
            <span className="text-xs text-muted-foreground">{car.registrationPrefix}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CarCard;
