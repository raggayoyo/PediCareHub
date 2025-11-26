'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, Settings } from 'lucide-react';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/patients', label: 'Pacientes', icon: Users },
    { href: '/dashboard/settings', label: 'Configuración', icon: Settings },
]

export function MainNav({ className, vertical = false, ...props }: React.HTMLAttributes<HTMLElement> & { vertical?: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      className={cn('flex items-center space-x-4 lg:space-x-6', className, { 'flex-col space-x-0 space-y-2 items-start': vertical })}
      {...props}
    >
        {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        'text-sm font-medium transition-colors hover:text-primary flex items-center gap-2',
                        isActive ? 'text-primary' : 'text-muted-foreground',
                        { 'text-base p-2 rounded-md w-full': vertical }
                    )}
                >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                </Link>
            )
        })}
    </nav>
  );
}
