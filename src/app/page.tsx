import { Navbar } from '@/components/layout/Navbar';
import { FlightSearchForm } from '@/components/flights/FlightSearchForm';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plane, ShieldCheck, Clock, MapPin } from 'lucide-react';

const FEATURED_DESTINATIONS = [
  { name: 'Paris, France', price: 420, img: 'https://picsum.photos/seed/paris/600/400' },
  { name: 'Tokyo, Japan', price: 890, img: 'https://picsum.photos/seed/tokyo/600/400' },
  { name: 'London, UK', price: 380, img: 'https://picsum.photos/seed/london/600/400' },
  { name: 'New York, USA', price: 250, img: 'https://picsum.photos/seed/ny/600/400' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://picsum.photos/seed/skyhero/1920/1080" 
          alt="Cloudy sky" 
          fill 
          className="object-cover brightness-50"
          priority
          data-ai-hint="airplane clouds"
        />
        <div className="container relative z-10 px-4 flex flex-col items-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-headline font-black mb-4 tracking-tight drop-shadow-lg">
            Your Journey Starts Here
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl font-medium">
            Explore the world with SkyReserve. Secure, fast, and simple flight bookings to any destination.
          </p>
          
          <div className="w-full max-w-5xl">
            <FlightSearchForm />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-y">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 p-4">
            <ShieldCheck className="h-10 w-10 text-primary" />
            <div>
              <h3 className="font-bold">Secure Payments</h3>
              <p className="text-sm text-muted-foreground">Encryption for every transaction.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <Clock className="h-10 w-10 text-primary" />
            <div>
              <h3 className="font-bold">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">Always here for your travel needs.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <Plane className="h-10 w-10 text-primary" />
            <div>
              <h3 className="font-bold">Best Prices</h3>
              <p className="text-sm text-muted-foreground">Handpicked deals for your wallet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-headline font-black text-primary">Popular Destinations</h2>
            <p className="text-muted-foreground mt-2">Explore our most booked routes this month.</p>
          </div>
          <Button variant="outline" className="rounded-full">View All Deals</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_DESTINATIONS.map((dest, i) => (
            <Card key={i} className="group cursor-pointer overflow-hidden border-none shadow-md hover:shadow-xl transition-all">
              <CardContent className="p-0 relative h-[300px]">
                <Image 
                  src={dest.img} 
                  alt={dest.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  data-ai-hint="city destination"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-3 w-3 text-secondary" />
                    <span className="text-xs font-bold uppercase tracking-widest">{dest.name}</span>
                  </div>
                  <p className="text-lg font-black">From ${dest.price}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      <footer className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Plane className="h-8 w-8 text-secondary rotate-45" />
            <span className="text-2xl font-black">SkyReserve</span>
          </div>
          <p className="text-slate-400 max-w-md mx-auto mb-8">
            Making the world accessible, one flight at a time. Join our community of travelers today.
          </p>
          <div className="flex justify-center gap-8 text-sm text-slate-400">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
          <p className="mt-12 text-xs text-slate-500">&copy; 2025 SkyReserve Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
