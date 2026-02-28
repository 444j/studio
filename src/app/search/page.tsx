
import { Navbar } from '@/components/layout/Navbar';
import { FlightSearchForm } from '@/components/flights/FlightSearchForm';
import { FlightCard } from '@/components/flights/FlightCard';
import { SmartSuggestions } from '@/components/flights/SmartSuggestions';
import { MOCK_FLIGHTS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Filter, SlidersHorizontal } from 'lucide-react';

export default function SearchResultsPage({ searchParams }: { searchParams: any }) {
  const { origin, destination, departureDate } = searchParams;
  
  // Basic filtering for demo purposes
  const filteredFlights = MOCK_FLIGHTS.filter(f => 
    (!origin || f.origin.toLowerCase().includes(origin.toLowerCase())) &&
    (!destination || f.destination.toLowerCase().includes(destination.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="bg-primary/5 border-b py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-headline font-black text-primary mb-6">Flight Search</h1>
          <FlightSearchForm initialValues={searchParams} />
        </div>
      </div>

      <main className="container mx-auto px-4 mt-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </h3>
              <Button variant="ghost" size="sm" className="text-xs h-7">Reset</Button>
            </div>
            
            <Separator />
            
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Price Range</p>
              <div className="flex items-center gap-2 text-sm">
                <span>$200</span>
                <div className="h-1 flex-1 bg-muted rounded-full" />
                <span>$2000</span>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Airlines</p>
              <div className="space-y-2">
                {['SkyHigh Air', 'Oceanic', 'Global'].map(a => (
                  <label key={a} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors">
                    <input type="checkbox" className="rounded border-muted text-primary focus:ring-primary" />
                    {a}
                  </label>
                ))}
              </div>
            </div>

            <Button className="w-full rounded-full" variant="outline">Apply Filters</Button>
          </div>
        </aside>

        {/* Results Content */}
        <div className="flex-1 space-y-6">
          <SmartSuggestions 
            origin={origin || ''} 
            destination={destination || ''} 
            departureDate={departureDate || new Date().toISOString()} 
          />

          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Showing <span className="text-foreground font-bold">{filteredFlights.length}</span> flights found
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <Button variant="ghost" size="sm" className="text-xs font-bold flex items-center gap-2">
                Price (Lowest)
                <SlidersHorizontal className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredFlights.length > 0 ? (
              filteredFlights.map(flight => (
                <FlightCard key={flight.id} flight={flight} />
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed">
                <p className="text-muted-foreground">No flights found for your criteria. Try different dates or locations.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
