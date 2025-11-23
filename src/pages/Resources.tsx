import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BookOpen } from "lucide-react";

const Resources = () => {
  const [selectedBlog, setSelectedBlog] = useState<typeof blogPosts[0] | null>(null);
  
  const faqs = [
    {
      question: "What travel documents do I need?",
      answer: "You'll need a valid passport with at least 6 months validity, appropriate visas for your destinations, and travel insurance. We help guide you through the documentation process for each country.",
    },
    {
      question: "Can I customize my trip?",
      answer: "Absolutely! We specialize in creating personalized itineraries tailored to your interests, budget, and travel style. Contact us to discuss your dream Southeast Asia adventure.",
    },
    {
      question: "Is travel insurance included?",
      answer: "Travel insurance is optional but highly recommended. We can help you find comprehensive coverage that suits your needs and provide guidance on the best options.",
    },
    {
      question: "What currencies should I carry?",
      answer: "Local currencies are best for most transactions. USD is widely accepted in many locations. We provide detailed currency and payment guidance for each destination.",
    },
    {
      question: "What's your cancellation policy?",
      answer: "We offer flexible cancellation policies that vary by package. Detailed terms are provided during booking, and we're always here to discuss any concerns.",
    },
    {
      question: "Do you offer group discounts?",
      answer: "Yes! Groups of 6 or more travelers qualify for special rates. Contact us for customized group packages and pricing.",
    },
  ];

  const blogPosts = [
    {
      title: "5 Hidden Gems in Bali",
      description: "Discover secret beaches, waterfalls, and temples away from the crowds",
      content: "Bali is full of surprises beyond the tourist hotspots. Explore Sekumpul Waterfall in the north, one of Bali's most impressive waterfalls surrounded by lush jungle. Visit Taman Ujung Water Palace for stunning architecture and ocean views. Discover Tukad Cepung Waterfall, where sunlight creates magical beams through the cave opening. Don't miss Sidemen Valley for authentic rice terraces without the crowds. Finally, explore the hidden beaches of Amed for world-class snorkeling and diving spots."
    },
    {
      title: "A Foodie's Guide to Singapore",
      description: "From hawker centers to Michelin stars, explore Singapore's culinary scene",
      content: "Singapore is a food lover's paradise where street food meets fine dining. Start your culinary journey at Maxwell Food Centre for authentic Hainanese chicken rice. Experience the Michelin-starred hawker stalls like Hill Street Tai Hwa Pork Noodle. Don't miss the laksa at 328 Katong Laksa and char kway teow at Outram Park. For a upscale experience, visit Odette or Burnt Ends. End your food tour with kaya toast at Ya Kun Kaya Toast and durian at any local market."
    },
    {
      title: "Preparing for Your Cambodia Adventure",
      description: "Essential tips for visiting Angkor Wat and beyond",
      content: "Cambodia offers incredible experiences beyond Angkor Wat. Get your visa on arrival or e-visa before traveling. Plan to visit Angkor Wat at sunrise - arrive by 5 AM for the best views. Dress modestly (covered shoulders and knees) for temple visits. Hire a tuk-tuk driver for the day (around $15-20) to explore multiple temples. Don't miss Ta Prohm temple with its iconic tree roots. Stay in Siem Reap's Pub Street area for dining and nightlife. Bring US dollars as they're widely accepted. Consider visiting in November to February for the best weather."
    },
    {
      title: "Thailand's Most Instagrammable Spots",
      description: "Picture-perfect locations from Bangkok to the islands",
      content: "Thailand is Instagram gold with endless photo opportunities. Start at Bangkok's Grand Palace for stunning gold architecture and detailed murals. Visit Wat Arun during golden hour for dreamy temple shots. Head to Pai's White Buddha overlooking mountain valleys. Don't miss the floating markets for colorful boat scenes. In Chiang Mai, photograph the golden Doi Suthep temple at sunset. Explore the turquoise waters of Phi Phi Islands and Maya Bay. Capture the long-tail boats at Railay Beach with limestone karsts in the background. Finally, visit the pink Wat Sampran dragon temple near Bangkok."
    },
    {
      title: "Vietnam Travel Guide: North to South",
      description: "A complete itinerary through Vietnam's diverse regions",
      content: "Vietnam's diversity makes it perfect for a north-to-south journey. Start in Hanoi exploring the Old Quarter and trying pho. Take an overnight cruise in Ha Long Bay among limestone islands. Travel to Sapa for stunning rice terraces and hill tribe villages. Fly to Da Nang and visit the ancient town of Hoi An with its lantern-lit streets. Stop at Hue's Imperial City for historical architecture. Head south to Ho Chi Minh City for vibrant city life and war history. End your journey in the Mekong Delta exploring floating markets. Allow 2-3 weeks for the full experience."
    },
    {
      title: "Budget Travel Tips for Southeast Asia",
      description: "How to experience luxury on a backpacker's budget",
      content: "Southeast Asia offers incredible value for budget travelers. Book accommodations on Agoda or Hostelworld - expect $5-15 per night for quality hostels or guesthouses. Eat at local street stalls for $1-3 meals instead of tourist restaurants. Use Grab or local buses instead of taxis to save on transport. Book activities through local vendors rather than hotel concierges. Visit during shoulder season (April-May, September-October) for lower prices. Get a local SIM card for cheap data instead of roaming. Take overnight buses or trains to save on accommodation costs. Remember, $30-40 per day can provide a comfortable travel experience with occasional splurges."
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
              Travel Resources
            </h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Everything you need to know for your Southeast Asia adventure
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-lg px-6 shadow-card"
                >
                  <AccordionTrigger className="text-left font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Blog Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">
              Travel Blog
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Expert tips, destination guides, and travel inspiration
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <Card 
                  key={post.title} 
                  className="hover-lift shadow-card cursor-pointer transition-all"
                  onClick={() => setSelectedBlog(post)}
                >
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-heading text-xl">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{post.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <Dialog open={!!selectedBlog} onOpenChange={() => setSelectedBlog(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl">
              {selectedBlog?.title}
            </DialogTitle>
            <DialogDescription className="text-base">
              {selectedBlog?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 text-foreground leading-relaxed">
            {selectedBlog?.content}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Resources;
