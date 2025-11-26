import { MainNav } from '@/components/app/main-nav';
import { UserNav } from '@/components/app/user-nav';
import { Stethoscope, Menu } from 'lucide-react';
import { cookies } from 'next/headers';
import { users } from '@/lib/data';
import type { User } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from '@/components/ui/button';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const layout = cookies().get('react-resizable-panels:layout');
  const defaultLayout = layout ? JSON.parse(layout.value) : undefined;
  
  const sessionCookie = cookies().get('session');
  const session = sessionCookie ? JSON.parse(sessionCookie.value) : null;
  const user = users.find(u => u.id === session?.userId) as User;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-50">
        <div className="flex items-center gap-2 font-semibold">
          <Stethoscope className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg">PediCare Hub</span>
        </div>
        <div className="hidden md:flex md:flex-1 md:items-center md:gap-5 md:text-sm">
            <MainNav className="flex items-center gap-4" />
        </div>
        <div className="ml-auto flex items-center gap-4">
            <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="left">
                <nav className="grid gap-6 text-lg font-medium mt-8">
                    <MainNav vertical />
                </nav>
                </SheetContent>
            </Sheet>
            </div>
          <UserNav user={user} />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
    </div>
  );
}
