'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { partners } from '@/lib/mock-data';
import { AnimatedWords, ParallaxY } from '@/components/effects';

const StadiumScene = dynamic(() => import('@/components/three/stadium-scene').then((mod) => mod.StadiumScene), {
  ssr: false,
  loading: () => <div className="h-[360px] w-full animate-pulse border border-black/10 bg-black/5 md:h-[520px]" />
});

export function Hero() {
  return (
    <div className="relative overflow-hidden border-2 border-primary/50 bg-white p-6 hard-shadow md:p-8 lg:p-10">
      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div className="space-y-6">
          <Badge className="border-primary/30 bg-primary/10 text-primary"><Sparkles className="mr-2 h-3.5 w-3.5" />AI Operating System for FIFA World Cup 2026</Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-stone-900 md:text-6xl">
            <AnimatedWords text="ArenalQ orchestrates fans, venues, mobility, safety and sustainability in one futuristic control layer." />
          </h1>
          <p className="max-w-2xl text-base text-stone-600 md:text-lg">
            Built as a fully interactive full-stack experience with realtime simulation, AI copilots, 3D stadium visuals, live charts and operational workflows for every tournament persona.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/dashboard">Open live platform <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild variant="secondary" size="lg"><Link href="/fan-assistant"><Bot className="mr-2 h-4 w-4" />Launch AI assistant</Link></Button>
          </div>
          <div className="overflow-hidden border border-black/10 bg-black/20 py-4">
            <div className="flex min-w-max animate-marquee gap-4 px-4 text-sm text-stone-600">
              {[...partners, ...partners].map((partner, index) => (
                <span key={`${partner}-${index}`} className=" border border-black/10 bg-black/5 px-4 py-2">{partner}</span>
              ))}
            </div>
          </div>
        </div>
        <ParallaxY amount={16}>
          <StadiumScene />
        </ParallaxY>
      </div>
    </div>
  );
}
