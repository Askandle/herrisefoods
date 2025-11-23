import { CheckCircle2 } from "lucide-react";
import sweetPotatoes from "@/assets/sweet-potatoes.jpg";

const About = () => {
  const steps = [
    {
      title: "Sourcing from Local Farmers",
      description: "We partner with trusted Ghanaian farmers who grow premium sweet potatoes using sustainable farming practices.",
    },
    {
      title: "Hygienic Processing",
      description: "Our state-of-the-art facility ensures the highest standards of cleanliness and food safety throughout processing.",
    },
    {
      title: "Dehydration & Fine Milling",
      description: "Advanced dehydration technology preserves nutrients while our precision milling creates perfectly fine flour.",
    },
    {
      title: "Quality Control Standards",
      description: "Every batch undergoes rigorous testing to ensure purity, quality, and nutritional value before packaging.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Story & Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From farm to flour, we maintain the highest standards of quality and purity
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl" />
            <img
              src={sweetPotatoes}
              alt="Fresh Ghanaian Sweet Potatoes"
              className="relative rounded-3xl shadow-large w-full h-auto object-cover"
            />
          </div>

          {/* Process Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 bg-card rounded-2xl shadow-soft hover:shadow-medium transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="text-primary" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-16 text-center max-w-4xl mx-auto">
          <div className="bg-warm-gradient p-8 lg:p-12 rounded-3xl shadow-large">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Our Mission
            </h3>
            <p className="text-white/90 text-lg">
              To provide premium, naturally nutritious sweet potato flour that supports healthy lifestyles 
              while empowering local Ghanaian farmers and promoting sustainable agriculture. 
              We believe in quality without compromise and nutrition that tastes great.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
