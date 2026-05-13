export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: 'owner' | 'driver';
  createdAt: string;
}

export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
  breed: string;
  age: number;
  weight: number;
  photo?: string;
  notes?: string;
}

export interface Driver {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  totalTrips: number;
  vehicle: string;
  plate: string;
  verified: boolean;
  specialties: string[];
  distance: number;
  eta: number;
  pricePerKm: number;
}

export interface Booking {
  id: string;
  petId: string;
  petName: string;
  petSpecies: string;
  driverId: string;
  driverName: string;
  driverAvatar: string;
  origin: string;
  destination: string;
  scheduledAt: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  price: number;
  distance: number;
  rating?: number;
  notes?: string;
}

export interface ServiceType {
  id: string;
  name: string;
  description: string;
  icon: string;
  multiplier: number;
}
