import { Link } from "wouter";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="font-display font-bold text-2xl tracking-tight text-white mb-6 block">
              LUXE<span className="text-primary">.</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Curating exceptional furniture pieces for modern, thoughtful living spaces. Elevate your home with our timeless designs.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-medium text-lg mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link href="/products?category=Sofa" className="hover:text-white transition-colors">Sofas & Sectionals</Link></li>
              <li><Link href="/products?category=Bed" className="hover:text-white transition-colors">Beds & Frames</Link></li>
              <li><Link href="/products?category=Table" className="hover:text-white transition-colors">Dining Tables</Link></li>
              <li><Link href="/products?category=Chair" className="hover:text-white transition-colors">Chairs & Benches</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-medium text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-medium text-lg mb-6">Stay in the Loop</h4>
            <p className="text-white/60 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm w-full focus:outline-none focus:border-primary transition-colors text-white"
              />
              <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Luxe Furniture. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
