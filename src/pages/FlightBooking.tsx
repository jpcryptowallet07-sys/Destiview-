import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Shield, CreditCard, AlertCircle, Clock, RefreshCw, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const FlightBooking = () => {
  // Animation refs
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const featureCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const termsTitleRef = useRef<HTMLHeadingElement>(null);
  const termsItemsRef = useRef<(HTMLDivElement | null)[]>([]);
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

  const flightTerms = [
    {
      icon: <AlertCircle className="h-6 w-6 text-primary" />,
      title: "Airfare Subject to Change",
      description: "Airfare is subject to change until the ticket is issued. We recommend confirming and issuing tickets promptly to lock in the fare.",
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "Flight Delays & Cancellations",
      description: "Destiview is not responsible for flight delays, cancellations, or rescheduling by airlines. These are beyond our control and handled by the respective airlines.",
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-primary" />,
      title: "Airport Transfers",
      description: "Airport transfers are provided as per itinerary only. Any additional transfers or changes must be requested in advance and may incur extra charges.",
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

    // Terms title animation
    gsap.from(termsTitleRef.current, {
      scrollTrigger: {
        trigger: termsTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
    });

    // Terms items stagger animation
    gsap.from(termsItemsRef.current, {
      scrollTrigger: {
        trigger: termsItemsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 40,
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

              <Card className="p-8 shadow-card mb-12 bg-amber-50 border-amber-200">
                <h2 ref={termsTitleRef} className="font-heading text-3xl font-bold mb-6">
                  Flights & Transfers Policy
                </h2>
                <div className="space-y-6">
                  {flightTerms.map((term, index) => (
                    <div
                      key={term.title}
                      ref={(el) => {
                        termsItemsRef.current[index] = el;
                      }}
                      className="flex gap-4 bg-white p-6 rounded-lg shadow-sm"
                    >
                      <div className="flex-shrink-0">{term.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{term.title}</h3>
                        <p className="text-muted-foreground">{term.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg border-l-4 border-primary">
                  <p className="text-sm text-muted-foreground">
                    <strong>Important:</strong> Please review our complete{" "}
                    <Link to="/terms-and-conditions" className="text-primary hover:underline">
                      Terms & Conditions
                    </Link>{" "}
                    for detailed information about flight bookings, cancellations, and refund policies.
                  </p>
                </div>
              </Card>

              <div ref={ctaButtonRef} className="text-center">
                <Link to="/contact">
                  <Button size="lg">
                    <Plane className="mr-2 h-5 w-5" />
                    Book Your Flight
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FlightBooking;
