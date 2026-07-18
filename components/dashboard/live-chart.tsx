'use client';

import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TrendPoint } from '@/lib/types';

export function LiveAreaChart({ data }: { data: TrendPoint[] }) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="primaryFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,.1)', borderRadius: 16 }} />
          <Area type="monotone" dataKey="value" stroke="#67e8f9" strokeWidth={2.4} fill="url(#primaryFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ComparisonChart({ data }: { data: TrendPoint[] }) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,.1)', borderRadius: 16 }} />
          <Line type="monotone" dataKey="value" stroke="#67e8f9" strokeWidth={2.4} dot={false} />
          <Line type="monotone" dataKey="secondary" stroke="#8b5cf6" strokeWidth={2.4} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
