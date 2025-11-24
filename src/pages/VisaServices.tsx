import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, FileText, Globe } from "lucide-react";
import { Link } from "react-router-dom";

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const VisaServices = () => {
  // Animation refs
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const visaTypeCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const countriesTitleRef = useRef<HTMLHeadingElement>(null);
  const countriesGridRef = useRef<HTMLDivElement>(null);
  const whyChooseTitleRef = useRef<HTMLHeadingElement>(null);
  const whyChooseItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaButtonRef = useRef<HTMLDivElement>(null);

  const visaTypes = [
    {
      title: "Tourist Visa",
      icon: <Globe className="h-8 w-8 text-primary" />,
      description: "For leisure travel and exploring new destinations",
      features: [
        "Standard processing: 7-10 business days",
        "Express processing available",
        "Multiple entry options",
        "Validity up to 6 months",
      ],
    },
    {
      title: "Business Visa",
      icon: <FileText className="h-8 w-8 text-primary" />,
      description: "For business meetings, conferences, and trade",
      features: [
        "Priority processing available",
        "Long-term validity options",
        "Multiple entry permissions",
        "Document assistance included",
      ],
    },
    {
      title: "Transit Visa",
      icon: <Clock className="h-8 w-8 text-primary" />,
      description: "For travelers passing through countries",
      features: [
        "Quick processing: 3-5 business days",
        "Short-term validity",
        "Airport transit support",
        "24/7 helpline available",
      ],
    },
  ];

  const countries = [
    "Singapore", "Thailand", "Malaysia", "Vietnam", "Cambodia", 
    "Bali (Indonesia)", "Dubai (UAE)", "Japan", "South Korea", "China"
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

    // Visa type cards stagger animation
    gsap.from(visaTypeCardsRef.current, {
      scrollTrigger: {
        trigger: visaTypeCardsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 80,
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      stagger: 0.2,
      ease: "back.out(1.7)",
    });

    // Countries section animations
    gsap.from(countriesTitleRef.current, {
      scrollTrigger: {
        trigger: countriesTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(countriesGridRef.current, {
      scrollTrigger: {
        trigger: countriesGridRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: 0.2,
    });

    // Why Choose section animations
    gsap.from(whyChooseTitleRef.current, {
      scrollTrigger: {
        trigger: whyChooseTitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(whyChooseItemsRef.current, {
      scrollTrigger: {
        trigger: whyChooseItemsRef.current[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
      x: -50,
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
      delay: 0.6,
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
              Visa Services
            </h1>
            <p ref={heroSubtitleRef} className="text-xl max-w-3xl mx-auto opacity-90">
              Hassle-free visa assistance for your international travels
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {visaTypes.map((visa, index) => (
                  <div
                    key={visa.title}
                    ref={(el) => {
                      visaTypeCardsRef.current[index] = el;
                    }}
                  >
                    <Card className="p-6 shadow-card hover:shadow-xl transition-shadow h-full">
                      <div className="mb-4">{visa.icon}</div>
                      <h3 className="font-heading text-2xl font-bold mb-3">{visa.title}</h3>
                      <p className="text-muted-foreground mb-4">{visa.description}</p>
                      <ul className="space-y-2">
                        {visa.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                ))}
              </div>

              <Card className="p-8 shadow-card mb-12">
                <h2 ref={countriesTitleRef} className="font-heading text-3xl font-bold mb-6">
                  Countries We Cover
                </h2>
                <div ref={countriesGridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {countries.map((country) => (
                    <div key={country} className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{country}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-8 shadow-card">
                <h2 ref={whyChooseTitleRef} className="font-heading text-3xl font-bold mb-6">
                  Why Choose Our Visa Services?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div
                    ref={(el) => {
                      whyChooseItemsRef.current[0] = el;
                    }}
                  >
                    <h3 className="font-semibold text-lg mb-2 text-primary">Expert Guidance</h3>
                    <p className="text-muted-foreground">
                      Our team of visa specialists ensures your application is complete and accurate
                    </p>
                  </div>
                  <div
                    ref={(el) => {
                      whyChooseItemsRef.current[1] = el;
                    }}
                  >
                    <h3 className="font-semibold text-lg mb-2 text-primary">Fast Processing</h3>
                    <p className="text-muted-foreground">
                      We prioritize your application for the quickest turnaround time
                    </p>
                  </div>
                  <div
                    ref={(el) => {
                      whyChooseItemsRef.current[2] = el;
                    }}
                  >
                    <h3 className="font-semibold text-lg mb-2 text-primary">Document Support</h3>
                    <p className="text-muted-foreground">
                      Comprehensive assistance with all required documentation and forms
                    </p>
                  </div>
                  <div
                    ref={(el) => {
                      whyChooseItemsRef.current[3] = el;
                    }}
                  >
                    <h3 className="font-semibold text-lg mb-2 text-primary">High Success Rate</h3>
                    <p className="text-muted-foreground">
                      99% approval rate with our meticulous application process
                    </p>
                  </div>
                </div>
                <div ref={ctaButtonRef} className="text-center">
                  <Link to="/contact">
                    <Button size="lg">Apply for Visa</Button>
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

export default VisaServices;
