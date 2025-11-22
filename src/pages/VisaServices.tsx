import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, FileText, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const VisaServices = () => {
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <section className="py-20 gradient-hero text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Visa Services
            </h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Hassle-free visa assistance for your international travels
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {visaTypes.map((visa) => (
                  <Card key={visa.title} className="p-6 shadow-card hover:shadow-xl transition-shadow">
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
                ))}
              </div>

              <Card className="p-8 shadow-card mb-12">
                <h2 className="font-heading text-3xl font-bold mb-6">Countries We Cover</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {countries.map((country) => (
                    <div key={country} className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{country}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-8 shadow-card">
                <h2 className="font-heading text-3xl font-bold mb-6">Why Choose Our Visa Services?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-primary">Expert Guidance</h3>
                    <p className="text-muted-foreground">
                      Our team of visa specialists ensures your application is complete and accurate
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-primary">Fast Processing</h3>
                    <p className="text-muted-foreground">
                      We prioritize your application for the quickest turnaround time
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-primary">Document Support</h3>
                    <p className="text-muted-foreground">
                      Comprehensive assistance with all required documentation and forms
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-primary">High Success Rate</h3>
                    <p className="text-muted-foreground">
                      99% approval rate with our meticulous application process
                    </p>
                  </div>
                </div>
                <div className="text-center">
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