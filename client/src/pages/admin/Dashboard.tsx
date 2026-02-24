import { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { useAuthStore } from "@/lib/store";
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from "@/hooks/use-products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit2, Trash2, ShieldAlert } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProductSchema, type InsertProduct, type Product } from "@shared/schema";
import { z } from "zod";

// Create a custom schema for the form that handles the string-to-number coercion for price
const formSchema = insertProductSchema.extend({
  price: z.coerce.number().min(0.01, "Price must be greater than 0"),
});
type FormValues = z.infer<typeof formSchema>;

export default function Dashboard() {
  const { user } = useAuthStore();
  const [, setLocation] = useLocation();
  const { data: products, isLoading } = useProducts();
  
  const { mutate: createProduct, isPending: isCreating } = useCreateProduct();
  const { mutate: updateProduct, isPending: isUpdating } = useUpdateProduct();
  const { mutate: deleteProduct } = useDeleteProduct();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: "Sofa",
      size: "",
      price: 0,
      description: "",
      image: ""
    }
  });

  // Redirect if not admin
  if (user === undefined) return null; // loading state essentially
  if (user === null || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <ShieldAlert className="w-16 h-16 text-destructive mb-4" />
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground mb-8">You must be an admin to view this page.</p>
        <Button onClick={() => setLocation("/login")}>Go to Login</Button>
      </div>
    );
  }

  const openCreateDialog = () => {
    setEditingId(null);
    form.reset({ name: "", category: "Sofa", size: "", price: 0, description: "", image: "" });
    setIsDialogOpen(true);
  };

  const openEditDialog = (product: Product) => {
    setEditingId(product.id);
    form.reset({
      ...product,
      price: product.price / 100 // Convert cents to dollars for form
    });
    setIsDialogOpen(true);
  };

  const onSubmit = (data: FormValues) => {
    // Convert dollars back to cents for API
    const payload = { ...data, price: Math.round(data.price * 100) };

    if (editingId) {
      updateProduct({ id: editingId, ...payload }, {
        onSuccess: () => setIsDialogOpen(false)
      });
    } else {
      createProduct(payload, {
        onSuccess: () => setIsDialogOpen(false)
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your products inventory</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openCreateDialog} className="bg-primary text-white">
                <Plus className="w-4 h-4 mr-2" /> Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] bg-card overflow-y-auto max-h-[90vh]">
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Product" : "Add New Product"}</DialogTitle>
              </DialogHeader>
              
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input {...form.register("name")} placeholder="Product Name" />
                    {form.formState.errors.name && <p className="text-destructive text-xs">{form.formState.errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <select 
                      {...form.register("category")} 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="Sofa">Sofa</option>
                      <option value="Chair">Chair</option>
                      <option value="Table">Table</option>
                      <option value="Bed">Bed</option>
                      <option value="Storage">Storage</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Price ($)</label>
                    <Input type="number" step="0.01" {...form.register("price")} placeholder="99.99" />
                    {form.formState.errors.price && <p className="text-destructive text-xs">{form.formState.errors.price.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Size/Dimensions</label>
                    <Input {...form.register("size")} placeholder="e.g. 80 x 40 x 30" />
                    {form.formState.errors.size && <p className="text-destructive text-xs">{form.formState.errors.size.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Image URL</label>
                  <Input {...form.register("image")} placeholder="https://..." />
                  {form.formState.errors.image && <p className="text-destructive text-xs">{form.formState.errors.image.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea {...form.register("description")} placeholder="Describe the product..." className="h-24" />
                  {form.formState.errors.description && <p className="text-destructive text-xs">{form.formState.errors.description.message}</p>}
                </div>

                <div className="pt-4 flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" disabled={isCreating || isUpdating}>
                    {(isCreating || isUpdating) ? "Saving..." : "Save Product"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Products Table */}
        <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-semibold text-foreground">Product</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Category</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Price</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Date Added</th>
                  <th className="px-6 py-4 font-semibold text-foreground text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">Loading products...</td>
                  </tr>
                ) : products?.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">No products found. Add one above.</td>
                  </tr>
                ) : (
                  products?.map((product) => (
                    <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img src={product.image} alt={product.name} className="w-12 h-12 rounded object-cover border" />
                          <span className="font-medium text-foreground">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{product.category}</td>
                      <td className="px-6 py-4 font-medium text-foreground">{formatPrice(product.price)}</td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {new Date(product.createdAt!).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)}>
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(product.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
