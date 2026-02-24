import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">About MOKSHAA</h1>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p>
              Welcome to MOKSHAA, where we believe that furniture is not just about utility; it's about creating a sanctuary that reflects your personality and style. Founded with a passion for exceptional design and quality craftsmanship, we curate a collection that brings modern elegance into every home.
            </p>
            <p>
              Our philosophy is rooted in the idea of "Mokshaa"—a sense of liberation and peace within your own living space. We achieve this by offering pieces that are not only beautiful but also built to last, using premium materials and sustainable practices.
            </p>
            <p>
              From our handcrafted sofas to our minimalist dining tables, every item in our collection is selected with an uncompromising eye for detail. We work closely with talented designers and artisans to ensure that each piece meets our high standards of comfort, durability, and aesthetic appeal.
            </p>
            <div className="grid md:grid-cols-3 gap-8 pt-12">
              <div className="text-center">
                <h3 className="text-primary font-bold text-xl mb-2">Quality</h3>
                <p className="text-sm">Hand-selected premium materials built for longevity.</p>
              </div>
              <div className="text-center">
                <h3 className="text-primary font-bold text-xl mb-2">Design</h3>
                <p className="text-sm">Modern aesthetics that blend timeless style with functionality.</p>
              </div>
              <div className="text-center">
                <h3 className="text-primary font-bold text-xl mb-2">Service</h3>
                <p className="text-sm">Personalized support and white-glove delivery for every customer.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
