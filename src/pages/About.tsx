import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Leaf, Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Authenticity",
      description: "We believe in genuine cultural experiences and real connections with local communities.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Responsible travel that respects the environment and supports local economies.",
    },
    {
      icon: Star,
      title: "Excellence",
      description: "Unwavering commitment to quality service and unforgettable experiences.",
    },
  ];

  const testimonials = [
    {
      quote: "Wanderwise made our Bali honeymoon absolutely magical. Every detail was perfect, from the hidden temples to the beachside dinners. We couldn't have asked for more!",
      author: "Priya & Raj",
      location: "Mumbai",
    },
    {
      quote: "Our Singapore family trip was seamless from start to finish! The team's knowledge and 24/7 support made traveling with kids stress-free and enjoyable.",
      author: "The Sharma Family",
      location: "Delhi",
    },
    {
      quote: "Professional, friendly, and incredibly knowledgeable. Wanderwise turned our Vietnam adventure into the trip of a lifetime. Already planning our next journey with them!",
      author: "Ankit & Friends",
      location: "Bengaluru",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 gradient-hero text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              About Wanderwise
            </h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Your trusted partner in Southeast Asia travel adventures
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div>
                <h2 className="font-heading text-4xl font-bold mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Wanderwise was born from a passion for Southeast Asia and a desire to share its wonders with fellow travelers. What started as a group of friends exploring the region's hidden gems has grown into a dedicated team of travel experts.
                  </p>
                  <p>
                    We've walked every beach, climbed every temple, and tasted every street food dish. Our firsthand experience allows us to craft journeys that go beyond the typical tourist trail.
                  </p>
                  <p>
                    Today, we're proud to help hundreds of travelers each year discover the magic of Southeast Asia, creating memories that last a lifetime.
                  </p>
                </div>
              </div>
              
              <div>
                <Card className="shadow-card">
                  <CardContent className="p-8">
                    <h3 className="font-heading text-2xl font-bold mb-4">
                      Our Mission
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      To inspire authentic travel experiences with expert guidance, sustainable tourism practices, and unwavering commitment to customer care.
                    </p>
                    <p className="text-muted-foreground">
                      We believe travel should transform lives, build cultural bridges, and create lasting positive impact on the communities we visit.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-4xl font-bold mb-12 text-center">
              Our Values
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <Card key={value.title} className="shadow-card hover-lift">
                    <CardContent className="p-8 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-heading text-xl font-semibold mb-3">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-4xl font-bold mb-12 text-center">
              What Our Travelers Say
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <Carousel className="w-full">
                <CarouselContent>
                  {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index}>
                      <Card className="shadow-card">
                        <CardContent className="p-8 md:p-12">
                          <Quote className="h-12 w-12 text-primary/20 mb-6" />
                          <p className="text-lg text-muted-foreground mb-6 italic">
                            "{testimonial.quote}"
                          </p>
                          <div>
                            <p className="font-semibold">{testimonial.author}</p>
                            <p className="text-sm text-muted-foreground">
                              {testimonial.location}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
