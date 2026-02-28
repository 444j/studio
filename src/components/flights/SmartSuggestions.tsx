
"use client"

import { useState, useEffect } from 'react';
import { Sparkles, Lightbulb, TrendingDown, Map as MapIcon, CalendarDays } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { smartFlightSearchSuggestions, SmartFlightSearchSuggestionsOutput } from '@/ai/flows/smart-flight-search-suggestions';
import { Skeleton } from '@/components/ui/skeleton';

interface SmartSuggestionsProps {
  origin: string;
  destination: string;
  departureDate: string;
}

export function SmartSuggestions({ origin, destination, departureDate }: SmartSuggestionsProps) {
  const [data, setData] = useState<SmartFlightSearchSuggestionsOutput | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getSuggestions() {
      if (!origin || !destination) return;
      setLoading(true);
      try {
        const result = await smartFlightSearchSuggestions({
          origin,
          destination,
          departureDate,
          currentSearchContext: "The user is looking for the best price and convenience."
        });
        setData(result);
      } catch (error) {
        console.error("Failed to fetch suggestions:", error);
      } finally {
        setLoading(false);
      }
    }
    getSuggestions();
  }, [origin, destination, departureDate]);

  if (loading) {
    return (
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-6 space-y-4">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-20 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!data?.suggestions.length) return null;

  return (
    <Card className="border-primary/20 bg-primary/5 overflow-hidden">
      <CardHeader className="bg-primary/10 border-b border-primary/10 py-3">
        <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
          <Sparkles className="h-4 w-4" />
          Smart Travel Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.suggestions.map((s, idx) => (
          <div key={idx} className="flex gap-3 items-start bg-white/50 p-3 rounded-lg border border-primary/5 shadow-sm">
            <div className="mt-1">
              {s.type === 'alternative_date' && <CalendarDays className="h-4 w-4 text-blue-500" />}
              {s.type === 'nearby_airport' && <MapIcon className="h-4 w-4 text-green-500" />}
              {s.type === 'fare_trend' && <TrendingDown className="h-4 w-4 text-orange-500" />}
              {s.type === 'general_tip' && <Lightbulb className="h-4 w-4 text-yellow-500" />}
            </div>
            <div>
              <p className="text-xs font-medium text-primary uppercase mb-1">{s.type.replace('_', ' ')}</p>
              <p className="text-sm text-muted-foreground leading-snug">{s.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
