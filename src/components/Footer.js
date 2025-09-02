import React from "react";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    
    <footer className="bg-card border-t border-border">
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold text-foreground">PadelStore</span>
          </div>
          <p className="text-muted-foreground">
            Your padel partner for premium equipment and court reservations.
          </p>
          <div className="flex space-x-4">
            <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>
  
        {/* Shop */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Shop</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li><a href="/rackets" className="hover:text-primary transition-colors">Rackets</a></li>
            <li><a href="/balls" className="hover:text-primary transition-colors">Balls</a></li>
            <li><a href="/outfits" className="hover:text-primary transition-colors">Clothing</a></li>
            <li><a href="/bags" className="hover:text-primary transition-colors">Bags</a></li>
            <li><a href="/accessories" className="hover:text-primary transition-colors">Accessories</a></li>
          </ul>
        </div>
  
        {/* Services */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Services</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li><a href="/reservations" className="hover:text-primary transition-colors">Court Booking</a></li>
            <li><a href="/reservations" className="hover:text-primary transition-colors">Private Lessons</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Events</a></li>
            <li><a href="/home" className="hover:text-primary transition-colors">Best Sallers</a></li>
          </ul>
        </div>
  
        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Contact</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              123 Padel Avenue, 75000 Paris
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              +33 1 23 45 67 89
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              contact@padelstore.fr
            </li>
          </ul>
        </div>
      </div>
  
      <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
        <p>&copy; 2025 PadelStore. All rights reserved.</p>
      </div>
    </div>
  </footer>
  
  );
};

export default Footer;
