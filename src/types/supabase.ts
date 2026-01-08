import { Car, QuoteRequest } from "./car";

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            cars: {
                Row: {
                    id: string
                    created_at: string
                    company: string
                    model: string
                    year: number
                    price: number
                    kms: number
                    fuel_type: string
                    transmission: string | null
                    body_type: string | null
                    color: string | null
                    registration_prefix: string | null
                    condition: string | null
                    warranty: boolean
                    pollution_status: string | null
                    insurance_status: string | null
                    ownership: string | null
                    images: string[]
                    is_featured: boolean
                    is_active: boolean
                    description: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    company: string
                    model: string
                    year: number
                    price: number
                    kms?: number
                    fuel_type?: string
                    transmission?: string | null
                    body_type?: string | null
                    color?: string | null
                    registration_prefix?: string | null
                    condition?: string | null
                    warranty?: boolean
                    pollution_status?: string | null
                    insurance_status?: string | null
                    ownership?: string | null
                    images?: string[]
                    is_featured?: boolean
                    is_active?: boolean
                    description?: string | null
                }
                Update: Partial<Database['public']['Tables']['cars']['Insert']>
            }
            inquiries: {
                Row: {
                    id: string
                    created_at: string
                    name: string
                    phone: string
                    message: string | null
                    car_id: string | null
                    status: string
                }
                Insert: {
                    id?: string
                    created_at?: string
                    name: string
                    phone: string
                    message?: string | null
                    car_id?: string | null
                    status?: string
                }
                Update: Partial<Database['public']['Tables']['inquiries']['Insert']>
            }
        }
    }
}

// Helpers to map between DB (snake_case) and App (camelCase)

export const mapCarFromDB = (row: Database['public']['Tables']['cars']['Row']): Car => ({
    id: row.id,
    company: row.company,
    model: row.model,
    year: row.year,
    price: row.price,
    kms: row.kms,
    fuelType: row.fuel_type as any,
    color: row.color || "",
    registrationPrefix: row.registration_prefix || "",
    condition: (row.condition as any) || "Good",
    warranty: row.warranty,
    pollutionStatus: (row.pollution_status as any) || "Active",
    insuranceStatus: (row.insurance_status as any) || "Active",
    ownership: (row.ownership as any) || "First Owner",
    images: row.images || [],
    featured: row.is_featured,
    active: row.is_active,
});

export const mapCarToDB = (car: Partial<Car>) => {
    const dbCar: any = {};
    if (car.company) dbCar.company = car.company;
    if (car.model) dbCar.model = car.model;
    if (typeof car.year !== 'undefined') dbCar.year = car.year;
    if (typeof car.price !== 'undefined') dbCar.price = car.price;
    if (typeof car.kms !== 'undefined') dbCar.kms = car.kms;
    if (car.fuelType) dbCar.fuel_type = car.fuelType;
    if (car.color) dbCar.color = car.color;
    if (car.registrationPrefix) dbCar.registration_prefix = car.registrationPrefix;
    if (car.condition) dbCar.condition = car.condition;
    if (typeof car.warranty !== 'undefined') dbCar.warranty = car.warranty;
    if (car.pollutionStatus) dbCar.pollution_status = car.pollutionStatus;
    if (car.insuranceStatus) dbCar.insurance_status = car.insuranceStatus;
    if (car.ownership) dbCar.ownership = car.ownership;
    if (car.images) dbCar.images = car.images;
    if (typeof car.featured !== 'undefined') dbCar.is_featured = car.featured;
    if (typeof car.active !== 'undefined') dbCar.is_active = car.active;
    return dbCar;
};
