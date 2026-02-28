
import { Flight, Booking } from './types';

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'f1',
    airline: 'SkyHigh Air',
    flightNumber: 'SH101',
    origin: 'New York (JFK)',
    destination: 'London (LHR)',
    departureTime: '2025-06-15T10:00:00Z',
    arrivalTime: '2025-06-15T22:00:00Z',
    price: 450,
    availableSeats: 12,
    logoUrl: 'https://picsum.photos/seed/sky1/100/100'
  },
  {
    id: 'f2',
    airline: 'Oceanic Airways',
    flightNumber: 'OA420',
    origin: 'New York (JFK)',
    destination: 'Paris (CDG)',
    departureTime: '2025-06-15T14:30:00Z',
    arrivalTime: '2025-06-16T03:00:00Z',
    price: 520,
    availableSeats: 5,
    logoUrl: 'https://picsum.photos/seed/oceanic/100/100'
  },
  {
    id: 'f3',
    airline: 'Global Connect',
    flightNumber: 'GC88',
    origin: 'New York (JFK)',
    destination: 'Tokyo (HND)',
    departureTime: '2025-06-16T08:00:00Z',
    arrivalTime: '2025-06-17T11:30:00Z',
    price: 980,
    availableSeats: 20,
    logoUrl: 'https://picsum.photos/seed/global/100/100'
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'BK-99210',
    flightId: 'f1',
    userId: 'user1',
    passengers: [{ name: 'John Doe', age: 32, passportNumber: 'A1234567' }],
    totalPrice: 450,
    status: 'confirmed',
    bookingDate: '2024-12-01T10:00:00Z'
  }
];
