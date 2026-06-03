export interface Destination {
  id: string;
  name: string;
  days: number;
  coordinates?: { lat: number; lng: number };
}

export interface Trip {
  id: string;
  name: string;
  startDate: string;
  destinations: Destination[];
  routeType: 'fastest' | 'cheapest' | 'balanced';
  createdAt: string;
  updatedAt: string;
}

export interface RouteSegment {
  from: Destination;
  to: Destination;
  distance: number;
  duration: number;
  fuelCost: number;
  tollCost: number;
  polyline: string;
}

export interface Roadmap {
  tripId: string;
  segments: RouteSegment[];
  totalDistance: number;
  totalDuration: number;
  totalFuelCost: number;
  totalTollCost: number;
  totalCost: number;
  accommodationCost: number;
  grandTotal: number;
}

export interface RouteOption {
  type: 'fastest' | 'cheapest' | 'balanced';
  totalTime: number;
  totalCost: number;
  description: string;
  durationSuggestion: string;
}