import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, Send } from "lucide-react";

const OrderForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    packSize: "",
    quantity: "",
    location: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // WhatsApp message
    const message = `*New Order from Herrise Foods Website*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Pack Size:* ${formData.packSize}\n*Quantity:* ${formData.quantity}\n*Location:* ${formData.location}\n*Notes:* ${formData.notes || "None"}`;
    
    const whatsappNumber = "233599221188"; // Replace with actual number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast({
      title: "Order Submitted!",
      description: "We'll contact you shortly via WhatsApp to confirm your order.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      packSize: "",
      quantity: "",
      location: "",
      notes: "",
    });
  };

  return (
    <section id="order" className="py-24 bg-soft-gradient">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Place Your Order
            </h2>
            <p className="text-lg text-muted-foreground">
              Fill out the form below and we'll contact you via WhatsApp to confirm your order
            </p>
          </div>

          <div className="bg-card rounded-3xl shadow-large p-8 lg:p-12 border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="email" className="text-foreground">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-2"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-2"
                    placeholder="+233 XX XXX XXXX"
                  />
                </div>
              </div>

              {/* Pack Size & Quantity */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="packSize" className="text-foreground">
                    Pack Size *
                  </Label>
                  <Select
                    required
                    value={formData.packSize}
                    onValueChange={(value) => setFormData({ ...formData, packSize: value })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select pack size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1kg">1kg - Retail Pack</SelectItem>
                      <SelectItem value="5kg">5kg - Value Pack</SelectItem>
                      <SelectItem value="25kg">25kg - Wholesale Pack</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="quantity" className="text-foreground">
                    Quantity *
                  </Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="mt-2"
                    placeholder="How many packs?"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <Label htmlFor="location" className="text-foreground">
                  Delivery Location *
                </Label>
                <Input
                  id="location"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="mt-2"
                  placeholder="City and area for delivery"
                />
              </div>

              {/* Notes */}
              <div>
                <Label htmlFor="notes" className="text-foreground">
                  Additional Notes (Optional)
                </Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="mt-2"
                  placeholder="Any special requests or questions?"
                  rows={4}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 shadow-medium text-lg group"
              >
                <ShoppingCart className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                Submit Order via WhatsApp
              </Button>
            </form>
          </div>

          {/* Distributor Info */}
          <div className="mt-12 text-center p-8 bg-accent/10 rounded-2xl border border-accent/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Interested in Becoming a Distributor?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join our network of distributors across Ghana. Contact us for wholesale pricing and partnership opportunities.
            </p>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white"
              onClick={() => {
                const whatsappUrl = `https://wa.me/233599221188?text=${encodeURIComponent("I'm interested in becoming a Herrise Foods distributor")}`;
                window.open(whatsappUrl, "_blank");
              }}
            >
              <Send className="mr-2" size={18} />
              Contact for Distribution
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
