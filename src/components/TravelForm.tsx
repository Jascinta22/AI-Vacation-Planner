import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plane, Sparkles } from "lucide-react";

export interface TravelPreferences {
  budget: string;
  destinationType: string;
  duration: string;
  interests: string[];
  travelStyle: string;
  climate: string;
  startingDestination: string;
}

interface TravelFormProps {
  onSubmit: (preferences: TravelPreferences) => void;
  isLoading: boolean;
}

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

export function TravelForm({ onSubmit, isLoading }: TravelFormProps) {
  const [preferences, setPreferences] = useState<TravelPreferences>({
    budget: "",
    destinationType: "",
    duration: "",
    interests: [],
    travelStyle: "",
    climate: "",
    startingDestination: "",
  });

  const handleInterestChange = (interestId: string, checked: boolean) => {
    setPreferences((prev) => ({
      ...prev,
      interests: checked
        ? [...prev.interests, interestId]
        : prev.interests.filter((i) => i !== interestId),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(preferences);
  };

  const isFormValid =
    preferences.budget &&
    preferences.destinationType &&
    preferences.duration &&
    preferences.interests.length > 0 &&
    preferences.travelStyle &&
    preferences.climate &&
    preferences.startingDestination;

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl border-0 bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-2">
        <div className="mx-auto w-14 h-14 rounded-full gradient-primary flex items-center justify-center mb-4">
          <Plane className="w-7 h-7 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl font-bold">Plan Your Perfect Trip</CardTitle>
        <CardDescription className="text-base">
          Tell us about your travel preferences and let AI find your ideal destination
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Budget Range</Label>
              <Select
                value={preferences.budget}
                onValueChange={(value) =>
                  setPreferences((prev) => ({ ...prev, budget: value }))
                }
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
                onValueChange={(value) =>
                  setPreferences((prev) => ({ ...prev, duration: value }))
                }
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

            <div className="space-y-2">
              <Label htmlFor="destinationType">Destination Type</Label>
              <Select
                value={preferences.destinationType}
                onValueChange={(value) =>
                  setPreferences((prev) => ({ ...prev, destinationType: value }))
                }
              >
                <SelectTrigger id="destinationType">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beach">Beach & Coastal</SelectItem>
                  <SelectItem value="mountain">Mountains & Highlands</SelectItem>
                  <SelectItem value="city">City & Urban</SelectItem>
                  <SelectItem value="countryside">Countryside & Rural</SelectItem>
                  <SelectItem value="island">Island Paradise</SelectItem>
                  <SelectItem value="desert">Desert & Arid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="travelStyle">Travel Style</Label>
              <Select
                value={preferences.travelStyle}
                onValueChange={(value) =>
                  setPreferences((prev) => ({ ...prev, travelStyle: value }))
                }
              >
                <SelectTrigger id="travelStyle">
                  <SelectValue placeholder="Select style" />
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
              <Label htmlFor="climate">Preferred Climate</Label>
              <Select
                value={preferences.climate}
                onValueChange={(value) =>
                  setPreferences((prev) => ({ ...prev, climate: value }))
                }
              >
                <SelectTrigger id="climate">
                  <SelectValue placeholder="Select climate" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tropical">Tropical & Warm</SelectItem>
                  <SelectItem value="temperate">Temperate & Mild</SelectItem>
                  <SelectItem value="cold">Cold & Snowy</SelectItem>
                  <SelectItem value="mediterranean">Mediterranean</SelectItem>
                  <SelectItem value="any">No Preference</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="startingDestination">Starting Destination</Label>
              <Input
                id="startingDestination"
                placeholder="Where are you traveling from? (e.g., New York, London)"
                value={preferences.startingDestination}
                onChange={(e) =>
                  setPreferences((prev) => ({
                    ...prev,
                    startingDestination: e.target.value,
                  }))
                }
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
                    onCheckedChange={(checked) =>
                      handleInterestChange(interest.id, checked as boolean)
                    }
                  />
                  <Label
                    htmlFor={interest.id}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {interest.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold gradient-primary hover:opacity-90 transition-opacity"
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span>
                Finding Your Perfect Destinations...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Get AI Recommendations
              </span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
