import { ExternalLink } from "lucide-react";
import pancakes from "@/assets/recipe-pancakes.jpg";
import porridge from "@/assets/recipe-porridge.jpg";
import cake from "@/assets/recipe-cake.jpg";

const Recipes = () => {
  const recipes = [
    {
      title: "Fluffy Pancakes",
      description: "Golden, fluffy pancakes perfect for breakfast. Light texture with a subtle sweetness.",
      image: pancakes,
      time: "15 mins",
      difficulty: "Easy",
    },
    {
      title: "Creamy Porridge",
      description: "Nutritious and delicious porridge for a healthy start. Perfect for babies and adults.",
      image: porridge,
      time: "10 mins",
      difficulty: "Easy",
    },
    {
      title: "Moist Orange Cake",
      description: "Rich, moist cake with natural sweetness. Perfect for celebrations and special occasions.",
      image: cake,
      time: "45 mins",
      difficulty: "Medium",
    },
  ];

  return (
    <section id="recipes" className="py-24 bg-soft-gradient">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Recipe Inspiration
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover delicious ways to use Herrise Foods Sweet Potato Flour in your kitchen
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {recipes.map((recipe, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-large transition-all group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-foreground">
                      ⏱️ {recipe.time}
                    </span>
                    <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-foreground">
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {recipe.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {recipe.description}
                </p>
                <button className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  View Recipe
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Uses */}
        <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-soft">
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 text-center">
            More Ways to Use Sweet Potato Flour
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🥣", title: "Thicken Soups", desc: "Natural thickener for stews and sauces" },
              { icon: "🍞", title: "Bread Baking", desc: "Add nutrition to your homemade bread" },
              { icon: "🥤", title: "Smoothies", desc: "Boost your smoothie with extra nutrition" },
              { icon: "🍪", title: "Cookies", desc: "Create healthy, delicious cookies" },
            ].map((use, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{use.icon}</div>
                <h4 className="font-semibold text-foreground mb-2">{use.title}</h4>
                <p className="text-sm text-muted-foreground">{use.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recipes;
