
"use client"

import { useParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Plane, Download, Home, Ticket } from 'lucide-react';
import Link from 'next/link';

export default function ConfirmationPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="container mx-auto px-4 mt-20 flex flex-col items-center max-w-2xl text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        
        <h1 className="text-4xl font-headline font-black text-slate-900 mb-2">Booking Confirmed!</h1>
        <p className="text-muted-foreground mb-8">Your ticket has been sent to your email address.</p>

        <Card className="w-full shadow-xl border-none bg-white mb-8 overflow-hidden">
          <div className="bg-primary p-4 flex justify-between items-center text-white">
            <span className="text-xs font-bold uppercase tracking-widest">E-Ticket Summary</span>
            <span className="font-black">#{id}</span>
          </div>
          <CardContent className="p-8 space-y-6 text-left">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Status</p>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">
                  Confirmed
                </span>
              </div>
              <div className="text-right space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Date</p>
                <p className="text-sm font-bold">June 15, 2025</p>
              </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase">Departure</p>
                <p className="text-xl font-black">10:00</p>
                <p className="text-xs font-bold">JFK, New York</p>
              </div>
              <div className="flex flex-col items-center">
                <Plane className="h-4 w-4 text-primary rotate-45 mb-1" />
                <div className="w-16 h-[2px] bg-primary/20" />
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground font-bold uppercase">Arrival</p>
                <p className="text-xl font-black">22:00</p>
                <p className="text-xs font-bold">LHR, London</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-muted-foreground font-bold uppercase">Passengers</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">John Doe</span>
                <span className="text-muted-foreground">Seat 12A</span>
              </div>
            </div>
          </CardContent>
          <div className="bg-slate-50 border-t p-4 flex gap-4">
            <Button className="flex-1 font-bold" variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download Ticket
            </Button>
            <Button className="flex-1 font-bold" variant="outline">
              <Ticket className="mr-2 h-4 w-4" />
              Print Receipt
            </Button>
          </div>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <Link href="/bookings" className="flex-1">
            <Button className="w-full h-12 font-bold" variant="secondary">View My Bookings</Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button className="w-full h-12 font-bold">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
