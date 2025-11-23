import { Button } from "@/components/ui/button";
import { ArrowRight, Package, Users } from "lucide-react";
import heroProduct from "@/assets/hero-product.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-soft-gradient" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-primary font-semibold text-sm"> 100% Natural & Gluten-Free</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
              Premium Sweet Potato Flour
            </h1>
            
            <p className="text-xl lg:text-2xl text-muted-foreground font-light">
              Naturally Nutritious, Perfectly Pure
            </p>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Sourced from the finest Ghanaian sweet potatoes, processed with care to preserve natural goodness. 
              Rich in Vitamin A, fiber, and antioxidants for your healthy lifestyle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 shadow-medium text-lg group"
                onClick={() => scrollToSection("order")}
              >
                Order Now
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white text-lg"
                onClick={() => scrollToSection("order")}
              >
                <Users className="mr-2" size={20} />
                Become a Distributor
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Package className="text-primary" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Premium Quality</p>
                  <p className="text-sm text-muted-foreground">Hygienically Processed</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">🇬🇭</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Made in Ghana</p>
                  <p className="text-sm text-muted-foreground">Supporting Local Farmers</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-slide-in-right">
            <div className="absolute inset-0 bg-warm-gradient rounded-3xl blur-2xl opacity-20" />
            <img
              src={heroProduct}
              alt="Premium NutriRoot Sweet Potato Flour Package"
              className="relative rounded-3xl shadow-large w-full h-auto object-cover"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-large p-6 animate-float">
              <p className="text-3xl font-bold text-primary">100%</p>
              <p className="text-sm text-muted-foreground font-medium">Natural</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
