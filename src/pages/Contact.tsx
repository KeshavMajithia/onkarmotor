import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useCarStore } from "@/hooks/useCarStore";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { api } from "@/services/api";

const Contact = () => {
  const { toast } = useToast();
  const { cars } = useCarStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    carId: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate required fields
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    const selectedCar = cars.find((c) => c.id === formData.carId);

    try {
      await api.submitInquiry({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        carId: formData.carId || undefined,
        carName: selectedCar
          ? `${selectedCar.company} ${selectedCar.model} (${selectedCar.year})`
          : undefined,
        message: formData.message.trim(),
      });

      toast({
        title: "Message Sent!",
        description: "We'll get back to you as soon as possible.",
      });

      setFormData({ name: "", phone: "", email: "", carId: "", message: "" });
    } catch (error: any) {
      toast({
        title: "Error sending message",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "+91 88005 67666",
      link: "tel:+918800567666",
      secondary: "+91 98116 19927",
      secondaryLink: "tel:+919811619927",
    },
    {
      icon: Mail,
      title: "Email",
      content: "onkarsinghtaneja@gmail.com",
      link: "mailto:onkarsinghtaneja@gmail.com",
    },
    {
      icon: MapPin,
      title: "Address",
      content: "Plot #283, Sector-28, DLF Phase-IV, Gurugram-122001, Haryana, India",
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Sat: 9AM - 7PM",
      secondary: "Sunday: 10AM - 4PM",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Contact</span>
          </nav>
          <h1 className="font-display text-3xl font-bold md:text-4xl">Contact Us</h1>
          <p className="mt-2 text-muted-foreground">
            Get in touch with our team - we're here to help you find your perfect car
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="mb-6 font-display text-2xl font-bold">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 88005 67666"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="car">Interested In (Optional)</Label>
                  <Select
                    value={formData.carId}
                    onValueChange={(value) =>
                      setFormData({ ...formData, carId: value })
                    }
                  >
                    <SelectTrigger id="car">
                      <SelectValue placeholder="Select a car (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {cars.map((car) => (
                        <SelectItem key={car.id} value={car.id}>
                          {car.company} {car.model} ({car.year})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us what you're looking for or any questions you have..."
                    rows={5}
                  />
                </div>

                <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                  <Send className="mr-2 h-4 w-4" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold">Get in Touch</h2>
              <p className="text-muted-foreground">
                Visit our showroom or reach out to us directly. Our team is always
                ready to assist you in finding the perfect pre-owned car.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="border-border/50">
                    <CardContent className="flex items-start gap-4 p-4">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{info.title}</h3>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-sm text-muted-foreground hover:text-primary"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-sm text-muted-foreground">{info.content}</p>
                        )}
                        {info.secondary && (
                          info.secondaryLink ? (
                            <a
                              href={info.secondaryLink}
                              className="block text-sm text-muted-foreground hover:text-primary"
                            >
                              {info.secondary}
                            </a>
                          ) : (
                            <p className="text-sm text-muted-foreground">{info.secondary}</p>
                          )
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <Card className="border-success/30 bg-success/5">
                <CardContent className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display font-semibold">
                      Prefer WhatsApp?
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Chat with us instantly for quick responses
                    </p>
                  </div>
                  <Button asChild className="bg-success hover:bg-success/90">
                    <a
                      href="https://wa.me/918800567666?text=Hi, I'm interested in buying a car from Onkar Motor."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Chat Now
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
