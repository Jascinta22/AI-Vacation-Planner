import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);
const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

app.get("/test", (req, res) => {
  res.json({ message: "Server working" });
});

// ──────────────────────────────────────────────
// MODE 1: Destination Recommendations
// ──────────────────────────────────────────────
app.post("/get-destinations", async (req, res) => {
  try {
    const userInputs = req.body;

    const prompt = `You are a professional travel recommendation AI. Based on the user's preferences, suggest between 2 and 4 travel destinations.

User Preferences:
- Budget Range: ${userInputs.budget}
- Trip Duration: ${userInputs.duration}
- Destination Type: ${userInputs.destinationType}
- Travel Style: ${userInputs.travelStyle}
- Climate Preference: ${userInputs.climate}
- Interests: ${(userInputs.interests || []).join(", ")}

IMPORTANT RULES:
1. Return ONLY valid JSON. No text before or after the JSON. No markdown formatting or code fences.
2. Suggest 2 to 4 destinations that realistically fit the budget and duration.
3. Each destination must have ALL fields shown below.
4. The estimatedCost must be realistic and within the user's budget range.
5. Use real Unsplash image URLs in the format: https://images.unsplash.com/photo-PHOTOID?w=800&auto=format&fit=crop
6. Rating should be between 4.0 and 5.0.

Return this exact JSON structure:
{
  "destinations": [
    {
      "id": "unique-string-id",
      "name": "Destination Name",
      "country": "Country Name",
      "description": "A compelling 1-2 sentence description of the destination.",
      "highlights": ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4"],
      "bestTimeToVisit": "Month - Month",
      "estimatedCost": "$X,XXX - $X,XXX",
      "rating": 4.7,
      "imageUrl": "https://images.unsplash.com/photo-XXXXX?w=800&auto=format&fit=crop",
      "tags": ["Tag1", "Tag2", "Tag3"]
    }
  ]
}`;

    const result = await model.generateContent(prompt);
    const aiText = result.response.text();

    // Extract JSON safely
    const jsonStart = aiText.indexOf("{");
    const jsonEnd = aiText.lastIndexOf("}") + 1;

    if (jsonStart === -1 || jsonEnd <= 0) {
      return res.status(500).json({ error: "Invalid AI response format" });
    }

    const cleanJson = aiText.slice(jsonStart, jsonEnd);
    const parsedData = JSON.parse(cleanJson);

    // Validate structure
    if (
      !parsedData.destinations ||
      !Array.isArray(parsedData.destinations) ||
      parsedData.destinations.length === 0
    ) {
      return res
        .status(500)
        .json({ error: "AI returned invalid destination data" });
    }

    // Ensure each destination has required fields with fallbacks
    const validated = parsedData.destinations.map((d, i) => ({
      id: d.id || `dest-${i + 1}`,
      name: d.name || "Unknown Destination",
      country: d.country || "Unknown",
      description: d.description || "A beautiful travel destination.",
      highlights: Array.isArray(d.highlights)
        ? d.highlights
        : ["Explore the area"],
      bestTimeToVisit: d.bestTimeToVisit || "Year-round",
      estimatedCost: d.estimatedCost || "Varies",
      rating: typeof d.rating === "number" ? d.rating : 4.5,
      imageUrl:
        d.imageUrl ||
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop",
      tags: Array.isArray(d.tags) ? d.tags : ["Travel"],
    }));

    res.json({ destinations: validated });
  } catch (error) {
    console.error("Gemini Error:", error.message || error);
    res.status(500).json({ error: "AI generation failed" });
  }
});

// ──────────────────────────────────────────────
// MODE 2: Itinerary Generation
// ──────────────────────────────────────────────
app.post("/generate-itinerary", async (req, res) => {
  try {
    const { destination, country, budget, days, interests, travelStyle } =
      req.body;

    const prompt = `You are a professional travel itinerary planner. Create a detailed day-by-day travel itinerary.

Trip Details:
- Destination: ${destination}, ${country || ""}
- Total Budget: ${budget}
- Number of Days: ${days}
- Travel Style: ${travelStyle || "moderate"}
- Interests: ${(interests || []).join(", ")}

IMPORTANT RULES:
1. Return ONLY valid JSON. No text before or after. No markdown formatting or code fences.
2. Generate exactly ${days} days of itinerary.
3. Distribute the budget logically across all days.
4. The sum of all daily costs MUST NOT exceed the total budget.
5. Activities must match the user's interests.
6. Include realistic cost estimates for each activity.
7. Pace activities appropriately for the number of days.

Return this exact JSON structure:
{
  "itinerary": {
    "destination": "${destination}",
    "country": "${country || ""}",
    "totalBudget": "${budget}",
    "totalDays": ${days},
    "days": [
      {
        "day": 1,
        "title": "Day title (e.g. Arrival & City Exploration)",
        "activities": [
          {
            "time": "9:00 AM",
            "activity": "Activity description",
            "cost": "$XX",
            "type": "sightseeing"
          }
        ],
        "accommodation": "Hotel/hostel name and type",
        "accommodationCost": "$XX",
        "transport": "Transport method for the day",
        "transportCost": "$XX",
        "meals": "$XX",
        "dailyCost": "$XXX"
      }
    ],
    "tips": ["Helpful tip 1", "Helpful tip 2", "Helpful tip 3"]
  }
}`;

    const result = await model.generateContent(prompt);
    const aiText = result.response.text();

    const jsonStart = aiText.indexOf("{");
    const jsonEnd = aiText.lastIndexOf("}") + 1;

    if (jsonStart === -1 || jsonEnd <= 0) {
      return res.status(500).json({ error: "Invalid AI response format" });
    }

    const cleanJson = aiText.slice(jsonStart, jsonEnd);
    const parsedData = JSON.parse(cleanJson);

    if (!parsedData.itinerary || !Array.isArray(parsedData.itinerary.days)) {
      return res
        .status(500)
        .json({ error: "AI returned invalid itinerary data" });
    }

    res.json(parsedData);
  } catch (error) {
    console.error("Gemini Itinerary Error:", error.message || error);
    res.status(500).json({ error: "Itinerary generation failed" });
  }
});

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user_id = uuidv4();

    const { data, error } = await supabase
      .from("users")
      .insert([{
        user_id,
        name,
        email,
        password, // ⚠️ plain text for now (not secure for real apps)
        created_at: new Date()
      }]);

    if (error) {
      console.log(error);
      return res.status(400).json(error);
    }

    res.json({ message: "User registered", user_id });

  } catch (err) {
    res.status(500).json({ error: "Registration failed" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .eq("password", password)
      .single();

    if (error || !data) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      user_id: data.user_id,
      name: data.name
    });

  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

app.post("/save-preference", async (req, res) => {
  try {
    const {
      budget,
      interest,
      climate,
      duration,
      terrain,
      style,
      user_id
    } = req.body;

    const { data, error } = await supabase
      .from("user_preference1")
      .insert([{
        budget,
        interest,
        climate,
        duration,
        terrain,
        style,
        user_id
      }]);

    if (error) {
      console.log(error);
      return res.status(400).json(error);
    }

    res.json({ message: "Preference saved", data });

  } catch (err) {
    res.status(500).json({ error: "Failed to save preference" });
  }
});


app.get("/test-db", async (req, res) => {
  const { data, error } = await supabase
    .from("user_preference1")  // change this
    .select("*");

  if (error) {
    console.log(error);
    return res.status(400).json(error);
  }

  res.json(data);
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});

