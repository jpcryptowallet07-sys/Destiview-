import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface DestinationCardProps {
  name: string;
  tagline: string;
  image: string;
  link: string;
}

const DestinationCard = ({ name, tagline, image, link }: DestinationCardProps) => {
  return (
    <Card className="overflow-hidden hover-lift shadow-card group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 gradient-overlay opacity-60" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="font-heading text-2xl font-bold mb-2">{name}</h3>
          <p className="text-sm opacity-90">{tagline}</p>
        </div>
      </div>
      <CardContent className="p-6">
        <Link to={link}>
          <Button variant="default" className="w-full">
            Learn More
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default DestinationCard;
