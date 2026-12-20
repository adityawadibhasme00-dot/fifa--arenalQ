'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MapZone, TrendPoint } from '@/lib/types';

/* Sharp graph system: straight segments (type="linear"), square points,
   square tooltips/legends, solid orange/amber series. No soft area fills. */
const PRIMARY = '#ff4d00';
const SECONDARY = '#9A6B00';
const GRID = '#E7DFCE';
const AXIS = '#6B6459';
const TOOLTIP_STYLE = {
  background: '#FFFFFF',
  border: '1px solid #ff4d00',
  borderRadius: 0,
  color: '#141210',
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 12,
} as const;

function SquareDot(props: any) {
  const { cx, cy, index, dataKey } = props;
  const color = dataKey === 'secondary' ? SECONDARY : PRIMARY;
  return (
    <rect
      key={index}
      x={cx - 4}
      y={cy - 4}
      width={8}
      height={8}
      fill={color}
      stroke="#0b0b0b"
      strokeWidth={1}
    />
  );
}

export function LiveAreaChart({ data }: { data: TrendPoint[] }) {
  return (
    <div className="h-48 w-full" role="img" aria-label={`Realtime trend graph: ${data.map((d) => d.value).join(', ')}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="time" stroke={AXIS} fontSize={12} tickLine={false} axisLine={{ stroke: '#C9C0AE' }} />
          <YAxis stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,77,0,0.08)' }} />
          <Legend iconType="square" formatter={(value: string) => <span style={{ color: '#44403C' }}>{value}</span>} />
          <Line type="linear" name="Primary signal" dataKey="value" stroke={PRIMARY} strokeWidth={2.5} dot={<SquareDot />} />
          <Line type="linear" name="Secondary signal" dataKey="secondary" stroke={SECONDARY} strokeWidth={2} strokeDasharray="6 4" dot={<SquareDot />} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ComparisonChart({ data }: { data: TrendPoint[] }) {
  return (
    <div className="h-56 w-full" role="img" aria-label={`Comparison graph: ${data.map((d) => d.value).join(', ')}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="time" stroke={AXIS} fontSize={12} tickLine={false} axisLine={{ stroke: '#C9C0AE' }} />
          <YAxis stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,77,0,0.08)' }} />
          <Legend iconType="square" formatter={(value: string) => <span style={{ color: '#44403C' }}>{value}</span>} />
          <Line type="linear" name="Primary signal" dataKey="value" stroke={PRIMARY} strokeWidth={2.5} dot={<SquareDot />} />
          <Line type="linear" name="Secondary signal" dataKey="secondary" stroke={SECONDARY} strokeWidth={2} strokeDasharray="6 4" dot={<SquareDot />} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Occupancy + queue pressure per stadium zone. Square bars, radius 0. */
export function ZoneLoadChart({ zones }: { zones: MapZone[] }) {
  const data = zones.map((z) => ({ name: z.label, occupancy: z.occupancy, queue: z.queue }));
  const fillFor = (v: number) => (v >= 85 ? '#c1272d' : v >= 60 ? PRIMARY : SECONDARY);
  return (
    <div className="h-64 w-full" role="img" aria-label={`Zone load graph: ${data.map((d) => `${d.name} ${d.occupancy}%`).join(', ')}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, bottom: 8, left: 0 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis
            dataKey="name"
            stroke={AXIS}
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: '#C9C0AE' }}
            interval={0}
            angle={-18}
            textAnchor="end"
            height={52}
          />
          <YAxis stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Legend iconType="square" formatter={(value: string) => <span style={{ color: '#44403C' }}>{value}</span>} />
          <Bar name="Occupancy %" dataKey="occupancy" radius={[0, 0, 0, 0]} barSize={34}>
            {data.map((d) => (
              <Cell key={d.name} fill={fillFor(d.occupancy)} />
            ))}
          </Bar>
          <Bar name="Queue (min)" dataKey="queue" fill="#e8e0d0" radius={[0, 0, 0, 0]} barSize={34} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
