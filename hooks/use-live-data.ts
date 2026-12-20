'use client';

import { useEffect, useMemo, useState } from 'react';
import { buildActionFeed, buildMetric, buildTable, buildZones } from '@/lib/mock-data';
import { ActionItem, MapZone, Metric, TableRow } from '@/lib/types';
import { clamp, seededRandom } from '@/lib/utils';

export function useLiveSection(sectionId: string, cardTitles: string[]) {
  // Deterministic seeds: server render and client hydration produce identical
  // initial data (no React #418 text mismatch). Live randomness starts in the
  // effect below, after mount.
  const [metrics, setMetrics] = useState<Metric[]>(() =>
    cardTitles.map((title, index) => buildMetric(title, index, seededRandom(`${sectionId}:${title}`)))
  );
  const [actions, setActions] = useState<ActionItem[]>(() => buildActionFeed(sectionId));
  const [zones, setZones] = useState<MapZone[]>(() => buildZones(seededRandom(`${sectionId}:zones`)));
  const [rows, setRows] = useState<TableRow[]>(() => buildTable(sectionId));
  const [lastUpdated, setLastUpdated] = useState('LIVE');

  useEffect(() => {
    setLastUpdated(new Date().toLocaleTimeString());
    const timer = setInterval(() => {
      setMetrics((current) =>
        current.map((metric, index) => {
          const delta = (Math.random() - 0.5) * 10;
          const next = clamp(metric.numericValue + delta, 5, 100);
          return {
            ...metric,
            value: metric.unit === 'min' ? `${Math.round(next)}` : `${next.toFixed(metric.unit === '%' ? 1 : 0)}`,
            numericValue: next,
            change: Math.round(delta * 10) / 10,
            history: [...metric.history.slice(1), { time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), value: Math.round(next), secondary: Math.round(clamp(next - 10 + Math.random() * 20, 0, 100)) }],
            status: next > 84 ? 'critical' : next > 65 ? 'warning' : 'optimal'
          };
        })
      );
      setZones((current) => current.map((zone) => ({ ...zone, occupancy: clamp(Math.round(zone.occupancy + (Math.random() - 0.5) * 14), 10, 100), queue: clamp(Math.round(zone.queue + (Math.random() - 0.5) * 5), 0, 30) })));
      setActions(buildActionFeed(sectionId));
      setRows(buildTable(sectionId));
      setLastUpdated(new Date().toLocaleTimeString());
    }, 4000);

    return () => clearInterval(timer);
  }, [sectionId]);

  const summary = useMemo(() => {
    const critical = metrics.filter((metric) => metric.status === 'critical').length;
    const avg = metrics.reduce((sum, metric) => sum + metric.numericValue, 0) / metrics.length;
    return { critical, avg: avg.toFixed(1) };
  }, [metrics]);

  return { metrics, actions, zones, rows, summary, lastUpdated };
}
