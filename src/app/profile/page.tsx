
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Phone, Lock, Save, LogOut } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="container mx-auto px-4 mt-12 max-w-4xl">
        <h1 className="text-3xl font-headline font-black text-primary mb-10">My Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <aside className="space-y-6">
            <Card className="text-center p-8 shadow-sm border-muted">
              <div className="flex justify-center mb-4">
                <Avatar className="h-24 w-24 border-4 border-primary/10">
                  <AvatarImage src="https://picsum.photos/seed/user123/200/200" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </div>
              <h2 className="text-xl font-black">John Doe</h2>
              <p className="text-sm text-muted-foreground">Premium Member</p>
              <div className="mt-8 pt-8 border-t space-y-2">
                <Button variant="ghost" className="w-full justify-start font-bold">
                  <User className="mr-3 h-4 w-4" />
                  Personal Info
                </Button>
                <Button variant="ghost" className="w-full justify-start font-bold">
                  <Lock className="mr-3 h-4 w-4" />
                  Security
                </Button>
                <Button variant="ghost" className="w-full justify-start font-bold text-destructive hover:text-destructive hover:bg-destructive/5">
                  <LogOut className="mr-3 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </Card>
          </aside>

          <div className="md:col-span-2 space-y-6">
            <Card className="shadow-sm border-muted">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">First Name</Label>
                    <Input defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Last Name</Label>
                    <Input defaultValue="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-10" defaultValue="john.doe@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-10" defaultValue="+1 (555) 000-0000" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 flex justify-end gap-3 p-4">
                <Button variant="outline" className="font-bold">Cancel</Button>
                <Button className="font-bold">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
