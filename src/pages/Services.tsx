import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import singaporeImage from "@/assets/singapore.jpg";
import baliImage from "@/assets/bali.jpg";
import vietnamImage from "@/assets/vietnam.jpg";
import cambodiaImage from "@/assets/cambodia.jpg";
import malaysiaImage from "@/assets/malaysia.jpg";
import thailandImage from "@/assets/thailand.jpg";
import { Link } from "react-router-dom";

const Services = () => {
  const destinations = [
    {
      id: "singapore",
      name: "Singapore",
      image: singaporeImage,
      culture: "Singapore's multicultural tapestry unfolds through its festivals, languages, and culinary scene. From Chinese temples to Indian mosques and Malay markets, every corner tells a story of harmony and diversity.",
      attractions: [
        "Marina Bay Sands - Iconic rooftop infinity pool",
        "Gardens by the Bay - Futuristic Supertree Grove",
        "Sentosa Island - Theme parks and beaches",
        "Chinatown & Little India - Cultural enclaves",
        "Orchard Road - Premier shopping destination",
      ],
    },
    {
      id: "bali",
      name: "Bali",
      image: baliImage,
      culture: "Bali is a spiritual sanctuary where ancient Hindu traditions blend with natural beauty. Daily offerings, temple ceremonies, and traditional dances create an atmosphere of peace and devotion.",
      attractions: [
        "Ubud Monkey Forest - Sacred sanctuary",
        "Tanah Lot Temple - Ocean-side ancient temple",
        "Tegallalang Rice Terraces - Iconic green landscapes",
        "Kuta & Seminyak Beaches - Surfing paradise",
        "Mount Batur - Sunrise trekking adventure",
      ],
    },
    {
      id: "vietnam",
      name: "Vietnam",
      image: vietnamImage,
      culture: "Vietnam captivates with its rich history, legendary street food, and bustling markets. From ancient temples to French colonial architecture, every city reveals layers of cultural heritage.",
      attractions: [
        "Ha Long Bay - UNESCO World Heritage limestone karsts",
        "Hoi An Ancient Town - Lantern-lit streets",
        "Hanoi Old Quarter - Vibrant street food scene",
        "Cu Chi Tunnels - Historic war sites",
        "Mekong Delta - Floating markets and river life",
      ],
    },
    {
      id: "cambodia",
      name: "Cambodia",
      image: cambodiaImage,
      culture: "Cambodia's resilience and warmth shine through its people and traditions. The Khmer culture, ancient craftsmanship, and spiritual practices create a deeply moving travel experience.",
      attractions: [
        "Angkor Wat - World's largest religious monument",
        "Phnom Penh Royal Palace - Khmer architecture marvel",
        "Tonle Sap Lake - Floating villages",
        "Bayon Temple - Enigmatic stone faces",
        "Night Markets - Local crafts and cuisine",
      ],
    },
    {
      id: "malaysia",
      name: "Malaysia",
      image: malaysiaImage,
      culture: "Malaysia is a fusion of Malay, Chinese, and Indian cultures, reflected in its festivals, languages, and incredible food diversity. From rainforests to modern cities, it offers contrasts at every turn.",
      attractions: [
        "PETRONAS Twin Towers - Iconic skyline landmark",
        "Batu Caves - Hindu shrine in limestone caves",
        "Penang - Street food capital of Asia",
        "Langkawi - Tropical island paradise",
        "Taman Negara - Ancient rainforest",
      ],
    },
    {
      id: "thailand",
      name: "Thailand",
      image: thailandImage,
      culture: "The Land of Smiles welcomes visitors with Buddhist temples, golden palaces, and warm hospitality. Thai culture emphasizes respect, spirituality, and the joy of sanuk (fun) in everyday life.",
      attractions: [
        "Grand Palace Bangkok - Opulent royal complex",
        "Phuket Beaches - Tropical paradise islands",
        "Chiang Mai - Cultural heart of northern Thailand",
        "Floating Markets - Traditional riverside commerce",
        "Ayutthaya - Ancient capital ruins",
      ],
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
              Our Trip Packages
            </h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Carefully crafted journeys to Southeast Asia's most captivating destinations
            </p>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="international" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                <TabsTrigger value="international">International Trips</TabsTrigger>
                <TabsTrigger value="domestic">Domestic Trips</TabsTrigger>
              </TabsList>
              
              <TabsContent value="international" className="space-y-16">
                {destinations.map((destination, index) => (
                  <div
                    key={destination.id}
                    id={destination.id}
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                      index % 2 === 1 ? "lg:grid-flow-dense" : ""
                    }`}
                  >
                    <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                      <Card className="overflow-hidden shadow-card">
                        <img
                          src={destination.image}
                          alt={destination.name}
                          className="w-full h-80 object-cover"
                        />
                      </Card>
                    </div>
                    
                    <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                      <h2 className="font-heading text-4xl font-bold mb-4">
                        {destination.name}
                      </h2>
                      
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-heading text-xl font-semibold mb-2 text-primary">
                            Culture
                          </h3>
                          <p className="text-muted-foreground">
                            {destination.culture}
                          </p>
                        </div>
                        
                        <div>
                          <h3 className="font-heading text-xl font-semibold mb-2 text-primary">
                            Top Attractions
                          </h3>
                          <ul className="space-y-2">
                            {destination.attractions.map((attraction) => (
                              <li key={attraction} className="flex items-start">
                                <span className="text-accent mr-2">•</span>
                                <span className="text-muted-foreground">{attraction}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <Link to="/contact">
                          <Button className="mt-4">Book Now</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>
              
              <TabsContent value="domestic">
                <div className="text-center py-20">
                  <h3 className="font-heading text-3xl font-bold mb-4">Coming Soon!</h3>
                  <p className="text-muted-foreground text-lg">
                    We're working on exciting domestic travel packages. Check back soon!
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
