import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { useProducts } from "@/hooks/use-products";
import type { Product } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORIES = [
  { name: "Sofa", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop" },
  { name: "Bed", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop" },
  { name: "Table", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&h=600&fit=crop" },
  { name: "Chair", image: "https://images.unsplash.com/photo-1506439054701-d978a632e185?w=600&h=600&fit=crop" },
];

export default function Home() {
  const { data: products, isLoading } = useProducts();

  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero modern living room minimal furniture */}
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&h=1080&fit=crop" 
            alt="Modern elegant living room" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="font-display text-5xl md:text-7xl font-medium text-white mb-6 leading-tight">
            Design your space with intention.
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            Discover our curated collection of timeless furniture pieces crafted for the modern home. Beautiful forms meet everyday function.
          </p>
          <Button size="lg" className="h-14 px-8 text-lg font-medium" asChild>
            <Link href="/products">
              Shop the Collection <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">Shop by Category</h2>
              <p className="text-muted-foreground text-lg max-w-xl">Find exactly what you need for every room in your home.</p>
            </div>
            <Link href="/products" className="hidden md:inline-flex items-center text-primary font-medium hover:underline mt-4 md:mt-0">
              View all products <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {CATEGORIES.map((category) => (
              <Link key={category.name} href={`/products?category=${category.name}`} className="group block">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-secondary">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                </div>
                <h3 className="font-display text-xl font-medium text-center text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/products">View all products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">Featured Pieces</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Hand-selected items that define our aesthetic.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[300px] w-full rounded-xl" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              ))
            ) : (
              featuredProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
