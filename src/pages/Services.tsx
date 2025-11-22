import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import singaporeImage from "@/assets/singapore.jpg";
import baliImage from "@/assets/bali.jpg";
import vietnamImage from "@/assets/vietnam.jpg";
import cambodiaImage from "@/assets/cambodia.jpg";
import malaysiaImage from "@/assets/malaysia.jpg";
import thailandImage from "@/assets/thailand.jpg";
import dubaiImage from "@/assets/dubai.jpg";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Services = () => {
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    destinations: [] as string[],
    state: "",
    district: "",
  });

  const indianStates = [
    "Kerala", "Rajasthan", "Goa", "Himachal Pradesh", "Kashmir", 
    "Uttarakhand", "Karnataka", "Tamil Nadu", "Maharashtra", "Gujarat",
    "West Bengal", "Andhra Pradesh", "Telangana", "Madhya Pradesh"
  ];

  const handleDestinationToggle = (destination: string) => {
    setFormData(prev => ({
      ...prev,
      destinations: prev.destinations.includes(destination)
        ? prev.destinations.filter(d => d !== destination)
        : [...prev.destinations, destination]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.mobile || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (formData.destinations.length === 0) {
      toast({
        title: "Select Destination",
        description: "Please select at least one destination",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Form Submitted!",
      description: "We'll contact you shortly with travel details.",
    });

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      mobile: "",
      email: "",
      destinations: [],
      state: "",
      district: "",
    });
  };

  const handleWhatsApp = () => {
    const message = `Hi! I'm interested in domestic travel packages.\n\nName: ${formData.firstName} ${formData.lastName}\nMobile: ${formData.mobile}\nEmail: ${formData.email}\nDestinations: ${formData.destinations.join(", ")}\nState: ${formData.state}\nDistrict: ${formData.district}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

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
    {
      id: "dubai",
      name: "Dubai",
      image: dubaiImage,
      culture: "Dubai is a dazzling fusion of Arabian heritage and futuristic innovation. From traditional souks to record-breaking skyscrapers, this city showcases luxury, ambition, and Middle Eastern hospitality at its finest.",
      attractions: [
        "Burj Khalifa - World's tallest building",
        "Palm Jumeirah - Iconic artificial archipelago",
        "Dubai Mall - Shopping and entertainment megacomplex",
        "Desert Safari - Dune bashing and Bedouin camps",
        "Dubai Marina - Modern waterfront district",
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

        {/* Main Services Tabs Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="packages" className="w-full">
              <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-3 mb-12">
                <TabsTrigger value="packages">Tour Packages</TabsTrigger>
                <TabsTrigger value="visa">Visa Services</TabsTrigger>
                <TabsTrigger value="flights">Flight Booking</TabsTrigger>
              </TabsList>
              
              {/* Tour Packages Tab */}
              <TabsContent value="packages">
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
                <div className="max-w-3xl mx-auto">
                  <Card className="p-8 shadow-card">
                    <h3 className="font-heading text-3xl font-bold mb-6 text-center">
                      Domestic Travel Inquiry Form
                    </h3>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name Fields */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            placeholder="Enter first name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            placeholder="Enter last name"
                            required
                          />
                        </div>
                      </div>

                      {/* Contact Fields */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="mobile">Mobile Number *</Label>
                          <Input
                            id="mobile"
                            type="tel"
                            value={formData.mobile}
                            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                            placeholder="+91 98765 43210"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email ID *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="your@email.com"
                            required
                          />
                        </div>
                      </div>

                      {/* Destination Selection */}
                      <div className="space-y-3">
                        <Label>Destinations (Select Multiple) *</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {indianStates.map((state) => (
                            <div key={state} className="flex items-center space-x-2">
                              <Checkbox
                                id={state}
                                checked={formData.destinations.includes(state)}
                                onCheckedChange={() => handleDestinationToggle(state)}
                              />
                              <Label 
                                htmlFor={state} 
                                className="text-sm font-normal cursor-pointer"
                              >
                                {state}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* State and District */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                            placeholder="Your state"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="district">District</Label>
                          <Input
                            id="district"
                            value={formData.district}
                            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                            placeholder="Your district"
                          />
                        </div>
                      </div>

                      {/* Submit Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button type="submit" className="flex-1">
                          Submit Inquiry
                        </Button>
                        <Button 
                          type="button"
                          onClick={handleWhatsApp}
                          className="flex-1 bg-whatsapp hover:bg-whatsapp/90"
                        >
                          <MessageCircle className="mr-2 h-4 w-4" />
                          WhatsApp Inquiry
                        </Button>
                      </div>
                    </form>
                  </Card>
                </div>
                  </TabsContent>
                </Tabs>
              </TabsContent>

              {/* Visa Services Tab */}
              <TabsContent value="visa">
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="font-heading text-4xl font-bold mb-4">Visa Services</h2>
                    <p className="text-muted-foreground text-lg">
                      Hassle-free visa assistance for your international travels
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    <Card className="p-6 shadow-card">
                      <h3 className="font-heading text-2xl font-bold mb-4">Tourist Visa</h3>
                      <ul className="space-y-3 text-muted-foreground mb-6">
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Complete documentation assistance</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Application form filling support</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Interview preparation guidance</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Appointment scheduling</span>
                        </li>
                      </ul>
                      <Link to="/contact">
                        <Button className="w-full">Apply Now</Button>
                      </Link>
                    </Card>

                    <Card className="p-6 shadow-card">
                      <h3 className="font-heading text-2xl font-bold mb-4">Business Visa</h3>
                      <ul className="space-y-3 text-muted-foreground mb-6">
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Express processing available</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Business invitation letter support</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Multiple entry visa assistance</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>Document verification</span>
                        </li>
                      </ul>
                      <Link to="/contact">
                        <Button className="w-full">Apply Now</Button>
                      </Link>
                    </Card>
                  </div>

                  <Card className="p-8 bg-muted/50">
                    <h3 className="font-heading text-2xl font-bold mb-4 text-center">Countries We Cover</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div className="p-3">
                        <p className="font-semibold">Singapore</p>
                      </div>
                      <div className="p-3">
                        <p className="font-semibold">Thailand</p>
                      </div>
                      <div className="p-3">
                        <p className="font-semibold">Malaysia</p>
                      </div>
                      <div className="p-3">
                        <p className="font-semibold">Vietnam</p>
                      </div>
                      <div className="p-3">
                        <p className="font-semibold">Cambodia</p>
                      </div>
                      <div className="p-3">
                        <p className="font-semibold">Indonesia</p>
                      </div>
                      <div className="p-3">
                        <p className="font-semibold">Dubai (UAE)</p>
                      </div>
                      <div className="p-3">
                        <p className="font-semibold">& More</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              {/* Flight Booking Tab */}
              <TabsContent value="flights">
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="font-heading text-4xl font-bold mb-4">Flight Booking Services</h2>
                    <p className="text-muted-foreground text-lg">
                      Best deals on domestic and international flights
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <Card className="p-6 shadow-card text-center">
                      <div className="text-4xl mb-4">✈️</div>
                      <h3 className="font-heading text-xl font-bold mb-3">Domestic Flights</h3>
                      <p className="text-muted-foreground mb-4">
                        Competitive prices on all major Indian airlines
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                        <li>• IndiGo</li>
                        <li>• Air India</li>
                        <li>• SpiceJet</li>
                        <li>• Vistara</li>
                      </ul>
                    </Card>

                    <Card className="p-6 shadow-card text-center">
                      <div className="text-4xl mb-4">🌏</div>
                      <h3 className="font-heading text-xl font-bold mb-3">International Flights</h3>
                      <p className="text-muted-foreground mb-4">
                        Best rates on global airlines
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                        <li>• Emirates</li>
                        <li>• Singapore Airlines</li>
                        <li>• Thai Airways</li>
                        <li>• Qatar Airways</li>
                      </ul>
                    </Card>

                    <Card className="p-6 shadow-card text-center">
                      <div className="text-4xl mb-4">💼</div>
                      <h3 className="font-heading text-xl font-bold mb-3">Group Bookings</h3>
                      <p className="text-muted-foreground mb-4">
                        Special discounts for group travel
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                        <li>• Family packages</li>
                        <li>• Corporate travel</li>
                        <li>• Educational tours</li>
                        <li>• Wedding groups</li>
                      </ul>
                    </Card>
                  </div>

                  <Card className="p-8 shadow-card">
                    <h3 className="font-heading text-2xl font-bold mb-6 text-center">Why Book With Us?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-start space-x-3">
                        <span className="text-accent text-2xl">✓</span>
                        <div>
                          <h4 className="font-semibold mb-1">Best Price Guarantee</h4>
                          <p className="text-sm text-muted-foreground">We match or beat any competitor's price</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-accent text-2xl">✓</span>
                        <div>
                          <h4 className="font-semibold mb-1">24/7 Support</h4>
                          <p className="text-sm text-muted-foreground">Round-the-clock customer assistance</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-accent text-2xl">✓</span>
                        <div>
                          <h4 className="font-semibold mb-1">Easy Cancellation</h4>
                          <p className="text-sm text-muted-foreground">Flexible cancellation and refund policies</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-accent text-2xl">✓</span>
                        <div>
                          <h4 className="font-semibold mb-1">Instant Confirmation</h4>
                          <p className="text-sm text-muted-foreground">Get your tickets immediately via email</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-8 text-center">
                      <Link to="/contact">
                        <Button size="lg">Book Your Flight Now</Button>
                      </Link>
                    </div>
                  </Card>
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
