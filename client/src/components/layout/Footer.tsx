import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-border/10">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="md:col-span-1">
            <Link href="/" className="font-display font-bold text-3xl tracking-tight text-white mb-4 block">
              AURA
            </Link>
            <p className="text-primary-foreground/70 text-sm mt-4 max-w-xs">
              Curated furniture pieces designed for modern living. We believe in quality, sustainability, and timeless aesthetics.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Shop</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/products?category=Sofa" className="hover:text-white transition-colors">Sofas</Link></li>
              <li><Link href="/products?category=Chair" className="hover:text-white transition-colors">Chairs</Link></li>
              <li><Link href="/products?category=Table" className="hover:text-white transition-colors">Tables</Link></li>
              <li><Link href="/products?category=Bed" className="hover:text-white transition-colors">Beds</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Connect</h4>
            <p className="text-sm text-primary-foreground/70 mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-md px-3 py-2 text-sm w-full text-white placeholder:text-primary-foreground/50 focus:outline-none focus:border-white"
              />
              <button className="bg-white text-primary px-4 py-2 rounded-md text-sm font-semibold hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>
        
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} AURA Furniture. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
