
"use client"

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { MOCK_FLIGHTS } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Plane, Plus, Trash2, ArrowRight, CreditCard } from 'lucide-react';
import { format } from 'date-fns';

export default function BookingPage() {
  const { id } = useParams();
  const router = useRouter();
  const flight = MOCK_FLIGHTS.find(f => f.id === id);

  const [passengers, setPassengers] = useState([
    { name: '', age: '', passportNumber: '' }
  ]);

  if (!flight) return <div>Flight not found</div>;

  const addPassenger = () => {
    setPassengers([...passengers, { name: '', age: '', passportNumber: '' }]);
  };

  const removePassenger = (index: number) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((_, i) => i !== index));
    }
  };

  const updatePassenger = (index: number, field: string, value: string) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking success
    router.push(`/confirmation/BK-${Math.floor(Math.random() * 100000)}`);
  };

  const totalPrice = flight.price * passengers.length;

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="container mx-auto px-4 mt-8 max-w-5xl">
        <h1 className="text-3xl font-headline font-black text-primary mb-8">Complete Your Booking</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Passenger Forms */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {passengers.map((p, index) => (
                <Card key={index} className="shadow-sm border-muted">
                  <CardHeader className="flex flex-row items-center justify-between pb-2 bg-muted/30">
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      <div className="bg-primary text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px]">
                        {index + 1}
                      </div>
                      Passenger Details
                    </CardTitle>
                    {passengers.length > 1 && (
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        className="text-destructive h-8 px-2"
                        onClick={() => removePassenger(index)}
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 md:col-span-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">Full Name</Label>
                      <Input 
                        placeholder="As it appears on passport" 
                        required 
                        value={p.name}
                        onChange={(e) => updatePassenger(index, 'name', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">Age</Label>
                      <Input 
                        type="number" 
                        placeholder="Years" 
                        required 
                        value={p.age}
                        onChange={(e) => updatePassenger(index, 'age', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">Passport Number</Label>
                      <Input 
                        placeholder="ID Number" 
                        required 
                        value={p.passportNumber}
                        onChange={(e) => updatePassenger(index, 'passportNumber', e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Button 
                type="button" 
                variant="outline" 
                className="w-full h-12 border-dashed border-primary text-primary hover:bg-primary/5"
                onClick={addPassenger}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Another Passenger
              </Button>

              <Card className="shadow-sm border-muted overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-primary" />
                    Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Card Number</Label>
                    <Input placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">Expiry Date</Label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">CVV</Label>
                      <Input placeholder="123" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full h-14 font-black text-lg shadow-xl hover:shadow-2xl transition-all">
                Confirm Booking & Pay ${totalPrice}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card className="sticky top-24 border-primary/20 shadow-md">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="text-sm font-bold uppercase tracking-widest">Flight Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-muted p-2 rounded-lg">
                    <Plane className="h-5 w-5 text-primary rotate-45" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{flight.airline}</h3>
                    <p className="text-xs text-muted-foreground">{flight.flightNumber}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center text-center">
                  <div>
                    <p className="font-bold text-lg">{format(new Date(flight.departureTime), 'HH:mm')}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">{flight.origin.split('(')[1].replace(')', '')}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-bold text-lg">{format(new Date(flight.arrivalTime), 'HH:mm')}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">{flight.destination.split('(')[1].replace(')', '')}</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per adult</span>
                    <span className="font-bold">${flight.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Passengers</span>
                    <span className="font-bold">x {passengers.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="font-bold text-green-600">Included</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between items-center pt-2">
                  <span className="font-bold">Total Price</span>
                  <span className="text-3xl font-black text-primary">${totalPrice}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
