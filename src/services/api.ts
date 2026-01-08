import { supabase } from "@/lib/supabase";
import { Car, QuoteRequest } from "@/types/car";
import { Database, mapCarFromDB, mapCarToDB } from "@/types/supabase";

export const api = {
    // --- Cars ---

    getCars: async (): Promise<Car[]> => {
        const { data, error } = await supabase
            .from("cars")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;
        return (data || []).map(mapCarFromDB);
    },

    getCarById: async (id: string): Promise<Car | null> => {
        const { data, error } = await supabase
            .from("cars")
            .select("*")
            .eq("id", id)
            .single();

        if (error) return null;
        return mapCarFromDB(data);
    },

    createCar: async (car: Omit<Car, "id">) => {
        const dbCar = mapCarToDB(car);
        const { data, error } = await supabase
            .from("cars")
            .insert(dbCar)
            .select()
            .single();

        if (error) throw error;
        return mapCarFromDB(data);
    },

    updateCar: async (id: string, car: Partial<Car>) => {
        const dbCar = mapCarToDB(car);
        const { data, error } = await supabase
            .from("cars")
            .update(dbCar)
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;
        return mapCarFromDB(data);
    },

    deleteCar: async (id: string) => {
        const { error } = await supabase.from("cars").delete().eq("id", id);
        if (error) throw error;
    },

    // --- Images ---

    uploadCarImage: async (file: File) => {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from("car-images")
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from("car-images").getPublicUrl(filePath);
        return data.publicUrl;
    },

    // --- Inquiries ---

    submitInquiry: async (inquiry: Omit<QuoteRequest, "id" | "createdAt" | "status">) => {
        const { error } = await supabase.from("inquiries").insert({
            name: inquiry.name,
            phone: inquiry.phone,
            message: inquiry.message,
            car_id: inquiry.carId,
            status: "new",
        });
        if (error) throw error;
    },

    getInquiries: async () => {
        const { data, error } = await supabase
            .from("inquiries")
            .select("*, cars(company, model)")
            .order("created_at", { ascending: false });

        if (error) throw error;
        return data.map((item: any) => ({
            id: item.id,
            name: item.name,
            phone: item.phone,
            message: item.message,
            carId: item.car_id,
            carName: item.cars ? `${item.cars.company} ${item.cars.model}` : "General Inquiry",
            createdAt: item.created_at,
            status: item.status,
            email: "", // Helper for type compatibility if needed, though schema might not have it
        }));
    },

    updateInquiryStatus: async (id: string, status: string) => {
        const { error } = await supabase
            .from("inquiries")
            .update({ status })
            .eq("id", id);
        if (error) throw error;
    },

    deleteInquiry: async (id: string) => {
        const { error } = await supabase.from("inquiries").delete().eq("id", id);
        if (error) throw error;
    },
};
