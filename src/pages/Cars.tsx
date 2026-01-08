import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CarCard from "@/components/cars/CarCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCarStore } from "@/hooks/useCarStore";
import { Search, SlidersHorizontal, X } from "lucide-react";

const Cars = () => {
  const { getActiveCars } = useCarStore();
  const allCars = getActiveCars();
  const [search, setSearch] = useState("");
  const [company, setCompany] = useState<string>("all");
  const [fuelType, setFuelType] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [showFilters, setShowFilters] = useState(false);

  // Get unique companies
  const companies = useMemo(() => {
    return [...new Set(allCars.map((car) => car.company))].sort();
  }, [allCars]);

  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let result = [...allCars];

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (car) =>
          car.company.toLowerCase().includes(searchLower) ||
          car.model.toLowerCase().includes(searchLower)
      );
    }

    // Company filter
    if (company !== "all") {
      result = result.filter((car) => car.company === company);
    }

    // Fuel type filter
    if (fuelType !== "all") {
      result = result.filter((car) => car.fuelType === fuelType);
    }

    // Price range filter
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      result = result.filter((car) => {
        if (max) {
          return car.price >= min && car.price <= max;
        }
        return car.price >= min;
      });
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "year-new":
        result.sort((a, b) => b.year - a.year);
        break;
      case "kms-low":
        result.sort((a, b) => a.kms - b.kms);
        break;
      default:
        // newest (by id for now)
        break;
    }

    return result;
  }, [allCars, search, company, fuelType, priceRange, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setCompany("all");
    setFuelType("all");
    setPriceRange("all");
    setSortBy("newest");
  };

  const hasActiveFilters =
    search || company !== "all" || fuelType !== "all" || priceRange !== "all";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Our Cars</span>
          </nav>
          <h1 className="font-display text-3xl font-bold md:text-4xl">
            Our Car Collection
          </h1>
          <p className="mt-2 text-muted-foreground">
            Browse our selection of quality pre-owned vehicles
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Search & Filter Bar */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {/* Search */}
              <div className="relative flex-1 md:max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by company or model..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden"
                >
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  Filters
                </Button>

                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="year-new">Year: Newest</SelectItem>
                    <SelectItem value="kms-low">KMs: Lowest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Filters - Desktop always visible, Mobile toggle */}
            <div
              className={`grid gap-4 sm:grid-cols-2 md:grid-cols-4 ${
                showFilters ? "block" : "hidden md:grid"
              }`}
            >
              {/* Company Filter */}
              <Select value={company} onValueChange={setCompany}>
                <SelectTrigger>
                  <SelectValue placeholder="All Companies" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Companies</SelectItem>
                  {companies.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Fuel Type Filter */}
              <Select value={fuelType} onValueChange={setFuelType}>
                <SelectTrigger>
                  <SelectValue placeholder="All Fuel Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fuel Types</SelectItem>
                  <SelectItem value="Petrol">Petrol</SelectItem>
                  <SelectItem value="Diesel">Diesel</SelectItem>
                  <SelectItem value="CNG">CNG</SelectItem>
                  <SelectItem value="Electric">Electric</SelectItem>
                </SelectContent>
              </Select>

              {/* Price Range Filter */}
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Prices" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-500000">Under ₹5 Lakh</SelectItem>
                  <SelectItem value="500000-1000000">₹5 - 10 Lakh</SelectItem>
                  <SelectItem value="1000000-1500000">₹10 - 15 Lakh</SelectItem>
                  <SelectItem value="1500000-99999999">Above ₹15 Lakh</SelectItem>
                </SelectContent>
              </Select>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button variant="ghost" onClick={clearFilters} className="justify-start">
                  <X className="mr-2 h-4 w-4" />
                  Clear Filters
                </Button>
              )}
            </div>
          </div>

          {/* Results Count */}
          <p className="mb-6 text-sm text-muted-foreground">
            Showing {filteredCars.length} car{filteredCars.length !== 1 ? "s" : ""}
          </p>

          {/* Cars Grid */}
          {filteredCars.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg text-muted-foreground">
                No cars found matching your criteria.
              </p>
              <Button variant="outline" onClick={clearFilters} className="mt-4">
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cars;
