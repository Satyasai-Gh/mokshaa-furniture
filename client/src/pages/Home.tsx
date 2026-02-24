import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: products, isLoading } = useProducts();

  // Get top 4 products for featured section
  const featuredProducts = products?.slice(0, 4) || [];

  const categories = [
    { name: "Sofa", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80" },
    { name: "Chair", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80" },
    { name: "Table", image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=800&q=80" },
    { name: "Bed", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        {/* landing page hero modern living room */}
        <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://pixabay.com/get/gbefaa69db36a6bddd9d3c86f90233f8d28e56b0fc4cfa0154aa3c577f702416067e4c17e0fdfeb945c52a1c7bc0ab64be2a40a1c72116974aa9980fc65a0680e_1280.jpg" 
              alt="Modern interior" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
          </div>
          
          <div className="container relative z-10 px-4 md:px-8">
            <div className="max-w-2xl text-white">
              <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
                Elevate Your Living Space
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10 max-w-lg leading-relaxed">
                Discover our curated collection of premium furniture designed for comfort, durability, and timeless style.
              </p>
              <Link href="/products">
                <Button size="lg" className="text-base h-14 px-8 bg-white text-primary hover:bg-white/90 shadow-xl">
                  Shop Now <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-display text-4xl font-bold text-foreground mb-4">Featured Collection</h2>
                <p className="text-muted-foreground text-lg max-w-xl">
                  Handpicked pieces that define modern elegance and uncompromising comfort.
                </p>
              </div>
              <Link href="/products" className="hidden md:flex items-center text-primary font-semibold hover:underline">
                View All <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="bg-muted animate-pulse rounded-2xl aspect-[3/4]" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
            
            <div className="mt-10 text-center md:hidden">
              <Link href="/products">
                <Button variant="outline" className="w-full">View All Products</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4 md:px-8 text-center">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-16">
              Find exactly what you're looking for by exploring our carefully organized categories.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat, i) => (
                <Link key={cat.name} href={`/products?category=${cat.name}`} className="group relative rounded-2xl overflow-hidden aspect-square block">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white font-display text-3xl font-bold tracking-wider">
                      {cat.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
