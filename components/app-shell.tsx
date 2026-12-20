'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Menu, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { sections, userProfile } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAppSettings } from './providers/app-provider';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { notifications, signedIn } = useAppSettings();
  const current = useMemo(() => sections.find((section) => pathname.includes(section.id)) ?? sections[0], [pathname]);

  return (
    <div className="min-h-screen bg-transparent">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-4 p-3 md:p-4">
        <aside className={cn('fixed inset-y-3 left-3 z-40 w-[280px] border border-black/10 bg-[#F2EDE3]/75 p-4 transition md:static md:translate-x-0', open ? 'translate-x-0' : '-translate-x-[120%]')}>
          <div className="mb-6 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center bg-primary text-lg font-bold text-stone-950">AQ</div>
              <div>
                <div className="font-semibold text-stone-900">ArenalQ</div>
                <div className="text-xs text-stone-500">World Cup 2026 OS</div>
              </div>
            </Link>
            <button className=" border border-black/10 p-2 text-stone-900 md:hidden" onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="mb-5 border border-black/10 bg-black/5 p-4">
            <p className="text-sm text-stone-900">{userProfile.name}</p>
            <p className="text-xs text-stone-500">{userProfile.role}</p>
            <div className="mt-3 flex items-center gap-2"><Badge>{signedIn ? 'Auth live' : 'Auth standby'}</Badge><Badge>{userProfile.location}</Badge></div>
          </div>
          <nav className="space-y-1 overflow-y-auto pb-8">
            {sections.map((section) => {
              const Icon = section.icon;
              const active = pathname === `/${section.id}` || (pathname === '/dashboard' && section.id === 'dashboard');
              return (
                <Link key={section.id} href={`/${section.id}`} className={cn('flex items-center gap-3 px-4 py-3 text-sm transition', active ? 'bg-primary text-stone-950' : 'text-stone-600 hover:bg-black/5 hover:text-stone-900')}>
                  <Icon className="h-4 w-4" />
                  {section.title.replace(' Intelligence', '').replace(' Command', '')}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="flex-1 md:ml-0">
          <header className="sticky top-3 z-30 mb-4 border border-black/10 bg-[#F2EDE3]/60 p-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" size="sm" className="md:hidden" onClick={() => setOpen(true)}><Menu className="h-4 w-4" /></Button>
              <div>
                <h1 className="text-xl font-semibold text-stone-900 md:text-2xl">{current.title}</h1>
                <p className="text-sm text-stone-500">{current.tagline}</p>
              </div>
              <div className="ml-auto flex flex-1 items-center justify-end gap-3 md:flex-none">
                <div className="relative hidden min-w-[280px] md:block">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
                  <Input className="pl-10" placeholder="Search seats, alerts, routes, teams..." />
                </div>
                <Badge className="text-primary"><Sparkles className="mr-2 h-3.5 w-3.5" />AI synced</Badge>
                <Button variant="secondary" size="sm" className="relative"><Bell className="h-4 w-4" />{notifications && <span className="absolute right-1 top-1 h-2 w-2 bg-primary" />}</Button>
              </div>
            </div>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
