import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

const Resources = () => {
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
    },
    {
      title: "A Foodie's Guide to Singapore",
      description: "From hawker centers to Michelin stars, explore Singapore's culinary scene",
    },
    {
      title: "Preparing for Your Cambodia Adventure",
      description: "Essential tips for visiting Angkor Wat and beyond",
    },
    {
      title: "Thailand's Most Instagrammable Spots",
      description: "Picture-perfect locations from Bangkok to the islands",
    },
    {
      title: "Vietnam Travel Guide: North to South",
      description: "A complete itinerary through Vietnam's diverse regions",
    },
    {
      title: "Budget Travel Tips for Southeast Asia",
      description: "How to experience luxury on a backpacker's budget",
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
                <Card key={post.title} className="hover-lift shadow-card">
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
    </div>
  );
};

export default Resources;
