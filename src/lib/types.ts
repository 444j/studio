
export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  logoUrl?: string;
}

export interface Passenger {
  name: string;
  age: number;
  passportNumber: string;
}

export interface Booking {
  id: string;
  flightId: string;
  userId: string;
  passengers: Passenger[];
  totalPrice: number;
  status: 'confirmed' | 'cancelled';
  bookingDate: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
}
