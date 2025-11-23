import { Heart, Shield, Baby, Activity, Leaf, Sparkles } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Shield,
      title: "Gluten-Free",
      description: "Perfect for those with celiac disease or gluten sensitivity. Enjoy baking without worry.",
    },
    {
      icon: Sparkles,
      title: "High Antioxidants",
      description: "Rich in beta-carotene and other antioxidants that support overall wellness and immunity.",
    },
    {
      icon: Heart,
      title: "Vitamin A Rich",
      description: "Excellent source of vitamin A, essential for eye health, skin, and immune function.",
    },
    {
      icon: Baby,
      title: "Baby-Friendly",
      description: "Natural and nutritious choice for baby food and weaning. Easily digestible and healthy.",
    },
    {
      icon: Activity,
      title: "Diabetes-Friendly",
      description: "Lower glycemic index compared to regular flour, helps maintain stable blood sugar levels.",
    },
    {
      icon: Leaf,
      title: "Versatile Use",
      description: "Perfect for baking, porridge, smoothies, and as a thickener for soups and sauces.",
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Health & Nutrition Benefits
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Packed with natural goodness to support your healthy lifestyle
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-large transition-all border border-border group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Nutritional Highlight */}
        <div className="mt-16 bg-warm-gradient rounded-3xl p-8 lg:p-12 shadow-large">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-white mb-2">0g</p>
              <p className="text-white/90">Gluten</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">3g</p>
              <p className="text-white/90">Fiber per serving</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">120%</p>
              <p className="text-white/90">Daily Vitamin A</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">100%</p>
              <p className="text-white/90">Natural</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
