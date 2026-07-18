'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { partners } from '@/lib/mock-data';

const StadiumScene = dynamic(() => import('@/components/three/stadium-scene').then((mod) => mod.StadiumScene), {
  ssr: false,
  loading: () => <div className="h-[360px] w-full animate-pulse rounded-[2rem] border border-white/10 bg-white/5 md:h-[520px]" />
});

export function Hero() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl md:p-8 lg:p-10">
      <div className="absolute inset-0 bg-aurora opacity-80" />
      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div className="space-y-6">
          <Badge className="border-cyan-400/30 bg-cyan-400/10 text-cyan-200"><Sparkles className="mr-2 h-3.5 w-3.5" />AI Operating System for FIFA World Cup 2026</Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            ArenalQ orchestrates fans, venues, mobility, safety and sustainability in one futuristic control layer.
          </h1>
          <p className="max-w-2xl text-base text-slate-300 md:text-lg">
            Built as a fully interactive full-stack experience with realtime simulation, AI copilots, 3D stadium visuals, live charts and operational workflows for every tournament persona.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/dashboard">Open live platform <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild variant="secondary" size="lg"><Link href="/fan-assistant"><Bot className="mr-2 h-4 w-4" />Launch AI assistant</Link></Button>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20 py-4">
            <div className="flex min-w-max animate-marquee gap-4 px-4 text-sm text-slate-300">
              {[...partners, ...partners].map((partner, index) => (
                <span key={`${partner}-${index}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2">{partner}</span>
              ))}
            </div>
          </div>
        </div>
        <StadiumScene />
      </div>
    </div>
  );
}
