import { DestinationCard, Destination } from "./DestinationCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";

interface RecommendationsSectionProps {
  destinations: Destination[];
  onBack: () => void;
  onExplore: (destination: Destination) => void;
}

export function RecommendationsSection({ destinations, onBack, onExplore }: RecommendationsSectionProps) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">AI-Powered Recommendations</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Your Perfect Destinations
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Based on your preferences, our AI has curated these amazing destinations just for you.
          Click <span className="font-semibold text-foreground">Generate Itinerary</span> to get a detailed day-by-day plan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {destinations.map((destination, index) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            index={index}
            onExplore={onExplore}
          />
        ))}
      </div>

      <div className="flex justify-center">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Plan Another Trip
        </Button>
      </div>
    </div>
  );
}
