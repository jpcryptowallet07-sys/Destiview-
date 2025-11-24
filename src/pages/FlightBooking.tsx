import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, MapPin, Calendar, Users, Shield, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const FlightBooking = () => {
  // Animation refs
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const featureCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const popularRoutesTitleRef = useRef<HTMLHeadingElement>(null);
  const routeCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const servicesTitleRef = useRef<HTMLHeadingElement>(null);
  const serviceItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaButtonRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: <Plane className="h-8 w-8 text-primary" />,
      title: "Global Airlines",
      description: "Access to 500+ airlines worldwide with competitive fares",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Secure Booking",
      description: "Safe and encrypted payment gateway for your peace of mind",
    },
    {
      icon: <CreditCard className="h-8 w-8 text-primary" />,
      title: "Best Prices",
      description: "Compare prices and get the best deals on flight tickets",
    },
    {
      icon: <Calendar className="h-8 w-8 text-primary" />,
      title: "Flexible Dates",
      description: "Easy date changes and flexible booking options available",
    },
  ];

  const popularRoutes = [
    { from: "India", to: "Singapore", price: "₹12,500" },
    { from: "India", to: "Dubai", price: "₹15,800" },
    { from: "India", to: "Thailand", price: "₹18,200" },
    { from: "India", to: "Malaysia", price: "₹16,500" },
    { from: "India", to: "Bali", price: "₹22,000" },
    { from: "India", to: "Vietnam", price: "₹19,500" },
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

    // Feature cards stagger animation
    gsap.from(featureCardsRef.current, {
      scrollTrigger: {
        trigger: featureCardsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 60,
      opacity: 0,
      scale: 0.95,
      duration: 0.7,
      stagger: 0.15,
      ease: "back.out(1.7)",
    });

    // Popular routes title animation
    gsap.from(popularRoutesTitleRef.current, {
      scrollTrigger: {
        trigger: popularRoutesTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
    });

    // Route cards stagger animation
    gsap.from(routeCardsRef.current, {
      scrollTrigger: {
        trigger: routeCardsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
    });

    // Services title animation
    gsap.from(servicesTitleRef.current, {
      scrollTrigger: {
        trigger: servicesTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
    });

    // Service items stagger animation
    gsap.from(serviceItemsRef.current, {
      scrollTrigger: {
        trigger: serviceItemsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      x: -40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "power2.out",
    });

    // CTA button animation
    gsap.from(ctaButtonRef.current, {
      scrollTrigger: {
        trigger: ctaButtonRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.7)",
      delay: 0.5,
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
        <section className="py-20 gradient-hero text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 ref={heroTitleRef} className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Flight Booking
            </h1>
            <p ref={heroSubtitleRef} className="text-xl max-w-3xl mx-auto opacity-90">
              Book your flights with ease and get the best deals on airfare
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    ref={(el) => {
                      featureCardsRef.current[index] = el;
                    }}
                  >
                    <Card className="p-6 shadow-card hover:shadow-xl transition-shadow text-center h-full">
                      <div className="flex justify-center mb-4">{feature.icon}</div>
                      <h3 className="font-heading text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </Card>
                  </div>
                ))}
              </div>

              <Card className="p-8 shadow-card mb-12">
                <h2 ref={popularRoutesTitleRef} className="font-heading text-3xl font-bold mb-6 text-center">
                  Popular Routes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {popularRoutes.map((route, index) => (
                    <div
                      key={index}
                      ref={(el) => {
                        routeCardsRef.current[index] = el;
                      }}
                    >
                      <Card className="p-6 border-2 hover:border-primary transition-colors">
                        <div className="flex items-center gap-3 mb-3">
                          <MapPin className="h-5 w-5 text-primary" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold">{route.from}</span>
                              <Plane className="h-4 w-4 text-muted-foreground" />
                              <span className="font-semibold">{route.to}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-sm text-muted-foreground">Starting from</span>
                          <span className="font-bold text-xl text-primary">{route.price}</span>
                        </div>
                      </Card>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-8 shadow-card">
                <h2 ref={servicesTitleRef} className="font-heading text-3xl font-bold mb-6">
                  Our Flight Services
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div
                    ref={(el) => {
                      serviceItemsRef.current[0] = el;
                    }}
                    className="flex gap-4"
                  >
                    <Users className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Group Bookings</h3>
                      <p className="text-muted-foreground">
                        Special discounts for group travel with dedicated support
                      </p>
                    </div>
                  </div>
                  <div
                    ref={(el) => {
                      serviceItemsRef.current[1] = el;
                    }}
                    className="flex gap-4"
                  >
                    <Calendar className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Multi-City Bookings</h3>
                      <p className="text-muted-foreground">
                        Plan complex itineraries with multiple destinations
                      </p>
                    </div>
                  </div>
                  <div
                    ref={(el) => {
                      serviceItemsRef.current[2] = el;
                    }}
                    className="flex gap-4"
                  >
                    <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Travel Insurance</h3>
                      <p className="text-muted-foreground">
                        Comprehensive travel insurance options available
                      </p>
                    </div>
                  </div>
                  <div
                    ref={(el) => {
                      serviceItemsRef.current[3] = el;
                    }}
                    className="flex gap-4"
                  >
                    <CreditCard className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">EMI Options</h3>
                      <p className="text-muted-foreground">
                        Easy installment plans for your convenience
                      </p>
                    </div>
                  </div>
                </div>
                <div ref={ctaButtonRef} className="text-center">
                  <Link to="/contact">
                    <Button size="lg">
                      <Plane className="mr-2 h-5 w-5" />
                      Book Your Flight
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FlightBooking;
