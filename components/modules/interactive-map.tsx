'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { MapZone } from '@/lib/types';
import { cn } from '@/lib/utils';

export function InteractiveMap({ zones }: { zones: MapZone[] }) {
  const [selected, setSelected] = useState<MapZone>(zones[0]);
  return (
    <Card className="grid gap-5 p-5 lg:grid-cols-[1.2fr_.8fr]">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Interactive Stadium Map</h3>
            <p className="text-sm text-slate-400">Tap any zone to inspect occupancy, queues and emergency readiness.</p>
          </div>
        </div>
        <div className="grid aspect-[1.3/1] grid-cols-3 gap-3 rounded-[2rem] border border-white/10 bg-slate-950/50 p-4">
          {zones.map((zone) => (
            <button key={zone.id} onClick={() => setSelected(zone)} className={cn('rounded-3xl border p-3 text-left transition', selected.id === zone.id ? 'border-cyan-400 bg-cyan-400/15' : 'border-white/10 bg-white/5 hover:bg-white/10')}>
              <p className="text-sm font-medium text-white">{zone.label}</p>
              <div className="mt-8 h-2 rounded-full bg-white/10"><div className={cn('h-2 rounded-full', zone.occupancy > 80 ? 'bg-orange-400' : zone.occupancy > 60 ? 'bg-amber-400' : 'bg-emerald-400')} style={{ width: `${zone.occupancy}%` }} /></div>
              <p className="mt-3 text-xs text-slate-400">Queue {zone.queue} min</p>
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4 rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <h4 className="text-xl font-semibold text-white">{selected.label}</h4>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <Stat label="Occupancy" value={`${selected.occupancy}%`} />
          <Stat label="Queue time" value={`${selected.queue} min`} />
          <Stat label="Status" value={selected.status} />
        </div>
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
          AI recommendation: {selected.occupancy > 75 ? 'redirect fans through alternate concourse and open overflow lane.' : 'keep normal routing and continue observation.'}
        </div>
      </div>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p><div className="mt-2 text-xl font-semibold text-white">{value}</div></div>;
}
