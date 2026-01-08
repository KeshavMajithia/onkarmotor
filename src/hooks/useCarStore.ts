import { useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Car } from "@/types/car";
import { api } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

export const useCarStore = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: cars = [], isLoading, error } = useQuery({
    queryKey: ["cars"],
    queryFn: api.getCars,
  });

  const addCarMutation = useMutation({
    mutationFn: api.createCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
      toast({ title: "Car added successfully" });
    },
    onError: (error: any) => {
      toast({
        title: "Error adding car",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateCarMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Car> }) =>
      api.updateCar(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
      toast({ title: "Car updated successfully" });
    },
    onError: (error: any) => {
      toast({
        title: "Error updating car",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteCarMutation = useMutation({
    mutationFn: api.deleteCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
      toast({ title: "Car deleted successfully" });
    },
    onError: (error: any) => {
      toast({
        title: "Error deleting car",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const getCarById = useCallback(
    (id: string) => {
      return cars.find((c) => c.id === id);
    },
    [cars]
  );

  const getActiveCars = useCallback(() => {
    return cars.filter((c) => c.active);
  }, [cars]);

  const getFeaturedCars = useCallback(() => {
    return cars.filter((c) => c.featured && c.active);
  }, [cars]);

  return {
    cars,
    isLoading,
    error,
    addCar: (car: Omit<Car, "id">) => addCarMutation.mutateAsync(car),
    updateCar: (id: string, updates: Partial<Car>) =>
      updateCarMutation.mutateAsync({ id, updates }),
    deleteCar: (id: string) => deleteCarMutation.mutateAsync(id),
    getCarById,
    getActiveCars,
    getFeaturedCars,
  };
};

// Deprecated: Static functions for convenience (now mock or direct api calls preferred in async context)
// For now, we stub them to avoid breaking imports, but they won't work transactionally
export const getCarsFromStorage = (): Car[] => [];
export const getCarByIdFromStorage = (id: string): Car | undefined => undefined;

