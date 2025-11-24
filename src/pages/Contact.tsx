import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  // Animation refs
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const contactInfoRef = useRef<HTMLDivElement>(null);
  const businessHoursRef = useRef<HTMLDivElement>(null);
  const whatsappButtonRef = useRef<HTMLButtonElement>(null);
  const socialCardRef = useRef<HTMLDivElement>(null);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi! I'm interested in planning a trip to Southeast Asia. Can you help me?"
    );
    const phoneNumber = "916364404688"; // +91 63644 04688 in international format
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const handleEmail = () => {
    const recipient = "info@destiview.in";
    const subject = encodeURIComponent("Travel Inquiry - Southeast Asia");
    const body = encodeURIComponent(
      "Hi,\n\nI'm interested in planning a trip to Southeast Asia. Please get in touch with me.\n\nThank you!"
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank");
  };

  const handleCall = () => {
    // Using tel: protocol for direct phone calls
    window.location.href = "tel:+916364404688";
  };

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

    // Contact info cards - stagger animation
    const contactCards = [
      contactInfoRef.current,
      businessHoursRef.current,
      whatsappButtonRef.current,
      socialCardRef.current,
    ];

    contactCards.forEach((card, index) => {
      if (card) {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.15,
          ease: "power2.out",
        });
      }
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
              Get in Touch
            </h1>
            <p ref={heroSubtitleRef} className="text-xl max-w-3xl mx-auto opacity-90">
              Ready to start planning your dream Southeast Asia adventure? We're here to help!
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Contact Info Card */}
              <div ref={contactInfoRef}>
                <Card className="shadow-card">
                  <CardContent className="p-8 space-y-6">
                    <div 
                      className="flex items-start space-x-4 cursor-pointer hover:bg-accent/50 p-4 rounded-lg transition-colors"
                      onClick={handleEmail}
                    >
                      <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Email</h3>
                        <p className="text-muted-foreground">info@destiview.in</p>
                        <p className="text-sm text-muted-foreground mt-1">Click to send us an email</p>
                      </div>
                    </div>
                    
                    <div 
                      className="flex items-start space-x-4 cursor-pointer hover:bg-accent/50 p-4 rounded-lg transition-colors"
                      onClick={handleCall}
                    >
                      <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Phone</h3>
                        <p className="text-muted-foreground">+91 63644 04688</p>
                        <p className="text-sm text-muted-foreground mt-1">Click to call us</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4 p-4">
                      <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Office</h3>
                        <p className="text-muted-foreground">
                          #123 MG Road<br />
                          Bengaluru, India
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Business Hours */}
              <div ref={businessHoursRef}>
                <Card className="shadow-card">
                  <CardContent className="p-8">
                    <h3 className="font-semibold text-xl mb-4">Business Hours</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* WhatsApp Button - Prominent */}
              <Button
                ref={whatsappButtonRef}
                onClick={handleWhatsApp}
                className="w-full bg-whatsapp hover:bg-whatsapp/90 text-white"
                size="lg"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat with us on WhatsApp
              </Button>

              {/* Social Media */}
              <div ref={socialCardRef}>
                <Card className="shadow-card">
                  <CardContent className="p-8">
                    <h3 className="font-semibold text-xl mb-4">Follow Us</h3>
                    <div className="flex space-x-6">
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="Follow us on Facebook"
                      >
                        <Facebook className="h-8 w-8" />
                      </a>
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="Follow us on Instagram"
                      >
                        <Instagram className="h-8 w-8" />
                      </a>
                      <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="Follow us on Twitter"
                      >
                        <Twitter className="h-8 w-8" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
