import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  // Animation refs
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const storyTitleRef = useRef<HTMLHeadingElement>(null);
  const storyContentRef = useRef<HTMLDivElement>(null);
  const missionCardRef = useRef<HTMLDivElement>(null);
  const valuesTitleRef = useRef<HTMLHeadingElement>(null);
  const valueCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const testimonialsTitleRef = useRef<HTMLHeadingElement>(null);
  const testimonialsCarouselRef = useRef<HTMLDivElement>(null);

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
      quote: "Destiview made our Bali honeymoon absolutely magical. Every detail was perfect, from the hidden temples to the beachside dinners. We couldn't have asked for more!",
      author: "Priya & Raj",
      location: "Mumbai",
    },
    {
      quote: "Our Singapore family trip was seamless from start to finish! The team's knowledge and 24/7 support made traveling with kids stress-free and enjoyable.",
      author: "The Sharma Family",
      location: "Delhi",
    },
    {
      quote: "Professional, friendly, and incredibly knowledgeable. Destiview turned our Vietnam adventure into the trip of a lifetime. Already planning our next journey with them!",
      author: "Ankit & Friends",
      location: "Bengaluru",
    },
  ];

  // GSAP Animations
  useEffect(() => {
    // Hero section animations
    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    heroTimeline
      .from(heroTitleRef.current, {
        y: 80,
        opacity: 0,
        duration: 1,
        delay: 0.2,
      })
      .from(
        heroSubtitleRef.current,
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.6"
      );

    // Story section animations
    gsap.from(storyTitleRef.current, {
      scrollTrigger: {
        trigger: storyTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      x: -60,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(storyContentRef.current, {
      scrollTrigger: {
        trigger: storyContentRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      x: -40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      delay: 0.2,
    });

    gsap.from(missionCardRef.current, {
      scrollTrigger: {
        trigger: missionCardRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      x: 60,
      opacity: 0,
      duration: 0.8,
      delay: 0.3,
    });

    // Values section animations
    gsap.from(valuesTitleRef.current, {
      scrollTrigger: {
        trigger: valuesTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(valueCardsRef.current, {
      scrollTrigger: {
        trigger: valueCardsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 60,
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      stagger: 0.2,
      ease: "back.out(1.7)",
    });

    // Testimonials section animations
    gsap.from(testimonialsTitleRef.current, {
      scrollTrigger: {
        trigger: testimonialsTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(testimonialsCarouselRef.current, {
      scrollTrigger: {
        trigger: testimonialsCarouselRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 60,
      opacity: 0,
      scale: 0.95,
      duration: 1,
      ease: "power2.out",
      delay: 0.2,
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 gradient-hero text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 ref={heroTitleRef} className="font-heading text-5xl md:text-6xl font-bold mb-6">
              About Destiview
            </h1>
            <p ref={heroSubtitleRef} className="text-xl max-w-3xl mx-auto opacity-90">
              Your trusted partner in Southeast Asia travel adventures
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div>
                <h2 ref={storyTitleRef} className="font-heading text-4xl font-bold mb-6">
                  Our Story
                </h2>
                <div ref={storyContentRef} className="space-y-4 text-muted-foreground">
                  <p>
                    Destiview was born from a passion for Southeast Asia and a desire to share its wonders with fellow travelers. What started as a group of friends exploring the region's hidden gems has grown into a dedicated team of travel experts.
                  </p>
                  <p>
                    We've walked every beach, climbed every temple, and tasted every street food dish. Our firsthand experience allows us to craft journeys that go beyond the typical tourist trail.
                  </p>
                  <p>
                    Today, we're proud to help hundreds of travelers each year discover the magic of Southeast Asia, creating memories that last a lifetime.
                  </p>
                </div>
              </div>
              
              <div ref={missionCardRef}>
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
            <h2 ref={valuesTitleRef} className="font-heading text-4xl font-bold mb-12 text-center">
              Our Values
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    ref={(el) => {
                      valueCardsRef.current[index] = el;
                    }}
                  >
                    <Card className="shadow-card hover-lift h-full">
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
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 ref={testimonialsTitleRef} className="font-heading text-4xl font-bold mb-12 text-center">
              What Our Travelers Say
            </h2>
            
            <div ref={testimonialsCarouselRef} className="max-w-4xl mx-auto">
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
