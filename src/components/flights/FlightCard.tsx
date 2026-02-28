
"use client"

import { Flight } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { Plane, ArrowRight, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function FlightCard({ flight }: { flight: Flight }) {
  const departure = new Date(flight.departureTime);
  const arrival = new Date(flight.arrivalTime);

  return (
    <Card className="hover:shadow-lg transition-shadow border-muted bg-white overflow-hidden">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row items-center">
          {/* Airline Info */}
          <div className="p-6 flex items-center gap-4 w-full md:w-1/4 border-b md:border-b-0 md:border-r border-muted">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
              <Image 
                src={flight.logoUrl || `https://picsum.photos/seed/${flight.id}/100/100`} 
                alt={flight.airline} 
                fill 
                className="object-cover"
                data-ai-hint="airline logo"
              />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-none">{flight.airline}</h3>
              <p className="text-xs text-muted-foreground mt-1">{flight.flightNumber}</p>
            </div>
          </div>

          {/* Time & Route */}
          <div className="p-6 flex-1 flex items-center justify-between gap-8">
            <div className="text-center">
              <p className="text-xl font-bold">{format(departure, 'HH:mm')}</p>
              <p className="text-xs font-bold text-muted-foreground uppercase">{flight.origin.split('(')[1].replace(')', '')}</p>
            </div>

            <div className="flex-1 flex flex-col items-center gap-1 relative px-4">
              <div className="w-full h-[1px] bg-muted relative">
                <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-primary bg-white" />
              </div>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest mt-2">Direct</span>
            </div>

            <div className="text-center">
              <p className="text-xl font-bold">{format(arrival, 'HH:mm')}</p>
              <p className="text-xs font-bold text-muted-foreground uppercase">{flight.destination.split('(')[1].replace(')', '')}</p>
            </div>
          </div>

          {/* Price & Book */}
          <div className="p-6 w-full md:w-1/4 bg-muted/30 flex md:flex-col items-center justify-between md:justify-center gap-2 text-center">
            <div>
              <p className="text-2xl font-black text-primary">${flight.price}</p>
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                <User className="h-3 w-3" />
                {flight.availableSeats} left
              </p>
            </div>
            <Link href={`/book/${flight.id}`} className="w-full md:w-auto">
              <Button className="w-full rounded-full font-bold px-8">Book Now</Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
