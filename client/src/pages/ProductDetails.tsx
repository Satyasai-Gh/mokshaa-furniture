import { useParams } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useProduct, useProducts } from "@/hooks/use-products";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart, Truck, ShieldCheck, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function ProductDetails() {
  const params = useParams();
  const id = params.id ? parseInt(params.id) : 0;
  
  const { data: product, isLoading, error } = useProduct(id);
  const addItem = useCartStore(state => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (product) {
      addItem(product);
      toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`,
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-16 flex items-center justify-center">
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-muted-foreground">Loading details...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-bold mb-4">Product not found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Link href="/products">
            <Button>Return to Products</Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 md:px-8">
          <Link href="/products" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Collection
          </Link>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* Image Gallery (Simplified to single for MVP) */}
            <div className="rounded-2xl overflow-hidden bg-muted aspect-square shadow-lg border border-border/50">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col pt-4">
              <div className="mb-2">
                <span className="text-sm font-semibold tracking-wider text-primary uppercase">
                  {product.category}
                </span>
              </div>
              
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                {product.name}
              </h1>
              
              <p className="text-3xl font-medium text-foreground mb-8">
                {formatPrice(product.price)}
              </p>

              <div className="prose prose-p:text-muted-foreground prose-p:leading-relaxed mb-8">
                <p>{product.description}</p>
              </div>

              <div className="border-t border-b border-border/50 py-6 mb-8 space-y-4">
                <div className="flex grid-cols-3 gap-4 text-sm">
                  <div className="font-medium text-foreground w-24">Dimensions</div>
                  <div className="text-muted-foreground">{product.size}</div>
                </div>
                <div className="flex grid-cols-3 gap-4 text-sm">
                  <div className="font-medium text-foreground w-24">Materials</div>
                  <div className="text-muted-foreground">Premium selected materials</div>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full h-14 text-base font-semibold shadow-lg hover:-translate-y-0.5 transition-transform"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5 mr-3" /> Add to Cart
              </Button>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30">
                  <Truck className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium">Free White-Glove Delivery</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium">10-Year Warranty</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
