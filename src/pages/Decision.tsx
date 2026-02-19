import { useNavigate } from "react-router-dom";
import { Compass, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Decision = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <Compass className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Tripzy
            </h1>
          </div>
          <p className="text-muted-foreground">
            Let's plan your next adventure
          </p>
        </div>

        {/* Decision Card */}
        <Card className="border-border/50 shadow-xl">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl mb-2">What would you like to do?</CardTitle>
            <CardDescription className="text-base">
              Tell us your preference and we'll help you plan the perfect trip
            </CardDescription>
          </CardHeader>

          <CardContent className="grid md:grid-cols-2 gap-6">
            {/* I have a destination in mind */}
            <button
              onClick={() => navigate("/have-destination")}
              className="h-full"
            >
              <Card className="h-full border-border/50 hover:border-primary/50 transition-all cursor-pointer hover:shadow-lg">
                <CardContent className="pt-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-lg gradient-primary flex items-center justify-center mb-4">
                    <MapPin className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">I have a destination</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    I know where I want to go and need help planning my itinerary
                  </p>
                  <Button className="w-full gradient-primary text-primary-foreground mt-auto">
                    Plan My Trip
                  </Button>
                </CardContent>
              </Card>
            </button>

            {/* Recommend destinations */}
            <button
              onClick={() => navigate("/home")}
              className="h-full"
            >
              <Card className="h-full border-border/50 hover:border-primary/50 transition-all cursor-pointer hover:shadow-lg">
                <CardContent className="pt-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Surprise me!</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    I'm open to suggestions and would love personalized recommendations
                  </p>
                  <Button className="w-full gradient-primary text-primary-foreground mt-auto">
                    Get Recommendations
                  </Button>
                </CardContent>
              </Card>
            </button>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-8">
          You can change your preference anytime in your travel settings
        </p>
      </div>
    </div>
  );
};

export default Decision;
