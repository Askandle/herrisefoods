import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Akosua Mensah",
      role: "Mother of 3",
      rating: 5,
      text: "My family loves NutriRoot flour! It's perfect for making healthy pancakes for my kids. They can't tell the difference, and I know they're getting extra nutrition.",
      location: "Accra",
    },
    {
      name: "Chef Kwame",
      role: "Restaurant Owner",
      rating: 5,
      text: "We've been using NutriRoot for our gluten-free menu items. The quality is consistently excellent, and our customers love the unique flavor it brings to our dishes.",
      location: "Kumasi",
    },
    {
      name: "Ama Owusu",
      role: "Home Baker",
      rating: 5,
      text: "As someone who's gluten-sensitive, finding NutriRoot has been a game-changer. My cakes turn out moist and delicious every time. Highly recommend!",
      location: "Takoradi",
    },
    {
      name: "Dr. Yaw Boateng",
      role: "Nutritionist",
      rating: 5,
      text: "I recommend NutriRoot to my clients looking for healthier flour alternatives. The nutritional profile is impressive, and it's locally produced. Win-win!",
      location: "Accra",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers across Ghana who trust Herrise Foods
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 shadow-soft hover:shadow-large transition-all border border-border relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={64} className="text-primary" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-primary text-primary" size={20} />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground text-lg mb-6 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-warm-gradient flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "5,000+", label: "Happy Customers" },
            { number: "4.9/5", label: "Average Rating" },
            { number: "100+", label: "Distributors" },
            { number: "50+", label: "Restaurant Partners" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
