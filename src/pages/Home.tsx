import { Link } from "react-router-dom";
import { ArrowRight, Award, HeadphonesIcon, MapPin } from "lucide-react";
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

const Home = () => {
  const destinations = [
    {
      name: "Bali",
      tagline: "Spiritual sanctuaries and lush landscapes",
      image: baliImage,
      link: "/services#bali",
    },
    {
      name: "Singapore",
      tagline: "Modern marvels and rich culture",
      image: singaporeImage,
      link: "/services#singapore",
    },
    {
      name: "Vietnam",
      tagline: "Ancient history and vibrant street life",
      image: vietnamImage,
      link: "/services#vietnam",
    },
    {
      name: "Cambodia",
      tagline: "Awe-inspiring temples and warm hospitality",
      image: cambodiaImage,
      link: "/services#cambodia",
    },
    {
      name: "Malaysia",
      tagline: "Culinary diversity and natural wonders",
      image: malaysiaImage,
      link: "/services#malaysia",
    },
    {
      name: "Thailand",
      tagline: "Tropical paradise and bustling markets",
      image: thailandImage,
      link: "/services#thailand",
    },
  ];

  const features = [
    {
      icon: Award,
      title: "Expert Guidance",
      description: "Years of experience curating perfect Southeast Asia journeys",
    },
    {
      icon: MapPin,
      title: "Curated Experiences",
      description: "Handpicked destinations and authentic local experiences",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Always here to help, wherever your adventure takes you",
    },
  ];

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
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Wanderwise: Your Gateway to<br />Southeast Asia Adventures
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto animate-fade-in opacity-90">
              Discover, Explore, Experience. Curated trips to Bali, Singapore, Vietnam, Cambodia, Malaysia, and Thailand.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg animate-fade-in">
                Start Planning Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Featured Destinations */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Featured Destinations
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore the wonders of Southeast Asia with our expertly curated travel experiences
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.map((destination) => (
                <DestinationCard key={destination.name} {...destination} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Why Choose Wanderwise
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We're committed to making your Southeast Asia adventure unforgettable
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="text-center p-8 rounded-lg bg-card shadow-card hover-lift"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 gradient-hero text-primary-foreground">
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
