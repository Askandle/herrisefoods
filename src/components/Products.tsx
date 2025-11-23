import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingCart } from "lucide-react";

const Products = () => {
  const products = [
    {
      name: "Retail Pack",
      size: "1kg",
      price: "GH₵ 25",
      features: ["Perfect for families", "Resealable packaging", "6-month shelf life", "Recipe booklet included"],
      badge: "Popular",
      ideal: "Home cooking & baking",
    },
    {
      name: "Value Pack",
      size: "5kg",
      price: "GH₵ 110",
      features: ["Great for small bakeries", "Bulk discount", "12-month shelf life", "Free delivery (Accra)"],
      badge: "Best Value",
      ideal: "Small businesses",
    },
    {
      name: "Wholesale Pack",
      size: "25kg",
      price: "Contact Us",
      features: ["Commercial grade", "Maximum freshness", "12-month shelf life", "Volume discounts available"],
      badge: "Wholesale",
      ideal: "Restaurants & Distributors",
    },
  ];

  const scrollToOrder = () => {
    const element = document.getElementById("order");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="products" className="py-24 bg-soft-gradient">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Product Range
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect size for your needs. All products are gluten-free, additive-free, and packed with natural goodness.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl shadow-soft hover:shadow-large transition-all p-8 border border-border relative overflow-hidden group"
            >
              {/* Badge */}
              {product.badge && (
                <Badge className="absolute top-6 right-6 bg-primary text-white">
                  {product.badge}
                </Badge>
              )}

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Package className="text-primary" size={32} />
              </div>

              {/* Product Info */}
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {product.name}
              </h3>
              <p className="text-4xl font-bold text-primary mb-1">
                {product.size}
              </p>
              <p className="text-2xl font-semibold text-foreground mb-4">
                {product.price}
              </p>

              <p className="text-sm text-muted-foreground mb-6 italic">
                Ideal for: {product.ideal}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                onClick={scrollToOrder}
                className="w-full bg-primary hover:bg-primary/90 shadow-medium group"
              >
                <ShoppingCart className="mr-2 group-hover:scale-110 transition-transform" size={18} />
                Order Now
              </Button>
            </div>
          ))}
        </div>

        {/* Product Features Section */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          {[
            { icon: "🚫", title: "Gluten-Free", desc: "100% naturally free from gluten" },
            { icon: "🌱", title: "No Additives", desc: "Pure flour, nothing added" },
            { icon: "💪", title: "High Fiber", desc: "Supports digestive health" },
            { icon: "🥕", title: "Rich in Vitamin A", desc: "Essential for eye health" },
          ].map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-card rounded-2xl shadow-soft hover:shadow-medium transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
