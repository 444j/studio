
import { Navbar } from '@/components/layout/Navbar';
import { MOCK_BOOKINGS, MOCK_FLIGHTS } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plane, Calendar, MapPin, ChevronRight, Download } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';

export default function BookingsHistoryPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="container mx-auto px-4 mt-12 max-w-4xl">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-headline font-black text-primary">My Bookings</h1>
            <p className="text-muted-foreground mt-2">View and manage your flight reservations.</p>
          </div>
          <Button variant="outline" className="rounded-full">History</Button>
        </div>

        <div className="space-y-6">
          {MOCK_BOOKINGS.map(booking => {
            const flight = MOCK_FLIGHTS.find(f => f.id === booking.flightId);
            if (!flight) return null;

            return (
              <Card key={booking.id} className="overflow-hidden hover:shadow-lg transition-shadow border-muted">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-6 md:w-2/3 space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant={booking.status === 'confirmed' ? 'default' : 'destructive'} className="rounded-full px-4">
                          {booking.status.toUpperCase()}
                        </Badge>
                        <span className="text-xs font-bold text-muted-foreground uppercase">Booking Ref: {booking.id}</span>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="flex-1">
                          <p className="text-xl font-black">{format(new Date(flight.departureTime), 'MMM dd')}</p>
                          <p className="text-sm font-bold text-primary">{flight.origin}</p>
                        </div>
                        <div className="flex flex-col items-center px-4">
                          <Plane className="h-4 w-4 text-muted-foreground rotate-45" />
                          <div className="w-12 h-[1px] bg-muted mt-2" />
                        </div>
                        <div className="flex-1 text-right">
                          <p className="text-xl font-black">{format(new Date(flight.arrivalTime), 'MMM dd')}</p>
                          <p className="text-sm font-bold text-primary">{flight.destination}</p>
                        </div>
                      </div>

                      <div className="flex gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Booked on {format(new Date(booking.bookingDate), 'PPP')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Plane className="h-3 w-3" />
                          {flight.airline} • {flight.flightNumber}
                        </span>
                      </div>
                    </div>

                    <div className="bg-muted/30 p-6 md:w-1/3 flex flex-col justify-center gap-4 md:border-l border-muted">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold">Total Paid</p>
                        <p className="text-3xl font-black text-primary">${booking.totalPrice}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Link href={`/confirmation/${booking.id}`}>
                          <Button className="w-full font-bold" variant="default" size="sm">
                            View Details
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" className="w-full font-bold">
                          <Download className="mr-2 h-4 w-4" />
                          Receipt
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          
          {MOCK_BOOKINGS.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-muted">
              <Plane className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <h3 className="font-bold text-lg">No bookings found</h3>
              <p className="text-muted-foreground mb-6">You haven't made any flight reservations yet.</p>
              <Link href="/search">
                <Button className="rounded-full px-8">Find a Flight</Button>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
