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
            <h3 className="text-lg font-semibold text-stone-900">Interactive Stadium Map</h3>
            <p className="text-sm text-stone-500">Tap any zone to inspect occupancy, queues and emergency readiness.</p>
          </div>
        </div>
        <div className="grid aspect-[1.3/1] grid-cols-3 gap-3 border border-black/10 bg-[#F2EDE3]/50 p-4">
          {zones.map((zone) => (
            <button key={zone.id} onClick={() => setSelected(zone)} className={cn(' border p-3 text-left transition', selected.id === zone.id ? 'border-primary bg-primary/15' : 'border-black/10 bg-black/5 hover:bg-white')}>
              <p className="text-sm font-medium text-stone-900">{zone.label}</p>
              <div className="mt-8 h-2 bg-white"><div className={cn('h-2', zone.occupancy > 80 ? 'bg-orange-400' : zone.occupancy > 60 ? 'bg-amber-400' : 'bg-secondary')} style={{ width: `${zone.occupancy}%` }} /></div>
              <p className="mt-3 text-xs text-stone-500">Queue {zone.queue} min</p>
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4 border border-black/10 bg-black/5 p-5">
        <h4 className="text-xl font-semibold text-stone-900">{selected.label}</h4>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <Stat label="Occupancy" value={`${selected.occupancy}%`} />
          <Stat label="Queue time" value={`${selected.queue} min`} />
          <Stat label="Status" value={selected.status} />
        </div>
        <div className=" border border-primary/20 bg-primary/10 p-4 text-sm text-primary">
          AI recommendation: {selected.occupancy > 75 ? 'redirect fans through alternate concourse and open overflow lane.' : 'keep normal routing and continue observation.'}
        </div>
      </div>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className=" border border-black/10 bg-[#F2EDE3]/50 p-4"><p className="text-xs uppercase tracking-[0.18em] text-stone-500">{label}</p><div className="mt-2 text-xl font-semibold text-stone-900">{value}</div></div>;
}
