import { useState } from "react";
import { useCarStore } from "@/hooks/useCarStore";
import { Car } from "@/types/car";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Search, Loader2, Upload } from "lucide-react";
import { api } from "@/services/api";

const AdminCars = () => {
  const { toast } = useToast();
  const { cars, isLoading, addCar, updateCar, deleteCar } = useCarStore();
  const [search, setSearch] = useState("");
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<Car>>({});
  const [uploading, setUploading] = useState(false);

  const filteredCars = cars.filter(
    (car) =>
      car.company.toLowerCase().includes(search.toLowerCase()) ||
      car.model.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const openAddDialog = () => {
    setEditingCar(null);
    setFormData({
      company: "",
      model: "",
      year: new Date().getFullYear(),
      price: 0,
      kms: 0,
      fuelType: "Petrol",
      color: "",
      registrationPrefix: "",
      condition: "Excellent",
      warranty: true,
      pollutionStatus: "Active",
      insuranceStatus: "Active",
      ownership: "First Owner",
      images: [],
      featured: false,
      active: true,
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (car: Car) => {
    setEditingCar(car);
    setFormData(car);
    setIsDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await api.uploadCarImage(file);
      setFormData((prev) => ({
        ...prev,
        images: [...(prev.images || []), url],
      }));
      toast({ title: "Image uploaded successfully" });
    } catch (error: any) {
      toast({
        title: "Upload Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.company || !formData.model || !formData.price) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    try {
      if (editingCar) {
        // Update existing car
        await updateCar(editingCar.id, formData);
      } else {
        // Add new car
        await addCar(formData as Omit<Car, "id">);
      }
      setIsDialogOpen(false);
      setFormData({});
      setEditingCar(null);
    } catch (error) {
      // Error handled by store toast
    }
  };

  const handleDelete = async (carId: string) => {
    if (confirm("Are you sure you want to delete this car?")) {
      try {
        await deleteCar(carId);
      } catch (error) {
        // Error handled by store toast
      }
    }
  };

  const toggleActive = (carId: string, currentValue: boolean) => {
    updateCar(carId, { active: !currentValue });
  };

  const toggleFeatured = (carId: string, currentValue: boolean) => {
    updateCar(carId, { featured: !currentValue });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold md:text-3xl">Manage Cars</h1>
          <p className="text-muted-foreground">Add, edit, or remove car listings</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Car
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search cars..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Cars Table */}
      <div className="rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Car</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="hidden md:table-cell">Year</TableHead>
              <TableHead className="hidden lg:table-cell">KMs</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCars.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No cars found. Click "Add New Car" to create one.
                </TableCell>
              </TableRow>
            ) : (
              filteredCars.map((car) => (
                <TableRow key={car.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={car.images[0] || "/placeholder.svg"}
                        alt={`${car.company} ${car.model}`}
                        className="h-12 w-16 rounded object-cover"
                      />
                      <div>
                        <p className="font-medium">
                          {car.company} {car.model}
                        </p>
                        <p className="text-sm text-muted-foreground">{car.fuelType}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{formatPrice(car.price)}</TableCell>
                  <TableCell className="hidden md:table-cell">{car.year}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {car.kms.toLocaleString("en-IN")} km
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={car.active}
                          onCheckedChange={(c) => toggleActive(car.id, car.active)}
                        />
                        <span className="text-xs">{car.active ? "Active" : "Inactive"}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditDialog(car)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(car.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {editingCar ? "Edit Car" : "Add New Car"}
            </DialogTitle>
            <DialogDescription>
              Fill in the details below to {editingCar ? "update" : "add"} a car listing.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  value={formData.company || ""}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="e.g., Maruti Suzuki"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Model *</Label>
                <Input
                  id="model"
                  value={formData.model || ""}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  placeholder="e.g., Swift VXI"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="year">Year *</Label>
                <Input
                  id="year"
                  type="number"
                  value={formData.year || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, year: parseInt(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹) *</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, price: parseInt(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kms">KMs Driven</Label>
                <Input
                  id="kms"
                  type="number"
                  value={formData.kms || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, kms: parseInt(e.target.value) })
                  }
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fuelType">Fuel Type</Label>
                <Select
                  value={formData.fuelType}
                  onValueChange={(value: Car["fuelType"]) =>
                    setFormData({ ...formData, fuelType: value })
                  }
                >
                  <SelectTrigger id="fuelType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Petrol">Petrol</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="CNG">CNG</SelectItem>
                    <SelectItem value="Electric">Electric</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  value={formData.color || ""}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  placeholder="e.g., Pearl White"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="registrationPrefix">Registration Prefix</Label>
                <Input
                  id="registrationPrefix"
                  value={formData.registrationPrefix || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, registrationPrefix: e.target.value })
                  }
                  placeholder="e.g., UP16"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="condition">Condition</Label>
                <Select
                  value={formData.condition}
                  onValueChange={(value: Car["condition"]) =>
                    setFormData({ ...formData, condition: value })
                  }
                >
                  <SelectTrigger id="condition">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Like New">Like New</SelectItem>
                    <SelectItem value="Excellent">Excellent</SelectItem>
                    <SelectItem value="Good">Good</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="ownership">Ownership</Label>
                <Select
                  value={formData.ownership}
                  onValueChange={(value: Car["ownership"]) =>
                    setFormData({ ...formData, ownership: value })
                  }
                >
                  <SelectTrigger id="ownership">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="First Owner">First Owner</SelectItem>
                    <SelectItem value="Second Owner">Second Owner</SelectItem>
                    <SelectItem value="Third Owner">Third Owner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="pollutionStatus">Pollution Status</Label>
                <Select
                  value={formData.pollutionStatus}
                  onValueChange={(value: Car["pollutionStatus"]) =>
                    setFormData({ ...formData, pollutionStatus: value })
                  }
                >
                  <SelectTrigger id="pollutionStatus">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="insuranceStatus">Insurance Status</Label>
                <Select
                  value={formData.insuranceStatus}
                  onValueChange={(value: Car["insuranceStatus"]) =>
                    setFormData({ ...formData, insuranceStatus: value })
                  }
                >
                  <SelectTrigger id="insuranceStatus">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Images</Label>
              <div className="flex items-center gap-4">
                <div className="grid grid-cols-3 gap-2">
                  {formData.images?.map((img, i) => (
                    <img key={i} src={img} alt="Car" className="h-16 w-16 object-cover rounded border" />
                  ))}
                </div>
                <div className="flex-1">
                  <Label htmlFor="image-upload" className="cursor-pointer">
                    <div className="flex items-center gap-2 rounded border border-dashed p-2 hover:bg-muted">
                      <Upload className="h-4 w-4" />
                      <span className="text-sm">Upload Image</span>
                    </div>
                    <Input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploading}
                      onChange={handleImageUpload}
                    />
                  </Label>
                  {uploading && <p className="text-xs text-muted-foreground mt-1">Uploading...</p>}
                </div>
              </div>
              {/* Fallback URL input */}
              <Input
                value={""}
                onChange={(e) => setFormData({ ...formData, images: [...(formData.images || []), e.target.value] })}
                placeholder="Or paste image URL + Enter"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    // logic handled by onChange, just preventing form submit
                  }
                }}
                className="mt-2"
              />
            </div>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Switch
                  id="warranty"
                  checked={formData.warranty || false}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, warranty: checked })
                  }
                />
                <Label htmlFor="warranty">Warranty Available</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="featured"
                  checked={formData.featured || false}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, featured: checked })
                  }
                />
                <Label htmlFor="featured">Featured Car</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="active"
                  checked={formData.active !== false}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, active: checked })
                  }
                />
                <Label htmlFor="active">Active Listing</Label>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleSave} disabled={uploading}>
              {editingCar ? "Update Car" : "Add Car"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminCars;
