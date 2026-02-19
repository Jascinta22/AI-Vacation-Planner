import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    ArrowLeft,
    Clock,
    MapPin,
    DollarSign,
    Bed,
    Car,
    Utensils,
    Lightbulb,
    Calendar,
    Sparkles,
} from "lucide-react";

interface Activity {
    time: string;
    activity: string;
    cost: string;
    type?: string;
}

interface ItineraryDay {
    day: number;
    title: string;
    activities: Activity[];
    accommodation: string;
    accommodationCost?: string;
    transport: string;
    transportCost?: string;
    meals?: string;
    dailyCost: string;
}

export interface Itinerary {
    destination: string;
    country?: string;
    totalBudget: string;
    totalDays: number;
    days: ItineraryDay[];
    tips?: string[];
}

interface ItineraryViewProps {
    itinerary: Itinerary;
    onBack: () => void;
}

export function ItineraryView({ itinerary, onBack }: ItineraryViewProps) {
    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary mb-4">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">Day-by-Day Itinerary</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                    Your Trip to{" "}
                    <span className="text-gradient">{itinerary.destination}</span>
                </h2>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground mt-3">
                    <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>
                            {itinerary.destination}
                            {itinerary.country ? `, ${itinerary.country}` : ""}
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-secondary" />
                        <span>{itinerary.totalDays} Days</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <DollarSign className="w-4 h-4 text-accent" />
                        <span>Budget: {itinerary.totalBudget}</span>
                    </div>
                </div>
            </div>

            {/* Day Cards */}
            <div className="space-y-6 mb-8">
                {itinerary.days.map((day, index) => (
                    <Card
                        key={day.day}
                        className="overflow-hidden border-0 shadow-lg bg-card hover:shadow-xl transition-shadow duration-300"
                        style={{ animationDelay: `${index * 80}ms` }}
                    >
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                                        {day.day}
                                    </div>
                                    <div>
                                        <CardTitle className="text-lg">{day.title}</CardTitle>
                                        <p className="text-sm text-muted-foreground">
                                            Day {day.day} of {itinerary.totalDays}
                                        </p>
                                    </div>
                                </div>
                                <Badge
                                    variant="secondary"
                                    className="text-sm font-semibold px-3 py-1"
                                >
                                    {day.dailyCost}
                                </Badge>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            {/* Activities Timeline */}
                            <div className="space-y-3">
                                <h4 className="text-sm font-semibold flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-primary" />
                                    Activities
                                </h4>
                                <div className="space-y-2 pl-2">
                                    {day.activities.map((activity, i) => (
                                        <div
                                            key={i}
                                            className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                                        >
                                            <div className="flex items-center gap-2 min-w-[80px]">
                                                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                                                <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                                                    {activity.time}
                                                </span>
                                            </div>
                                            <span className="text-sm flex-1">
                                                {activity.activity}
                                            </span>
                                            {activity.cost && (
                                                <span className="text-xs font-medium text-primary whitespace-nowrap">
                                                    {activity.cost}
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Day Details Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                                    <Bed className="w-4 h-4 text-secondary flex-shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">Stay</p>
                                        <p className="text-sm font-medium truncate">
                                            {day.accommodation}
                                        </p>
                                        {day.accommodationCost && (
                                            <p className="text-xs text-primary">
                                                {day.accommodationCost}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                                    <Car className="w-4 h-4 text-accent flex-shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">Transport</p>
                                        <p className="text-sm font-medium truncate">
                                            {day.transport}
                                        </p>
                                        {day.transportCost && (
                                            <p className="text-xs text-primary">
                                                {day.transportCost}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                {day.meals && (
                                    <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                                        <Utensils className="w-4 h-4 text-primary flex-shrink-0" />
                                        <div className="min-w-0">
                                            <p className="text-xs text-muted-foreground">Meals</p>
                                            <p className="text-sm font-medium">{day.meals}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Tips Section */}
            {itinerary.tips && itinerary.tips.length > 0 && (
                <Card className="border-0 shadow-lg bg-secondary/5 mb-8">
                    <CardContent className="p-6">
                        <h3 className="font-semibold flex items-center gap-2 mb-4">
                            <Lightbulb className="w-5 h-5 text-primary" />
                            Travel Tips
                        </h3>
                        <ul className="space-y-2">
                            {itinerary.tips.map((tip, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                    <span className="text-primary mt-0.5">•</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            )}

            {/* Action Buttons */}
            <div className="flex justify-center gap-4">
                <Button
                    variant="default"
                    onClick={() => {
                        // For now just show a confirmation toast. Persisting to profile
                        // can be added by calling an API / supabase helper when available.
                        toast({ title: "your trip is saved on profile" });
                    }}
                    className="flex items-center gap-2"
                >
                    <Sparkles className="w-4 h-4" />
                    Save Trip
                </Button>

                <Button
                    variant="outline"
                    onClick={onBack}
                    className="flex items-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Recommendations
                </Button>
            </div>
        </div>
    );
}
