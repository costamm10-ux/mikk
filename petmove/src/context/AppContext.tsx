import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { User, Pet, Booking } from '../types';

interface AppContextType {
  user: User | null;
  pets: Pet[];
  bookings: Booking[];
  isAuthenticated: boolean;
  login: (email: string, _password: string) => boolean;
  register: (data: Partial<User> & { password: string }) => boolean;
  logout: () => void;
  addPet: (pet: Omit<Pet, 'id'>) => void;
  removePet: (id: string) => void;
  addBooking: (booking: Omit<Booking, 'id'>) => string;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  rateBooking: (id: string, rating: number) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Maria Silva',
    email: 'maria@email.com',
    phone: '(11) 99999-9999',
    role: 'owner',
    createdAt: '2024-01-15',
  },
];

const MOCK_PETS: Pet[] = [
  { id: 'p1', name: 'Buddy', species: 'dog', breed: 'Golden Retriever', age: 3, weight: 28 },
  { id: 'p2', name: 'Mia', species: 'cat', breed: 'Siamese', age: 2, weight: 4 },
];

const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    petId: 'p1',
    petName: 'Buddy',
    petSpecies: 'dog',
    driverId: 'd1',
    driverName: 'Carlos Mendes',
    driverAvatar: '',
    origin: 'Rua das Flores, 123 - Moema',
    destination: 'Clínica VetCare - Ibirapuera',
    scheduledAt: '2025-05-10T10:00:00',
    status: 'completed',
    price: 38.5,
    distance: 4.2,
    rating: 5,
  },
  {
    id: 'b2',
    petId: 'p2',
    petName: 'Mia',
    petSpecies: 'cat',
    driverId: 'd2',
    driverName: 'Ana Lima',
    driverAvatar: '',
    origin: 'Av. Paulista, 1000',
    destination: 'PetShop Amigo Fiel - Pinheiros',
    scheduledAt: '2025-05-12T14:30:00',
    status: 'confirmed',
    price: 45.0,
    distance: 5.8,
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USERS[0]);
  const [pets, setPets] = useState<Pet[]>(MOCK_PETS);
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);

  const login = (email: string, _password: string): boolean => {
    const found = MOCK_USERS.find((u) => u.email === email);
    if (found) { setUser(found); return true; }
    if (email && _password) {
      const newUser: User = {
        id: String(Date.now()),
        name: email.split('@')[0],
        email,
        phone: '',
        role: 'owner',
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const register = (data: Partial<User> & { password: string }): boolean => {
    const newUser: User = {
      id: String(Date.now()),
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      role: data.role || 'owner',
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  const addPet = (pet: Omit<Pet, 'id'>) => {
    setPets((prev) => [...prev, { ...pet, id: `p${Date.now()}` }]);
  };

  const removePet = (id: string) => {
    setPets((prev) => prev.filter((p) => p.id !== id));
  };

  const addBooking = (booking: Omit<Booking, 'id'>): string => {
    const id = `b${Date.now()}`;
    setBookings((prev) => [...prev, { ...booking, id }]);
    return id;
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status } : b));
  };

  const rateBooking = (id: string, rating: number) => {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, rating } : b));
  };

  return (
    <AppContext.Provider value={{
      user, pets, bookings, isAuthenticated: !!user,
      login, register, logout, addPet, removePet,
      addBooking, updateBookingStatus, rateBooking,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
