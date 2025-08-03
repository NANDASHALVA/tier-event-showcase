import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('placeholder')
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  image_url: string;
  tier: 'free' | 'silver' | 'gold' | 'platinum';
  location?: string;
  price?: number;
}

export const tierHierarchy = {
  'free': 0,
  'silver': 1,
  'gold': 2,
  'platinum': 3
} as const;

// Fetch events from Supabase
export async function fetchEventsFromSupabase(): Promise<Event[]> {
  if (!supabase) {
    console.warn('Supabase client not configured, using mock data');
    return events; // Fallback to mock data
  }

  try {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: true });

    if (error) {
      console.error('Error fetching events:', error);
      return events; // Fallback to mock data
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching events:', error);
    return events; // Fallback to mock data
  }
}

// Mock events as fallback
export const events: Event[] = [
  {
    id: "1",
    title: "Community Yoga Session",
    description: "Join us for a relaxing outdoor yoga session in the beautiful Central Park. Perfect for beginners and experienced practitioners alike.",
    event_date: "2025-08-15T08:00:00Z",
    image_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
    tier: "free",
    location: "Central Park, New York",
    price: 0
  },
  {
    id: "2", 
    title: "Local Art Gallery Opening",
    description: "Celebrate the opening of our new contemporary art exhibition featuring local artists. Complimentary refreshments provided.",
    event_date: "2025-08-20T18:00:00Z",
    image_url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
    tier: "free",
    location: "Downtown Gallery, Manhattan",
    price: 0
  },
  {
    id: "3",
    title: "Tech Workshop: Web Development Basics", 
    description: "Learn the fundamentals of web development in this hands-on workshop. Perfect for career changers and beginners.",
    event_date: "2025-08-25T14:00:00Z",
    image_url: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800&h=600&fit=crop",
    tier: "silver",
    location: "Tech Hub, Brooklyn",
    price: 75
  },
  {
    id: "4",
    title: "Wine Tasting Evening",
    description: "Explore a curated selection of premium wines from local vineyards. Includes appetizer pairings and expert sommelier guidance.",
    event_date: "2025-09-01T19:00:00Z", 
    image_url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=600&fit=crop",
    tier: "silver",
    location: "Rooftop Wine Bar, Manhattan",
    price: 95
  },
  {
    id: "5",
    title: "Exclusive Chef's Table Experience",
    description: "Indulge in a seven-course tasting menu prepared by Michelin-starred chef. Limited to 12 guests for an intimate dining experience.",
    event_date: "2025-09-08T19:30:00Z",
    image_url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop", 
    tier: "gold",
    location: "Le Bernardin, Manhattan",
    price: 350
  },
  {
    id: "6",
    title: "VIP Concert Access",
    description: "Premium seating and backstage access to the hottest concert of the year. Includes meet and greet with opening acts.",
    event_date: "2025-09-15T20:00:00Z",
    image_url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
    tier: "gold", 
    location: "Madison Square Garden",
    price: 275
  },
  {
    id: "7",
    title: "Private Yacht Party",
    description: "Exclusive luxury yacht experience around Manhattan Island. Includes gourmet catering, premium bar, and live entertainment.",
    event_date: "2025-09-22T16:00:00Z",
    image_url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop",
    tier: "platinum",
    location: "Hudson River Marina",
    price: 850
  },
  {
    id: "8",
    title: "Celebrity Meet & Greet",
    description: "Exclusive opportunity to meet A-list celebrities at this high-profile charitable gala. Includes dinner, auction, and networking.",
    event_date: "2025-09-30T18:00:00Z",
    image_url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
    tier: "platinum",
    location: "The Plaza Hotel, Manhattan", 
    price: 1200
  }
];

export function filterEventsByTier(userTier: string): Event[] {
  const userTierLevel = tierHierarchy[userTier as keyof typeof tierHierarchy];
  
  // Get accessible events
  const accessibleEvents = events.filter(event => {
    const eventTierLevel = tierHierarchy[event.tier];
    return eventTierLevel <= userTierLevel;
  });

  // Get some locked events for upgrade prompts
  const lockedEvents = events.filter(event => {
    const eventTierLevel = tierHierarchy[event.tier];
    return eventTierLevel > userTierLevel;
  }).slice(0, 2); // Show max 2 locked events

  return [...accessibleEvents, ...lockedEvents];
}

export function searchEvents(events: Event[], query: string): Event[] {
  const searchQuery = query.toLowerCase().trim();
  
  if (!searchQuery) {
    return events;
  }

  return events.filter(event => {
    return event.title.toLowerCase().includes(searchQuery) ||
           event.description.toLowerCase().includes(searchQuery) ||
           (event.location && event.location.toLowerCase().includes(searchQuery));
  });
}

export function sortEvents(events: Event[], sortType: string): Event[] {
  const sortedEvents = [...events];
  
  switch (sortType) {
    case 'date':
      return sortedEvents.sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime());
    case 'price':
      return sortedEvents.sort((a, b) => (a.price || 0) - (b.price || 0));
    case 'tier':
      return sortedEvents.sort((a, b) => tierHierarchy[a.tier] - tierHierarchy[b.tier]);
    default:
      return sortedEvents;
  }
}

export function formatEventDate(dateString: string): { date: string; time: string } {
  const date = new Date(dateString);
  
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return { date: formattedDate, time: formattedTime };
}

export function isEventLocked(eventTier: string, userTier: string): boolean {
  const eventTierLevel = tierHierarchy[eventTier as keyof typeof tierHierarchy];
  const userTierLevel = tierHierarchy[userTier as keyof typeof tierHierarchy];
  return eventTierLevel > userTierLevel;
}

// Legacy mock events for backward compatibility
export const mockEvents: Event[] = events; 