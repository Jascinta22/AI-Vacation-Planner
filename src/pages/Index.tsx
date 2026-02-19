import { useState } from "react";
import { Header } from "@/components/Header";
import { TravelForm, TravelPreferences } from "@/components/TravelForm";
import { RecommendationsSection } from "@/components/RecommendationsSection";
import { ItineraryView, Itinerary } from "@/components/ItineraryView";
import { SettingsDialog } from "@/components/SettingsDialog";
import { Destination } from "@/components/DestinationCard";
import { getMockRecommendations } from "@/data/mockDestinations";
import { Globe, Sparkles, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type ViewState = "form" | "recommendations" | "itinerary";

const Index = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isItineraryLoading, setIsItineraryLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Destination[] | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [currentPreferences, setCurrentPreferences] = useState<TravelPreferences | null>(null);
  const [viewState, setViewState] = useState<ViewState>("form");
  const { toast } = useToast();

  // -----------------------------
  // Submit user preferences
  // -----------------------------
  const handleSubmit = async (preferences: TravelPreferences) => {
    setIsLoading(true);
    setCurrentPreferences(preferences);

    try {
      // Use mock recommendations instead of AI
      const destinations = getMockRecommendations(preferences);
      setRecommendations(destinations);
      setViewState("recommendations");

      // Optional: Save preferences to backend
      try {
        const userId = localStorage.getItem("user_id") ?? undefined;
        const payload: any = {
          budget: preferences.budget,
          interest: preferences.interests || [],
          climate: preferences.climate || "Temperate",
          duration: preferences.duration || "week",
          terrain: "plains",
          style: preferences.travelStyle || "moderate",
          starting_dest: preferences.startingDestination || "Unknown",
        };

        if (userId) payload.user_id = userId;

        await fetch("http://localhost:3001/save-preference", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        console.log("Preferences saved successfully");
      } catch (saveErr) {
        console.error("Error saving preferences:", saveErr);
      }
    } catch (err) {
      console.error("Error handling preferences:", err);
      toast({
        title: "Something went wrong",
        description: "Showing sample destinations instead.",
        variant: "destructive",
      });
      const destinations = getMockRecommendations(preferences);
      setRecommendations(destinations);
      setViewState("recommendations");
    } finally {
      setIsLoading(false);
    }
  };

  // -----------------------------
  // Explore a destination
  // -----------------------------
  const handleExplore = (destination: Destination) => {
  setIsItineraryLoading(true);
  setViewState("itinerary");

  // Map duration to days
  const daysMap: Record<string, number> = {
    weekend: 3,
    week: 7,
    "two-weeks": 14,
    month: 28,
  };

  // Safe TypeScript handling
  let days: number = 3; // default
  if (currentPreferences && currentPreferences.duration in daysMap) {
    days = daysMap[currentPreferences.duration as keyof typeof daysMap];
  }

  // Generate mock itinerary
  const totalBudget = destination.estimatedCost || "Varies";

  const itineraryDays = Array.from({ length: days }, (_, i) => {
    const dayNum = i + 1;
    const activitySamples = [
      destination.highlights[i % destination.highlights.length] || `Explore around ${destination.name}`,
      "Local food tasting and market visit",
      "Relaxing evening with sunset views",
    ];

    const activities = [
      { time: "Morning", activity: activitySamples[0], cost: "" },
      { time: "Afternoon", activity: activitySamples[1], cost: "" },
      { time: "Evening", activity: activitySamples[2], cost: "" },
    ];

    return {
      day: dayNum,
      title: `Day ${dayNum} - ${destination.name}`,
      activities,
      accommodation: "Recommended hotel or guesthouse",
      accommodationCost: "",
      transport: "Local transport / taxis",
      transportCost: "",
      meals: "Breakfast included",
      dailyCost: "$150",
    };
  });

  const mockItinerary: Itinerary = {
    destination: destination.name,
    country: destination.country,
    totalBudget,
    totalDays: days,
    days: itineraryDays,
    tips: [
      `Best time to visit: ${destination.bestTimeToVisit}`,
      "Carry local currency and a reusable water bottle.",
    ],
  };

  setItinerary(mockItinerary);
  setIsItineraryLoading(false);
};


  // -----------------------------
  // Navigation handlers
  // -----------------------------
  const handleBackToForm = () => {
    setRecommendations(null);
    setItinerary(null);
    setViewState("form");
  };

  const handleBackToRecommendations = () => {
    setItinerary(null);
    setViewState("recommendations");
  };

  // -----------------------------
  // Render
  // -----------------------------
  return (
    <div className="min-h-screen bg-background">
      <Header onSettingsClick={() => setShowSettings(true)} />

      <main className="container mx-auto px-4 py-8 md:py-12">
        {viewState === "form" && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center space-y-6 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">AI-Powered Travel Planning</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Discover Your Next
                <span className="text-gradient block mt-2">Dream Destination</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Let our travel assistant analyze your preferences and show
                personalized destination recommendations with sample itineraries.
              </p>

              {/* Feature badges */}
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe className="w-4 h-4 text-primary" />
                  <span>100+ Destinations</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Sparkles className="w-4 h-4 text-secondary" />
                  <span>Mock-Powered</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span>Sample Itineraries</span>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <TravelForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        )}

        {viewState === "recommendations" && recommendations && (
          <RecommendationsSection
            destinations={recommendations}
            onBack={handleBackToForm}
            onExplore={handleExplore}
          />
        )}

        {viewState === "itinerary" && (
          <>
            {isItineraryLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-6">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center animate-pulse">
                  <Sparkles className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-semibold">Crafting Your Itinerary</h3>
                  <p className="text-muted-foreground max-w-md">
                    Building a sample day-by-day travel plan for you...
                  </p>
                </div>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            ) : itinerary ? (
              <ItineraryView itinerary={itinerary} onBack={handleBackToRecommendations} />
            ) : null}
          </>
        )}
      </main>

      <SettingsDialog open={showSettings} onOpenChange={setShowSettings} />
    </div>
  );
};

export default Index;
