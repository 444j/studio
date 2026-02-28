import { Navbar } from '@/components/layout/Navbar';
import { MOCK_FLIGHTS, MOCK_BOOKINGS } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, Trash2, Filter, LayoutDashboard, Plane, Users, BarChart3 } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="container mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-headline font-black text-slate-900">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage flights, bookings, and users.</p>
          </div>
          <Button className="rounded-full font-bold">
            <Plus className="mr-2 h-4 w-4" />
            Add New Flight
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card className="shadow-sm border-none bg-blue-500 text-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase opacity-80">Total Flights</p>
                <p className="text-3xl font-black">124</p>
              </div>
              <Plane className="h-10 w-10 opacity-20" />
            </CardContent>
          </Card>
          <Card className="shadow-sm border-none bg-emerald-500 text-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase opacity-80">Bookings (MTD)</p>
                <p className="text-3xl font-black">1,205</p>
              </div>
              <Users className="h-10 w-10 opacity-20" />
            </CardContent>
          </Card>
          <Card className="shadow-sm border-none bg-amber-500 text-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase opacity-80">Revenue</p>
                <p className="text-3xl font-black">$42.8k</p>
              </div>
              <BarChart3 className="h-10 w-10 opacity-20" />
            </CardContent>
          </Card>
          <Card className="shadow-sm border-none bg-indigo-500 text-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase opacity-80">Active Users</p>
                <p className="text-3xl font-black">8.4k</p>
              </div>
              <Users className="h-10 w-10 opacity-20" />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <Card className="xl:col-span-2 shadow-sm border-muted">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <CardTitle className="text-lg font-bold">Manage Flights</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search flights..." className="pl-10 h-9" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30">
                    <TableHead>Flight</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_FLIGHTS.map((flight) => (
                    <TableRow key={flight.id}>
                      <TableCell>
                        <p className="font-bold">{flight.flightNumber}</p>
                        <p className="text-xs text-muted-foreground">{flight.airline}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm font-medium">{flight.origin.split('(')[1].replace(')', '')} &rarr; {flight.destination.split('(')[1].replace(')', '')}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">Daily</p>
                        <p className="text-xs text-muted-foreground">10:00 - 22:00</p>
                      </TableCell>
                      <TableCell className="font-bold">${flight.price}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-muted">
            <CardHeader className="border-b">
              <CardTitle className="text-lg font-bold">Recent Bookings</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {MOCK_BOOKINGS.map(booking => (
                  <div key={booking.id} className="p-4 hover:bg-muted/20 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-bold text-sm">#{booking.id}</p>
                      <Badge variant="secondary" className="text-[10px] uppercase font-bold">{booking.status}</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground font-medium">{booking.passengers[0].name}</p>
                      <p className="text-sm font-bold">${booking.totalPrice}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t text-center">
                <Button variant="link" className="text-xs font-bold text-primary uppercase tracking-widest">
                  View All Bookings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
