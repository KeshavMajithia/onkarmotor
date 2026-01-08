export interface Car {
  id: string;
  company: string;
  model: string;
  year: number;
  price: number;
  kms: number;
  fuelType: "Petrol" | "Diesel" | "CNG" | "Electric" | "Hybrid";
  color: string;
  registrationPrefix: string;
  condition: "Like New" | "Excellent" | "Good";
  warranty: boolean;
  pollutionStatus: "Active" | "Expired";
  insuranceStatus: "Active" | "Expired";
  ownership: "First Owner" | "Second Owner" | "Third Owner";
  images: string[];
  featured: boolean;
  active: boolean;
}

export interface QuoteRequest {
  id: string;
  name: string;
  phone: string;
  email?: string;
  carId?: string;
  carName?: string;
  message: string;
  createdAt: string;
  status: "new" | "contacted" | "resolved";
}
