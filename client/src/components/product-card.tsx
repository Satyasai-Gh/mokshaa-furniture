import { type Product } from "@shared/schema";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useStore(state => state.addToCart);
  const { toast } = useToast();

  const handleAdd = () => {
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="group flex flex-col bg-card rounded-xl overflow-hidden hover-elevate border border-border/50">
      <div className="relative aspect-[4/5] bg-secondary/30 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        
        {/* Quick Add Button */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Button 
            onClick={handleAdd}
            className="w-[85%] bg-white/90 hover:bg-white text-foreground backdrop-blur-sm shadow-lg border border-black/5"
          >
            <Plus className="w-4 h-4 mr-2" /> Quick Add
          </Button>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1 block">
              {product.category}
            </span>
            <h3 className="font-display text-lg font-medium text-foreground line-clamp-1">
              {product.name}
            </h3>
          </div>
          <span className="font-medium text-foreground">
            ${(product.price / 100).toFixed(2)}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mt-2 flex-1">
          {product.description}
        </p>
        
        <div className="mt-4 pt-4 border-t border-border flex justify-between items-center text-xs text-muted-foreground">
          <span>Dimensions</span>
          <span>{product.size}</span>
        </div>
      </div>
    </div>
  );
}
