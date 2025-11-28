import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Award, HeadphonesIcon, MapPin, ArrowRight, Plane, Shield, Users, Calendar } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DestinationCard from "@/components/DestinationCard";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-travel.jpg";
import singaporeImage from "@/assets/singapore.jpg";
import baliImage from "@/assets/bali.jpg";
import vietnamImage from "@/assets/vietnam.jpg";
import cambodiaImage from "@/assets/cambodia.jpg";
import malaysiaImage from "@/assets/malaysia.jpg";
import thailandImage from "@/assets/thailand.jpg";
import dubaiImage from "@/assets/dubai.jpg";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const destinationsTitleRef = useRef<HTMLDivElement>(null);
  const destinationCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const featuresTitleRef = useRef<HTMLDivElement>(null);
  const featureCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaSectionRef = useRef<HTMLElement>(null);

  const destinations = [
    {
      name: "Bali",
      tagline: "Spiritual sanctuaries and lush landscapes",
      image: baliImage,
      link: "/tour-packages#bali",
    },
    {
      name: "Singapore",
      tagline: "Modern marvels and rich culture",
      image: singaporeImage,
      link: "/tour-packages#singapore",
    },
    {
      name: "Vietnam",
      tagline: "Ancient history and vibrant street life",
      image: vietnamImage,
      link: "/tour-packages#vietnam",
    },
    {
      name: "Cambodia",
      tagline: "Awe-inspiring temples and warm hospitality",
      image: cambodiaImage,
      link: "/tour-packages#cambodia",
    },
    {
      name: "Malaysia",
      tagline: "Culinary diversity and natural wonders",
      image: malaysiaImage,
      link: "/tour-packages#malaysia",
    },
    {
      name: "Thailand",
      tagline: "Tropical paradise and bustling markets",
      image: thailandImage,
      link: "/tour-packages#thailand",
    },
    {
      name: "Dubai",
      tagline: "Modern luxury meets Arabian heritage",
      image: dubaiImage,
      link: "/tour-packages#dubai",
    },
  ];

  const features = [
    {
      icon: MapPin,
      title: "Curated Destinations",
      description: "Handpicked travel experiences across Southeast Asia and Dubai, from pristine beaches to ancient temples and modern marvels",
    },
    {
      icon: Plane,
      title: "Complete Travel Solutions",
      description: "End-to-end services including flight bookings, visa assistance, and customized tour packages tailored to your preferences",
    },
    {
      icon: Shield,
      title: "Trusted & Reliable",
      description: "Secure bookings, transparent pricing, and verified accommodations for worry-free travel planning",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Expert travel consultants available round-the-clock to assist with bookings, changes, and travel emergencies",
    },
    {
      icon: Users,
      title: "Personalized Service",
      description: "Tailored itineraries for families, couples, solo travelers, and groups with attention to your unique travel style",
    },
    {
      icon: Calendar,
      title: "Flexible Booking",
      description: "Easy modifications, competitive rates, and special deals on international and domestic packages throughout the year",
    },
  ];

  useEffect(() => {
    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    heroTimeline
      .from(heroTitleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        delay: 0.3,
      })
      .from(
        heroSubtitleRef.current,
        {
          y: 50,
          opacity: 0,
          duration: 1,
        },
        "-=0.8"
      );

    gsap.from(destinationsTitleRef.current, {
      scrollTrigger: {
        trigger: destinationsTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 1,
    });

    gsap.from(destinationCardsRef.current, {
      scrollTrigger: {
        trigger: destinationCardsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 80,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
    });

    gsap.from(featuresTitleRef.current, {
      scrollTrigger: {
        trigger: featuresTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 1,
    });

    gsap.from(featureCardsRef.current, {
      scrollTrigger: {
        trigger: featureCardsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "back.out(1.7)",
    });

    gsap.from(ctaSectionRef.current, {
      scrollTrigger: {
        trigger: ctaSectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      scale: 0.9,
      opacity: 0,
      duration: 1.2,
      ease: "back.out(1.7)",
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Southeast Asia Paradise"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 text-center text-white">
            <h1 
              ref={heroTitleRef}
              className="font-heading text-5xl md:text-7xl font-bold mb-6"
            >
              Destiview: Your Gateway to<br />Southeast Asia Adventures
            </h1>
            <p 
              ref={heroSubtitleRef}
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90"
            >
              Discover, Explore, Experience. Curated trips to Bali, Singapore, Vietnam, Cambodia, Malaysia, Thailand, and Dubai.
            </p>
          </div>
        </section>

        {/* Featured Destinations */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div ref={destinationsTitleRef} className="text-center mb-12">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Featured Destinations
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore the wonders of Southeast Asia and beyond with our expertly curated travel experiences
              </p>
            </div>
            
            {/* First Row - 4 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              {destinations.slice(0, 4).map((destination, index) => (
                <div 
                  key={destination.name}
                  ref={(el) => {
                    destinationCardsRef.current[index] = el;
                  }}
                >
                  <DestinationCard {...destination} />
                </div>
              ))}
            </div>
            
            {/* Second Row - 3 cards centered */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {destinations.slice(4, 7).map((destination, index) => (
                <div 
                  key={destination.name}
                  ref={(el) => {
                    destinationCardsRef.current[index + 4] = el;
                  }}
                >
                  <DestinationCard {...destination} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div ref={featuresTitleRef} className="text-center mb-12">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Why Choose Destiview
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Your trusted partner for unforgettable journeys across Southeast Asia and beyond
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    ref={(el) => {
                      featureCardsRef.current[index] = el;
                    }}
                    className="p-6 rounded-lg bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section ref={ctaSectionRef} className="py-20 gradient-hero text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Let us help you create memories that will last a lifetime
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="px-8 py-6 text-lg font-semibold">
                Get in Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
