import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, DollarSign, Star, Sparkles } from "lucide-react";

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  highlights: string[];
  bestTimeToVisit: string;
  estimatedCost: string;
  rating: number;
  imageUrl: string;
  tags: string[];
}

interface DestinationCardProps {
  destination: Destination;
  index: number;
  onExplore?: (destination: Destination) => void;
}

export function DestinationCard({ destination, index, onExplore }: DestinationCardProps) {
  return (
    <Card
      className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop";
          }}
        />
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <Star className="w-4 h-4 text-primary fill-primary" />
          <span className="text-sm font-semibold">{destination.rating}</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <div className="flex items-center gap-1 text-white">
            <MapPin className="w-4 h-4" />
            <span className="font-medium">{destination.country}</span>
          </div>
        </div>
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="text-xl">{destination.name}</CardTitle>
        <CardDescription className="line-clamp-2">
          {destination.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {destination.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4 text-secondary" />
            <span>Best time: {destination.bestTimeToVisit}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <DollarSign className="w-4 h-4 text-primary" />
            <span>Estimated: {destination.estimatedCost}</span>
          </div>
        </div>

        <div className="pt-2">
          <h4 className="text-sm font-semibold mb-2">Highlights:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {destination.highlights.slice(0, 3).map((highlight, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <Button
          variant="outline"
          className="w-full mt-4 hover:bg-primary hover:text-primary-foreground transition-colors"
          onClick={() => onExplore?.(destination)}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Generate Itinerary
        </Button>
      </CardContent>
    </Card>
  );
}
