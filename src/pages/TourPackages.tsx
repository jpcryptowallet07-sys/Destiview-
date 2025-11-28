// import { useState, useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Checkbox } from "@/components/ui/checkbox";
// import singaporeImage from "@/assets/singapore.jpg";
// import baliImage from "@/assets/bali.jpg";
// import vietnamImage from "@/assets/vietnam.jpg";
// import cambodiaImage from "@/assets/cambodia.jpg";
// import malaysiaImage from "@/assets/malaysia.jpg";
// import thailandImage from "@/assets/thailand.jpg";
// import dubaiImage from "@/assets/dubai.jpg";
// import { Link } from "react-router-dom";
// import { MessageCircle } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// // Register GSAP ScrollTrigger
// gsap.registerPlugin(ScrollTrigger);

// const TourPackages = () => {
//   const { toast } = useToast();
  
//   // Animation refs
//   const heroRef = useRef<HTMLElement>(null);
//   const heroTitleRef = useRef<HTMLHeadingElement>(null);
//   const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
//   const tabsRef = useRef<HTMLDivElement>(null);
//   const destinationRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const formRef = useRef<HTMLDivElement>(null);

//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     mobile: "",
//     email: "",
//     destinations: [] as string[],
//     state: "",
//     district: "",
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const indianStates = [
//     "Kerala", "Rajasthan", "Goa", "Himachal Pradesh", "Kashmir", 
//     "Uttarakhand", "Karnataka", "Tamil Nadu", "Maharashtra", "Gujarat",
//     "West Bengal", "Andhra Pradesh", "Telangana", "Madhya Pradesh"
//   ];

//   const handleDestinationToggle = (destination: string) => {
//     setFormData(prev => ({
//       ...prev,
//       destinations: prev.destinations.includes(destination)
//         ? prev.destinations.filter(d => d !== destination)
//         : [...prev.destinations, destination]
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!formData.firstName || !formData.lastName || !formData.mobile || !formData.email) {
//       toast({
//         title: "Missing Information",
//         description: "Please fill in all required fields",
//         variant: "destructive",
//         duration: 5000,
//       });
//       return;
//     }

//     if (formData.destinations.length === 0) {
//       toast({
//         title: "Select Destination",
//         description: "Please select at least one destination",
//         variant: "destructive",
//         duration: 5000,
//       });
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//      const scriptURL = 'https://script.google.com/macros/s/AKfycbxnn_HWl7MTtede1pLWo68sT4UkfG8QOH8G6f_9adaHsRzoDhxiZvML_xci6KKTSn_5/exec';

      
//       const formDataToSubmit = new FormData();
//       formDataToSubmit.append('First Name', formData.firstName);
//       formDataToSubmit.append('Last Name', formData.lastName);
//       formDataToSubmit.append('Mobile Number', formData.mobile);
//       formDataToSubmit.append('Email ID', formData.email);
//       formDataToSubmit.append('Destinations', formData.destinations.join(', '));
//       formDataToSubmit.append('State', formData.state);
//       formDataToSubmit.append('District', formData.district);

//       console.log('Submitting to Google Sheets...');

//       await fetch(scriptURL, {
//         method: 'POST',
//         body: formDataToSubmit,
//         mode: 'no-cors'
//       });

//       console.log('Submission successful!');

//       toast({
//         title: "Form Submitted Successfully!",
//         description: "We'll contact you shortly with travel details.",
//         duration: 5000,
//       });

//       setFormData({
//         firstName: "",
//         lastName: "",
//         mobile: "",
//         email: "",
//         destinations: [],
//         state: "",
//         district: "",
//       });

//     } catch (error) {
//       console.error('Submission error:', error);
//       toast({
//         title: "Submission Failed",
//         description: "Please try again or contact us via WhatsApp",
//         variant: "destructive",
//         duration: 5000,
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleWhatsApp = () => {
//     const message = `Hi! I'm interested in domestic travel packages.\n\nName: ${formData.firstName} ${formData.lastName}\nMobile: ${formData.mobile}\nEmail: ${formData.email}\nDestinations: ${formData.destinations.join(", ")}\nState: ${formData.state}\nDistrict: ${formData.district}`;
//     const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
//     window.open(whatsappUrl, '_blank');
//   };

//   const internationalTrips = [
//     {
//       id: "singapore",
//       name: "Singapore",
//       image: singaporeImage,
//       culture: "Singapore's multicultural tapestry unfolds through its festivals, languages, and culinary scene. From Chinese temples to Indian mosques and Malay markets, every corner tells a story of harmony and diversity.",
//       attractions: [
//         "Marina Bay Sands - Iconic rooftop infinity pool",
//         "Gardens by the Bay - Futuristic Supertree Grove",
//         "Sentosa Island - Theme parks and beaches",
//         "Chinatown & Little India - Cultural enclaves",
//         "Orchard Road - Premier shopping destination",
//       ],
//     },
//     {
//       id: "bali",
//       name: "Bali",
//       image: baliImage,
//       culture: "Bali is a spiritual sanctuary where ancient Hindu traditions blend with natural beauty. Daily offerings, temple ceremonies, and traditional dances create an atmosphere of peace and devotion.",
//       attractions: [
//         "Ubud Monkey Forest - Sacred sanctuary",
//         "Tanah Lot Temple - Ocean-side ancient temple",
//         "Tegallalang Rice Terraces - Iconic green landscapes",
//         "Kuta & Seminyak Beaches - Surfing paradise",
//         "Mount Batur - Sunrise trekking adventure",
//       ],
//     },
//     {
//       id: "vietnam",
//       name: "Vietnam",
//       image: vietnamImage,
//       culture: "Vietnam captivates with its rich history, legendary street food, and bustling markets. From ancient temples to French colonial architecture, every city reveals layers of cultural heritage.",
//       attractions: [
//         "Ha Long Bay - UNESCO World Heritage limestone karsts",
//         "Hoi An Ancient Town - Lantern-lit streets",
//         "Hanoi Old Quarter - Vibrant street food scene",
//         "Cu Chi Tunnels - Historic war sites",
//         "Mekong Delta - Floating markets and river life",
//       ],
//     },
//     {
//       id: "cambodia",
//       name: "Cambodia",
//       image: cambodiaImage,
//       culture: "Cambodia's resilience and warmth shine through its people and traditions. The Khmer culture, ancient craftsmanship, and spiritual practices create a deeply moving travel experience.",
//       attractions: [
//         "Angkor Wat - World's largest religious monument",
//         "Phnom Penh Royal Palace - Khmer architecture marvel",
//         "Tonle Sap Lake - Floating villages",
//         "Bayon Temple - Enigmatic stone faces",
//         "Night Markets - Local crafts and cuisine",
//       ],
//     },
//     {
//       id: "malaysia",
//       name: "Malaysia",
//       image: malaysiaImage,
//       culture: "Malaysia is a fusion of Malay, Chinese, and Indian cultures, reflected in its festivals, languages, and incredible food diversity. From rainforests to modern cities, it offers contrasts at every turn.",
//       attractions: [
//         "PETRONAS Twin Towers - Iconic skyline landmark",
//         "Batu Caves - Hindu shrine in limestone caves",
//         "Penang - Street food capital of Asia",
//         "Langkawi - Tropical island paradise",
//         "Taman Negara - Ancient rainforest",
//       ],
//     },
//     {
//       id: "thailand",
//       name: "Thailand",
//       image: thailandImage,
//       culture: "The Land of Smiles welcomes visitors with Buddhist temples, golden palaces, and warm hospitality. Thai culture emphasizes respect, spirituality, and the joy of sanuk (fun) in everyday life.",
//       attractions: [
//         "Grand Palace Bangkok - Opulent royal complex",
//         "Phuket Beaches - Tropical paradise islands",
//         "Chiang Mai - Cultural heart of northern Thailand",
//         "Floating Markets - Traditional riverside commerce",
//         "Ayutthaya - Ancient capital ruins",
//       ],
//     },
//     {
//       id: "dubai",
//       name: "Dubai",
//       image: dubaiImage,
//       culture: "Dubai is a dazzling fusion of Arabian heritage and futuristic innovation. From traditional souks to record-breaking skyscrapers, this city showcases luxury, ambition, and Middle Eastern hospitality at its finest.",
//       attractions: [
//         "Burj Khalifa - World's tallest building",
//         "Palm Jumeirah - Iconic artificial archipelago",
//         "Dubai Mall - Shopping and entertainment megacomplex",
//         "Desert Safari - Dune bashing and Bedouin camps",
//         "Dubai Marina - Modern waterfront district",
//       ],
//     },
//   ];

//   // GSAP Animations
//   useEffect(() => {
//     // Hero section animations
//     const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    
//     heroTimeline
//       .from(heroTitleRef.current, {
//         y: 80,
//         opacity: 0,
//         duration: 1,
//         delay: 0.2,
//       })
//       .from(
//         heroSubtitleRef.current,
//         {
//           y: 40,
//           opacity: 0,
//           duration: 0.8,
//         },
//         "-=0.6"
//       );

//     // Tabs animation
//     gsap.from(tabsRef.current, {
//       scrollTrigger: {
//         trigger: tabsRef.current,
//         start: "top 85%",
//         toggleActions: "play none none none",
//       },
//       y: 30,
//       opacity: 0,
//       duration: 0.8,
//     });

//     // Destination cards animation
//     destinationRefs.current.forEach((card, index) => {
//       if (card) {
//         const image = card.querySelector('.destination-image');
//         const content = card.querySelector('.destination-content');

//         gsap.from(card, {
//           scrollTrigger: {
//             trigger: card,
//             start: "top 80%",
//             toggleActions: "play none none none",
//           },
//           opacity: 0,
//           duration: 0.6,
//         });

//         if (image) {
//           gsap.from(image, {
//             scrollTrigger: {
//               trigger: card,
//               start: "top 75%",
//               toggleActions: "play none none none",
//             },
//             x: index % 2 === 0 ? -50 : 50,
//             opacity: 0,
//             duration: 0.8,
//             delay: 0.2,
//           });
//         }

//         if (content) {
//           gsap.from(content, {
//             scrollTrigger: {
//               trigger: card,
//               start: "top 75%",
//               toggleActions: "play none none none",
//             },
//             x: index % 2 === 0 ? 50 : -50,
//             opacity: 0,
//             duration: 0.8,
//             delay: 0.3,
//           });
//         }
//       }
//     });

//     // Form animation
//     if (formRef.current) {
//       gsap.from(formRef.current, {
//         scrollTrigger: {
//           trigger: formRef.current,
//           start: "top 80%",
//           toggleActions: "play none none none",
//         },
//         scale: 0.95,
//         opacity: 0,
//         duration: 1,
//         ease: "back.out(1.7)",
//       });
//     }

//     // Cleanup
//     return () => {
//       ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//     };
//   }, []);

//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
      
//       <main className="flex-grow">
//         <section ref={heroRef} className="py-20 gradient-hero text-primary-foreground">
//           <div className="container mx-auto px-4 text-center">
//             <h1 ref={heroTitleRef} className="font-heading text-5xl md:text-6xl font-bold mb-6">
//               Tour Packages
//             </h1>
//             <p ref={heroSubtitleRef} className="text-xl max-w-3xl mx-auto opacity-90">
//               Carefully crafted journeys to Southeast Asia's most captivating destinations
//             </p>
//           </div>
//         </section>

//         <section className="py-16">
//           <div className="container mx-auto px-4">
//             <div ref={tabsRef}>
//               <Tabs defaultValue="international" className="w-full">
//                 <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
//                   <TabsTrigger value="international">International Trips</TabsTrigger>
//                   <TabsTrigger value="domestic">Domestic Trips</TabsTrigger>
//                 </TabsList>
            
//                 <TabsContent value="international" className="space-y-16">
//                   {internationalTrips.map((destination, index) => (
//                     <div
//                       key={destination.id}
//                       id={destination.id}
//                       ref={(el) => {
//                         destinationRefs.current[index] = el;
//                       }}
//                       className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
//                         index % 2 === 1 ? "lg:grid-flow-dense" : ""
//                       }`}
//                     >
//                       <div className={`destination-image ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
//                         <Card className="overflow-hidden shadow-card">
//                           <img
//                             src={destination.image}
//                             alt={destination.name}
//                             className="w-full h-80 object-cover"
//                           />
//                         </Card>
//                       </div>
                      
//                       <div className={`destination-content ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
//                         <h2 className="font-heading text-4xl font-bold mb-4">
//                           {destination.name}
//                         </h2>
                        
//                         <div className="space-y-4">
//                           <div>
//                             <h3 className="font-heading text-xl font-semibold mb-2 text-primary">
//                               Culture
//                             </h3>
//                             <p className="text-muted-foreground">
//                               {destination.culture}
//                             </p>
//                           </div>
                          
//                           <div>
//                             <h3 className="font-heading text-xl font-semibold mb-2 text-primary">
//                               Top Attractions
//                             </h3>
//                             <ul className="space-y-2">
//                               {destination.attractions.map((attraction) => (
//                                 <li key={attraction} className="flex items-start">
//                                   <span className="text-accent mr-2">•</span>
//                                   <span className="text-muted-foreground">{attraction}</span>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
                          
//                           <Link to="/contact">
//                             <Button className="mt-4">Book Now</Button>
//                           </Link>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </TabsContent>
            
//                 <TabsContent value="domestic">
//                   <div ref={formRef} className="max-w-3xl mx-auto">
//                     <Card className="p-8 shadow-card">
//                       <h3 className="font-heading text-3xl font-bold mb-6 text-center">
//                         Domestic Travel Inquiry Form
//                       </h3>
                      
//                       <form onSubmit={handleSubmit} className="space-y-6">
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div className="space-y-2">
//                             <Label htmlFor="firstName">First Name *</Label>
//                             <Input
//                               id="firstName"
//                               value={formData.firstName}
//                               onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
//                               placeholder="Enter first name"
//                               required
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="lastName">Last Name *</Label>
//                             <Input
//                               id="lastName"
//                               value={formData.lastName}
//                               onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
//                               placeholder="Enter last name"
//                               required
//                             />
//                           </div>
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div className="space-y-2">
//                             <Label htmlFor="mobile">Mobile Number *</Label>
//                             <Input
//                               id="mobile"
//                               type="tel"
//                               value={formData.mobile}
//                               onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
//                               placeholder="+91 98765 43210"
//                               required
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="email">Email ID *</Label>
//                             <Input
//                               id="email"
//                               type="email"
//                               value={formData.email}
//                               onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                               placeholder="your@email.com"
//                               required
//                             />
//                           </div>
//                         </div>

//                         <div className="space-y-3">
//                           <Label>Destinations (Select Multiple) *</Label>
//                           <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//                             {indianStates.map((state) => (
//                               <div key={state} className="flex items-center space-x-2">
//                                 <Checkbox
//                                   id={state}
//                                   checked={formData.destinations.includes(state)}
//                                   onCheckedChange={() => handleDestinationToggle(state)}
//                                 />
//                                 <Label 
//                                   htmlFor={state} 
//                                   className="text-sm font-normal cursor-pointer"
//                                 >
//                                   {state}
//                                 </Label>
//                               </div>
//                             ))}
//                           </div>
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div className="space-y-2">
//                             <Label htmlFor="state">State</Label>
//                             <Input
//                               id="state"
//                               value={formData.state}
//                               onChange={(e) => setFormData({ ...formData, state: e.target.value })}
//                               placeholder="Your state"
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="district">District</Label>
//                             <Input
//                               id="district"
//                               value={formData.district}
//                               onChange={(e) => setFormData({ ...formData, district: e.target.value })}
//                               placeholder="Your district"
//                             />
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-3">
//                           <Button type="submit" className="flex-1" disabled={isSubmitting}>
//                             {isSubmitting ? "Submitting..." : "Submit Inquiry"}
//                           </Button>
//                           <Button 
//                             type="button"
//                             onClick={handleWhatsApp}
//                             className="flex-1 bg-whatsapp hover:bg-whatsapp/90"
//                           >
//                             <MessageCircle className="mr-2 h-4 w-4" />
//                             WhatsApp Inquiry
//                           </Button>
//                         </div>
//                       </form>
//                     </Card>
//                   </div>
//                 </TabsContent>
//               </Tabs>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default TourPackages;
import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const TourPackages = () => {
  const { toast } = useToast();
  const location = useLocation();
  
  // Animation refs
  const heroRef = useRef<HTMLElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const destinationRefs = useRef<(HTMLDivElement | null)[]>([]);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    destinations: [] as string[],
    state: "",
    district: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.mobile || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
        duration: 5000,
      });
      return;
    }

    if (formData.destinations.length === 0) {
      toast({
        title: "Select Destination",
        description: "Please select at least one destination",
        variant: "destructive",
        duration: 5000,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const scriptURL = 'https://script.google.com/macros/s/AKfycbxnn_HWl7MTtede1pLWo68sT4UkfG8QOH8G6f_9adaHsRzoDhxiZvML_xci6KKTSn_5/exec';

      const formDataToSubmit = new FormData();
      formDataToSubmit.append('First Name', formData.firstName);
      formDataToSubmit.append('Last Name', formData.lastName);
      formDataToSubmit.append('Mobile Number', formData.mobile);
      formDataToSubmit.append('Email ID', formData.email);
      formDataToSubmit.append('Destinations', formData.destinations.join(', '));
      formDataToSubmit.append('State', formData.state);
      formDataToSubmit.append('District', formData.district);

      console.log('Submitting to Google Sheets...');

      await fetch(scriptURL, {
        method: 'POST',
        body: formDataToSubmit,
        mode: 'no-cors'
      });

      console.log('Submission successful!');

      toast({
        title: "Form Submitted Successfully!",
        description: "We'll contact you shortly with travel details.",
        duration: 5000,
      });

      setFormData({
        firstName: "",
        lastName: "",
        mobile: "",
        email: "",
        destinations: [],
        state: "",
        district: "",
      });

    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us via WhatsApp",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = `Hi! I'm interested in domestic travel packages.\n\nName: ${formData.firstName} ${formData.lastName}\nMobile: ${formData.mobile}\nEmail: ${formData.email}\nDestinations: ${formData.destinations.join(", ")}\nState: ${formData.state}\nDistrict: ${formData.district}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const internationalTrips = [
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

    // Tabs animation
    gsap.from(tabsRef.current, {
      scrollTrigger: {
        trigger: tabsRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
    });

    // Destination cards animation
    destinationRefs.current.forEach((card, index) => {
      if (card) {
        const image = card.querySelector('.destination-image');
        const content = card.querySelector('.destination-content');

        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          duration: 0.6,
        });

        if (image) {
          gsap.from(image, {
            scrollTrigger: {
              trigger: card,
              start: "top 75%",
              toggleActions: "play none none none",
            },
            x: index % 2 === 0 ? -50 : 50,
            opacity: 0,
            duration: 0.8,
            delay: 0.2,
          });
        }

        if (content) {
          gsap.from(content, {
            scrollTrigger: {
              trigger: card,
              start: "top 75%",
              toggleActions: "play none none none",
            },
            x: index % 2 === 0 ? 50 : -50,
            opacity: 0,
            duration: 0.8,
            delay: 0.3,
          });
        }
      }
    });

    // Form animation
    if (formRef.current) {
      gsap.from(formRef.current, {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)",
      });
    }

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Scroll to hash section when navigating from other pages
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const headerOffset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 500);
    }
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <section ref={heroRef} className="py-20 gradient-hero text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 ref={heroTitleRef} className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Tour Packages
            </h1>
            <p ref={heroSubtitleRef} className="text-xl max-w-3xl mx-auto opacity-90">
              Carefully crafted journeys to Southeast Asia's most captivating destinations
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div ref={tabsRef}>
              <Tabs defaultValue="international" className="w-full">
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                  <TabsTrigger value="international">International Trips</TabsTrigger>
                  <TabsTrigger value="domestic">Domestic Trips</TabsTrigger>
                </TabsList>
            
                <TabsContent value="international" className="space-y-16">
                  {internationalTrips.map((destination, index) => (
                    <div
                      key={destination.id}
                      id={destination.id}
                      ref={(el) => {
                        destinationRefs.current[index] = el;
                      }}
                      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                        index % 2 === 1 ? "lg:grid-flow-dense" : ""
                      }`}
                    >
                      <div className={`destination-image ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                        <Card className="overflow-hidden shadow-card">
                          <img
                            src={destination.image}
                            alt={destination.name}
                            className="w-full h-80 object-cover"
                          />
                        </Card>
                      </div>
                      
                      <div className={`destination-content ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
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
                  <div ref={formRef} className="max-w-3xl mx-auto">
                    <Card className="p-8 shadow-card">
                      <h3 className="font-heading text-3xl font-bold mb-6 text-center">
                        Domestic Travel Inquiry Form
                      </h3>
                      
                      <form onSubmit={handleSubmit} className="space-y-6">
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

                        <div className="flex flex-col sm:flex-row gap-3">
                          <Button type="submit" className="flex-1" disabled={isSubmitting}>
                            {isSubmitting ? "Submitting..." : "Submit Inquiry"}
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TourPackages;
