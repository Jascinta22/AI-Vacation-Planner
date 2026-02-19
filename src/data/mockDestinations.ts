import { Destination } from "@/components/DestinationCard";
import { TravelPreferences } from "@/components/TravelForm";


const allDestinations: Destination[] = [
  {
    id: "1",
    name: "Santorini",
    country: "Greece",
    description: "Iconic white-washed buildings perched on dramatic cliffs overlooking the deep blue Aegean Sea. Perfect for romantic sunsets and Mediterranean cuisine.",
    highlights: [
      "Watch sunset from Oia village",
      "Explore ancient Akrotiri ruins",
      "Wine tasting at local vineyards",
      "Swim in volcanic hot springs"
    ],
    bestTimeToVisit: "April - October",
    estimatedCost: "$2,500 - $4,000",
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&auto=format&fit=crop",
    tags: ["Romantic", "Beach", "Culture"]
  },
  {
    id: "2",
    name: "Kyoto",
    country: "Japan",
    description: "Ancient capital of Japan where traditional temples, serene zen gardens, and geisha culture blend seamlessly with modern life.",
    highlights: [
      "Visit Fushimi Inari shrine",
      "Stroll through Arashiyama bamboo grove",
      "Experience a traditional tea ceremony",
      "See cherry blossoms in spring"
    ],
    bestTimeToVisit: "March - May, October - November",
    estimatedCost: "$3,000 - $5,000",
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop",
    tags: ["Culture", "History", "Nature"]
  },
  {
    id: "3",
    name: "Bali",
    country: "Indonesia",
    description: "Tropical paradise offering lush rice terraces, ancient temples, world-class surfing, and a vibrant wellness scene.",
    highlights: [
      "Explore Ubud's rice terraces",
      "Visit Tanah Lot temple at sunset",
      "Surf at Uluwatu beach",
      "Relax with traditional spa treatments"
    ],
    bestTimeToVisit: "April - October",
    estimatedCost: "$1,500 - $3,000",
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    tags: ["Beach", "Wellness", "Adventure"]
  },
  {
    id: "4",
    name: "Machu Picchu",
    country: "Peru",
    description: "Mystical Incan citadel set high in the Andes Mountains, offering breathtaking views and rich archaeological history.",
    highlights: [
      "Hike the classic Inca Trail",
      "Watch sunrise over the ruins",
      "Explore the Sacred Valley",
      "Visit local Quechua communities"
    ],
    bestTimeToVisit: "May - September",
    estimatedCost: "$2,000 - $4,000",
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&auto=format&fit=crop",
    tags: ["Adventure", "History", "Nature"]
  },
  {
    id: "5",
    name: "Maldives",
    country: "Maldives",
    description: "Ultimate luxury escape with crystal-clear waters, overwater villas, and some of the world's best diving and snorkeling.",
    highlights: [
      "Stay in an overwater bungalow",
      "Snorkel with manta rays",
      "Enjoy private beach dining",
      "Witness bioluminescent beaches"
    ],
    bestTimeToVisit: "November - April",
    estimatedCost: "$5,000 - $15,000",
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&auto=format&fit=crop",
    tags: ["Luxury", "Beach", "Romance"]
  },
  {
    id: "6",
    name: "Swiss Alps",
    country: "Switzerland",
    description: "Majestic mountain landscapes with world-class skiing, charming villages, and stunning scenic train journeys.",
    highlights: [
      "Ride the Glacier Express",
      "Ski in Zermatt with Matterhorn views",
      "Hike through alpine meadows",
      "Visit picturesque Grindelwald"
    ],
    bestTimeToVisit: "December - March (ski), June - September (hiking)",
    estimatedCost: "$4,000 - $8,000",
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&auto=format&fit=crop",
    tags: ["Mountain", "Adventure", "Scenic"]
  },
  {
    id: "7",
    name: "Marrakech",
    country: "Morocco",
    description: "Vibrant city of ancient medinas, colorful souks, stunning riads, and the gateway to the Sahara Desert.",
    highlights: [
      "Explore Jemaa el-Fnaa square",
      "Shop in traditional souks",
      "Stay in a luxury riad",
      "Take a desert excursion to Sahara"
    ],
    bestTimeToVisit: "March - May, September - November",
    estimatedCost: "$1,200 - $2,500",
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=800&auto=format&fit=crop",
    tags: ["Culture", "Shopping", "Desert"]
  },
  {
    id: "8",
    name: "New Zealand",
    country: "New Zealand",
    description: "Adventure capital with dramatic landscapes from fjords to volcanoes, perfect for thrill-seekers and nature lovers alike.",
    highlights: [
      "Bungee jump in Queenstown",
      "Cruise Milford Sound",
      "Visit Hobbiton movie set",
      "Hike Tongariro Alpine Crossing"
    ],
    bestTimeToVisit: "December - February",
    estimatedCost: "$4,000 - $7,000",
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1469521669194-babb45599def?w=800&auto=format&fit=crop",
    tags: ["Adventure", "Nature", "Film Locations"]
  },
  {
    id: "9",
    name: "Barcelona",
    country: "Spain",
    description: "Vibrant coastal city combining stunning Gaudí architecture, delicious tapas, beautiful beaches, and exciting nightlife.",
    highlights: [
      "Marvel at La Sagrada Familia",
      "Stroll down La Rambla",
      "Relax at Barceloneta beach",
      "Explore Park Güell"
    ],
    bestTimeToVisit: "April - June, September - November",
    estimatedCost: "$2,000 - $3,500",
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop",
    tags: ["City", "Beach", "Architecture"]
  },
  {
    id: "10",
    name: "Goa",
    country: "India",
    description: "India’s most popular beach destination with nightlife and Portuguese heritage.",
    highlights: [
      "Baga Beach",
      "Old Goa churches",
      "Water sports",
      "Beach nightlife"
    ],
    bestTimeToVisit: "November - February",
    estimatedCost: "$800 - $1,800",
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop",
    tags: ["Beach", "Party", "Culture"]
  },

  {
    id: "11",
    name: "Manali",
    country: "India",
    description: "Himalayan hill station for snow and adventure.",
    highlights: [
      "Rohtang Pass",
      "Solang Valley",
      "River rafting",
      "Old Manali cafes"
    ],
    bestTimeToVisit: "October - June",
    estimatedCost: "$700 - $1,500",
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop",
    tags: ["Mountain", "Adventure", "Nature"]
  },

  {
    id: "12",
    name: "Kerala",
    country: "India",
    description: "Backwaters, tea gardens and houseboats.",
    highlights: [
      "Alleppey houseboat",
      "Munnar tea gardens",
      "Athirappilly waterfalls",
      "Ayurvedic spa"
    ],
    bestTimeToVisit: "September - March",
    estimatedCost: "$900 - $2,000",
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop",
    tags: ["Nature", "Wellness", "Backwaters"]
  },

  {
    id: "13",
    name: "Jaipur",
    country: "India",
    description: "The Pink City with royal palaces and forts.",
    highlights: [
      "Amber Fort",
      "City Palace",
      "Hawa Mahal",
      "Local bazaars"
    ],
    bestTimeToVisit: "October - March",
    estimatedCost: "$800 - $1,800",
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&auto=format&fit=crop",
    tags: ["Culture", "History", "Architecture"]
  },

  {
    id: "14",
    name: "Leh-Ladakh",
    country: "India",
    description: "High-altitude desert with dramatic landscapes.",
    highlights: [
      "Pangong Lake",
      "Khardung La pass",
      "Nubra Valley",
      "Monastery visits"
    ],
    bestTimeToVisit: "May - September",
    estimatedCost: "$1,200 - $2,500",
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=800&auto=format&fit=crop",
    tags: ["Adventure", "Mountain", "Scenic"]
  }

];


export function getMockRecommendations(preferences: TravelPreferences): Destination[] {
  // Simulate AI filtering based on preferences
  let filtered = [...allDestinations];
  
  // Filter by destination type
  if (preferences.destinationType === "beach") {
    filtered = filtered.filter(d => 
      d.tags.some(t => ["Beach", "Romance", "Island"].includes(t))
    );
  } else if (preferences.destinationType === "mountain") {
    filtered = filtered.filter(d => 
      d.tags.some(t => ["Mountain", "Adventure", "Nature"].includes(t))
    );
  } else if (preferences.destinationType === "city") {
    filtered = filtered.filter(d => 
      d.tags.some(t => ["City", "Culture", "Architecture"].includes(t))
    );
  }
  
  // Filter by budget
  if (preferences.budget === "budget") {
    filtered = filtered.filter(d => 
      d.estimatedCost.includes("$1,") || d.estimatedCost.includes("$2,")
    );
  } else if (preferences.budget === "luxury" || preferences.budget === "ultra-luxury") {
    filtered = filtered.filter(d => 
      d.estimatedCost.includes("$4,") || d.estimatedCost.includes("$5,") || 
      d.estimatedCost.includes("$7,") || d.estimatedCost.includes("$8,") ||
      d.estimatedCost.includes("$15,")
    );
  }
  
  // If too few results, add some back
  if (filtered.length < 3) {
    filtered = allDestinations.slice(0, 6);
  }
  
  // Shuffle and return 3-6 destinations
  const shuffled = filtered.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(6, Math.max(3, shuffled.length)));
}
