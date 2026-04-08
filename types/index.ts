export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  address: string;
  image: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  description: string;
  openingHours: string;
  tables: Table[];
  reviews: Review[];
}

export interface Table {
  id: string;
  restaurantId: string;
  name: string;
  capacity: number;
  location: TableLocation;
  description: string;
}

export type TableLocation = 'window' | 'outdoor' | 'bar' | 'main' | 'private' | 'booth';

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  restaurantId: string;
  tableId: string;
  userId: string;
  userName: string;
  userEmail: string;
  date: string;
  time: string;
  duration: number;
  partySize: number;
  allergies: string[];
  specialRequests: string;
  status: BookingStatus;
  createdAt: string;
}

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed';

export interface User {
  id: string;
  name: string;
  email: string;
  image: string;
  role: 'consumer' | 'restaurant';
  restaurantId?: string;
}

export interface AllergyOption {
  id: string;
  label: string;
  icon: string;
}
