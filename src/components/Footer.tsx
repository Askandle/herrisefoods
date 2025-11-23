import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-warm-gradient flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-2xl font-bold bg-warm-gradient bg-clip-text text-transparent">
                Herrise Foods
              </span>
            </div>
            <p className="text-accent-foreground/80 leading-relaxed">
              Premium sweet potato flour from Ghana. Naturally nutritious, perfectly pure. 
              Supporting local farmers and healthy lifestyles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-accent-foreground/80 hover:text-primary transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-accent-foreground/80 hover:text-primary transition-colors"
                >
                  Our Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("recipes")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-accent-foreground/80 hover:text-primary transition-colors"
                >
                  Recipes
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-accent-foreground/80 hover:text-primary transition-colors"
                >
                  Place Order
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="text-primary flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-accent-foreground/80">+233 599221188</p>
                  <p className="text-sm text-accent-foreground/60">Mon-Sat, 8AM-6PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-primary flex-shrink-0 mt-1" size={18} />
                <a
                  href="mailto:info@nutriroot.com"
                  className="text-accent-foreground/80 hover:text-primary transition-colors"
                >
                    herrisefoods@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-primary flex-shrink-0 mt-1" size={18} />
                <p className="text-accent-foreground/80">
                  Navrongo, Ghana<br />
                  (Delivery across Ghana)
                </p>
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Connected</h3>
            <p className="text-accent-foreground/80 mb-4">
              Follow us on social media for recipes, tips, and special offers.
            </p>
            <div className="flex gap-3 mb-6">
              <Button
                size="icon"
                variant="outline"
                className="rounded-full border-primary/20 hover:bg-primary hover:text-white"
                onClick={() => window.open("https://facebook.com", "_blank")}
              >
                <Facebook size={18} />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="rounded-full border-primary/20 hover:bg-primary hover:text-white"
                onClick={() => window.open("https://instagram.com", "_blank")}
              >
                <Instagram size={18} />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="rounded-full border-primary/20 hover:bg-primary hover:text-white"
                onClick={() => window.open("https://twitter.com", "_blank")}
              >
                <Twitter size={18} />
              </Button>
            </div>
            <Button
  className="w-full bg-primary hover:bg-primary/90"
  onClick={() => {
    const whatsappUrl =
      "https://wa.me/233599221188?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Herrise Foods%20products";
    window.location.href = whatsappUrl;
  }}
>
  WhatsApp Us
</Button>
</div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-accent-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-accent-foreground/60 text-sm text-center md:text-left">
              © {currentYear} Herrise Foods. All rights reserved. Made with ❤️ by Askandle in Ghana.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="text-accent-foreground/60 hover:text-primary transition-colors">
                Privacy Policy
              </button>
              <button className="text-accent-foreground/60 hover:text-primary transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
