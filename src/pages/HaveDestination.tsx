import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plane, Globe, Sparkles, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { SettingsDialog } from "@/components/SettingsDialog";

const interestOptions = [
  { id: "culture", label: "Culture & History" },
  { id: "nature", label: "Nature & Wildlife" },
  { id: "adventure", label: "Adventure Sports" },
  { id: "food", label: "Food & Cuisine" },
  { id: "relaxation", label: "Relaxation & Wellness" },
  { id: "nightlife", label: "Nightlife & Entertainment" },
  { id: "photography", label: "Photography" },
  { id: "shopping", label: "Shopping" },
];

export default function HaveDestination() {
  const navigate = useNavigate();

  const [showSettings, setShowSettings] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [preferences, setPreferences] = useState({
    destinationName: "",
    budget: "",
    duration: "",
    interests: [] as string[],
    travelType: "",
    startingDestination: "",
    peopleCount: "",
  });

  const handleInterestChange = (interestId: string, checked: boolean) => {
    setPreferences((prev) => ({
      ...prev,
      interests: checked ? [...prev.interests, interestId] : prev.interests.filter((i) => i !== interestId),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Do not navigate away — keep user on this page and mark submitted
    setSubmitted(true);
    console.log("Preferences (have destination) submitted:", preferences);
  };

  const isFormValid =
    preferences.destinationName &&
    preferences.budget &&
    preferences.duration &&
    preferences.interests.length > 0 &&
    preferences.travelType &&
    preferences.startingDestination &&
    Number(preferences.peopleCount) > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header onSettingsClick={() => setShowSettings(true)} />

      <main className="container mx-auto px-4 py-8 md:py-12">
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

          <Card className="w-full max-w-2xl mx-auto shadow-xl border-0 bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-2">
        <div className="mx-auto w-14 h-14 rounded-full gradient-primary flex items-center justify-center mb-4">
          <Plane className="w-7 h-7 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl font-bold">Plan Your Trip — I have a destination</CardTitle>
        <CardDescription className="text-base">
          Tell us about your trip so we can help you plan the perfect itinerary for your chosen destination
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="destinationName">Destination</Label>
              <Input
                id="destinationName"
                placeholder="Where do you want to go? (e.g., Paris, Bali)"
                value={preferences.destinationName}
                onChange={(e) => setPreferences((prev) => ({ ...prev, destinationName: e.target.value }))}
              />
            </div>

            {/* travelScope removed per request */}

            <div className="space-y-2">
              <Label htmlFor="budget">Budget Range</Label>
              <Select
                value={preferences.budget}
                onValueChange={(value) => setPreferences((prev) => ({ ...prev, budget: value }))}
              >
                <SelectTrigger id="budget">
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Budget ($500-$1000)</SelectItem>
                  <SelectItem value="moderate">Moderate ($1000-$3000)</SelectItem>
                  <SelectItem value="luxury">Luxury ($3000-$7000)</SelectItem>
                  <SelectItem value="ultra-luxury">Ultra Luxury ($7000+)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Trip Duration</Label>
              <Select
                value={preferences.duration}
                onValueChange={(value) => setPreferences((prev) => ({ ...prev, duration: value }))}
              >
                <SelectTrigger id="duration">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekend">Weekend (2-3 days)</SelectItem>
                  <SelectItem value="week">One Week (5-7 days)</SelectItem>
                  <SelectItem value="two-weeks">Two Weeks (10-14 days)</SelectItem>
                  <SelectItem value="month">Extended (3-4 weeks)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* destinationType removed per request */}

            <div className="space-y-2">
              <Label htmlFor="travelType">Travel Type</Label>
              <Select
                value={preferences.travelType}
                onValueChange={(value) => setPreferences((prev) => ({ ...prev, travelType: value }))}
              >
                <SelectTrigger id="travelType">
                  <SelectValue placeholder="Select travel type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="solo">Solo Adventure</SelectItem>
                  <SelectItem value="couple">Romantic Getaway</SelectItem>
                  <SelectItem value="family">Family Vacation</SelectItem>
                  <SelectItem value="friends">Friends Trip</SelectItem>
                  <SelectItem value="group">Group Tour</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="startingDestination">Starting Destination</Label>
              <Input
                id="startingDestination"
                placeholder="Where are you traveling from? (e.g., New York, London)"
                value={preferences.startingDestination}
                onChange={(e) => setPreferences((prev) => ({ ...prev, startingDestination: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="peopleCount">Number of People</Label>
              <Input
                id="peopleCount"
                type="number"
                min={1}
                placeholder="Number of people traveling"
                value={preferences.peopleCount}
                onChange={(e) => setPreferences((prev) => ({ ...prev, peopleCount: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Interests (Select at least one)</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {interestOptions.map((interest) => (
                <div
                  key={interest.id}
                  className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    id={interest.id}
                    checked={preferences.interests.includes(interest.id)}
                    onCheckedChange={(checked) => handleInterestChange(interest.id, checked as boolean)}
                  />
                  <Label htmlFor={interest.id} className="text-sm font-normal cursor-pointer">
                    {interest.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full h-12 text-base font-semibold gradient-primary hover:opacity-90 transition-opacity" disabled={!isFormValid}>
            Plan My Trip
          </Button>
        </form>
      </CardContent>
    </Card>
        </div>
      </main>

      <SettingsDialog open={showSettings} onOpenChange={setShowSettings} />
    </div>
  );
}
