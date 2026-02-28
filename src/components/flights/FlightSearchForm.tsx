
"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar as CalendarIcon, Users, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export function FlightSearchForm({ initialValues }: { initialValues?: any }) {
  const router = useRouter();
  const [origin, setOrigin] = useState(initialValues?.origin || '');
  const [destination, setDestination] = useState(initialValues?.destination || '');
  const [departureDate, setDepartureDate] = useState<Date | undefined>(initialValues?.departureDate ? new Date(initialValues.departureDate) : undefined);
  const [returnDate, setReturnDate] = useState<Date | undefined>(initialValues?.returnDate ? new Date(initialValues.returnDate) : undefined);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (origin) params.append('origin', origin);
    if (destination) params.append('destination', destination);
    if (departureDate) params.append('departureDate', departureDate.toISOString());
    if (returnDate) params.append('returnDate', returnDate.toISOString());
    
    router.push(`/search?${params.toString()}`);
  };

  return (
    <Card className="w-full shadow-lg border-none bg-white/80 backdrop-blur-md">
      <CardContent className="p-6">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <Label htmlFor="origin" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Origin</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                id="origin"
                placeholder="Where from?" 
                className="pl-10 h-12 bg-background border-muted"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Destination</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                id="destination"
                placeholder="Where to?" 
                className="pl-10 h-12 bg-background border-muted"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Departure</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full h-12 justify-start text-left font-normal pl-10 bg-background border-muted",
                    !departureDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  {departureDate ? format(departureDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={departureDate}
                  onSelect={setDepartureDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <Button type="submit" size="lg" className="h-12 w-full font-bold shadow-md hover:shadow-xl transition-all">
            <Search className="mr-2 h-5 w-5" />
            Search Flights
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
