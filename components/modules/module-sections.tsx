'use client';

import { FormEvent, useMemo, useState } from 'react';
import { Accessibility, Ambulance, ArrowRight, Bot, Bus, CarTaxiFront, Check, Languages, MapPinned, ScanLine, Shield, Sparkles, TreePine, UserCheck, Volume2 } from 'lucide-react';
import { useLiveSection } from '@/hooks/use-live-data';
import { ComparisonChart, LiveAreaChart, ZoneLoadChart } from '@/components/dashboard/live-chart';
import { MetricCard } from '@/components/dashboard/metric-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { InteractiveMap } from './interactive-map';
import { ChatPanel } from './chat-panel';
import { DataTable } from './data-table';
import { SectionConfig } from '@/lib/types';
import { useAppSettings } from '../providers/app-provider';
import { AnimatedWords, ParallaxY, Tilt } from '@/components/effects';

export function ModuleSections({ config }: { config: SectionConfig }) {
  const { metrics, actions, zones, rows, summary, lastUpdated } = useLiveSection(config.id, config.cardTitles);
  const { highContrast, setHighContrast, language, setLanguage, notifications, setNotifications } = useAppSettings();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('Ready for action.');
  const aggregateHistory = useMemo(() => metrics[0]?.history ?? [], [metrics]);

  function submitTool(event: FormEvent) {
    event.preventDefault();
    if (!query) return;
    const lower = query.toLowerCase();
    const response =
      config.panelType === 'navigation'
        ? `Fastest route to ${query} is via North Concourse → Lift C → Section 114. Accessibility score 98/100.`
        : config.panelType === 'parking'
          ? `Reserved slot P-${Math.ceil(Math.random() * 40)} near Zone B. Estimated walk time ${6 + Math.floor(Math.random() * 5)} minutes.`
          : config.panelType === 'transport'
            ? `Best departure mix: Metro + 4 minute walk. Crowd pressure is ${summary.critical > 1 ? 'high' : 'moderate'} so staggered exit recommended.`
            : config.panelType === 'security'
              ? `Incident report drafted for ${query}. Nearest response unit ETA 3 minutes.`
              : config.panelType === 'medical'
                ? `Medical workflow activated for ${query}. Closest medic squad Alpha-2 is 2 minutes away.`
                : `ArenalQ processed: ${query}. AI recommends monitored execution with live updates.`;
    setResult(response);
    setQuery('');
  }

  function exportCsv() {
    const csv = ['metric,value,status', ...metrics.map((metric) => `${metric.title},${metric.value}${metric.unit},${metric.status}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `arenalq-${config.id}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportPdf() {
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`<html><head><title>ArenalQ ${config.title}</title><style>body{font-family:Inter,Arial;padding:40px;background:#141210;color:#fff}table{width:100%;border-collapse:collapse}td,th{padding:10px;border:1px solid #44403C}</style></head><body><h1>${config.title}</h1><p>${config.description}</p><table><tr><th>Metric</th><th>Value</th><th>Status</th></tr>${metrics.map((metric) => `<tr><td>${metric.title}</td><td>${metric.value}${metric.unit}</td><td>${metric.status}</td></tr>`).join('')}</table></body></html>`);
    win.document.close();
    win.print();
  }

  return (
    <div className="space-y-5">
      <ParallaxY amount={10}><Tilt intensity={3} className={`relative overflow-hidden border-2 ${config.theme} bg-white p-6 hard-shadow`}>
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <Badge className="text-primary"><Sparkles className="mr-2 h-3.5 w-3.5" />Last sync {lastUpdated}</Badge>
            <h2 className="text-3xl font-semibold text-stone-900 md:text-5xl"><AnimatedWords text={config.title} /></h2>
            <p className="text-base text-stone-800 md:text-lg">{config.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Card className="p-4"><p className="text-xs uppercase tracking-[0.2em] text-stone-500">Live average</p><div className="mt-2 text-3xl font-semibold text-stone-900">{summary.avg}</div></Card>
            <Card className="p-4"><p className="text-xs uppercase tracking-[0.2em] text-stone-500">Critical states</p><div className="mt-2 text-3xl font-semibold text-stone-900">{summary.critical}</div></Card>
            <Card className="p-4"><p className="text-xs uppercase tracking-[0.2em] text-stone-500">Quick actions</p><div className="mt-2 text-sm text-stone-800">{config.quickActions[0]}</div></Card>
          </div>
        </div>
      </Tilt></ParallaxY>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => <MetricCard key={metric.id} metric={metric} />)}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
        <Card className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-stone-900">Realtime trend engine</h3>
              <p className="text-sm text-stone-500">Graphs update every few seconds from the live simulation layer.</p>
            </div>
            <div className="flex gap-2">
              {config.id === 'analytics' && <Button variant="secondary" onClick={exportPdf}>Export PDF</Button>}
              {config.id === 'analytics' && <Button onClick={exportCsv}>Export CSV</Button>}
            </div>
          </div>
          {config.id === 'analytics' ? <ComparisonChart data={aggregateHistory} /> : <LiveAreaChart data={aggregateHistory} />}
        </Card>
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-stone-900">AI action feed</h3>
              <p className="text-sm text-stone-500">Priority recommendations generated from current operating state.</p>
            </div>
            <Badge>{summary.critical} priority</Badge>
          </div>
          <div className="space-y-3">
            {actions.map((action) => (
              <div key={action.id} className=" border border-black/10 bg-black/5 p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="font-medium text-stone-900">{action.title}</p>
                  <Badge className={action.severity === 'high' ? 'text-orange-200' : action.severity === 'medium' ? 'text-amber-200' : 'text-secondary'}>{action.severity}</Badge>
                </div>
                <p className="text-sm text-stone-600">{action.description}</p>
                <p className="mt-2 text-xs text-stone-500">{action.timestamp}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {(config.panelType === 'crowd' || config.panelType === 'navigation' || config.panelType === 'security' || config.panelType === 'medical') && <InteractiveMap zones={zones} />}

      <section className="border border-black/10 bg-white p-5">
        <div className="mb-4">
          <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-primary">GRAPH · ZONE LOAD</p>
          <h3 className="mt-1 text-xl font-semibold text-stone-900">Occupancy and queue pressure by zone</h3>
          <p className="text-sm text-stone-500">Square bars — brick red at 85% and above, signal orange at 60% and above, amber below. Queue minutes in paper white.</p>
        </div>
        <ZoneLoadChart zones={zones} />
      </section>

      <section className="grid gap-5 lg:grid-cols-[.95fr_1.05fr]">
        <Card className="p-5">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-stone-900">Operational console</h3>
            <p className="text-sm text-stone-500">Working form that triggers section-specific simulated AI behavior.</p>
          </div>
          <form onSubmit={submitTool} className="space-y-4">
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={config.panelType === 'navigation' ? 'Search seat, washroom, restaurant or gate' : 'Describe the command or request'} />
            <div className="flex flex-wrap gap-2">
              {config.quickActions.map((action) => <button type="button" key={action} onClick={() => setQuery(action)} className=" border border-black/10 bg-black/5 px-3 py-2 text-xs text-stone-600 transition hover:bg-white">{action}</button>)}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit">Run AI workflow <ArrowRight className="ml-2 h-4 w-4" /></Button>
              <Button type="button" variant="secondary" onClick={() => setResult('Simulation reset. Standing by for the next operation.')}>Reset</Button>
            </div>
          </form>
          <div className="mt-5 border border-primary/15 bg-primary/10 p-4 text-sm text-primary">{result}</div>
          {config.panelType === 'settings' && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <ToggleCard title="High contrast mode" active={highContrast} onClick={() => setHighContrast(!highContrast)} icon={<Accessibility className="h-4 w-4" />} />
              <ToggleCard title="Notifications" active={notifications} onClick={() => setNotifications(!notifications)} icon={<Shield className="h-4 w-4" />} />
              <div className="sm:col-span-2 border border-black/10 bg-black/5 p-4">
                <label className="mb-2 block text-sm text-stone-600">Language</label>
                <select value={language} onChange={(event) => setLanguage(event.target.value)} className="h-11 w-full border border-black/10 bg-white/80 px-4 text-stone-900 outline-none">
                  <option>English / Español</option>
                  <option>English / Français</option>
                  <option>English / العربية</option>
                </select>
              </div>
            </div>
          )}
          {config.panelType === 'accessibility' && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <FeatureCard title="Audio Navigation" value="Enabled" icon={<Volume2 className="h-4 w-4" />} />
              <FeatureCard title="Translation" value={language} icon={<Languages className="h-4 w-4" />} />
              <FeatureCard title="Sign Language Video" value="Ready" icon={<MapPinned className="h-4 w-4" />} />
              <FeatureCard title="Voice Commands" value="Active" icon={<Bot className="h-4 w-4" />} />
            </div>
          )}
          {config.panelType === 'volunteers' && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <FeatureCard title="QR Check-in" value="Working" icon={<ScanLine className="h-4 w-4" />} />
              <FeatureCard title="Leaderboard" value="#04 globally" icon={<UserCheck className="h-4 w-4" />} />
            </div>
          )}
          {config.panelType === 'transport' && (
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <FeatureCard title="Metro" value="2 min wait" icon={<Bus className="h-4 w-4" />} />
              <FeatureCard title="Taxi" value="7 min wait" icon={<CarTaxiFront className="h-4 w-4" />} />
              <FeatureCard title="Walking" value="14 min" icon={<MapPinned className="h-4 w-4" />} />
            </div>
          )}
          {config.panelType === 'medical' && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <FeatureCard title="Nearest medical team" value="Alpha-2 · 2 min" icon={<Ambulance className="h-4 w-4" />} />
              <FeatureCard title="AED network" value="12 live nodes" icon={<Check className="h-4 w-4" />} />
            </div>
          )}
          {config.panelType === 'sustainability' && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <FeatureCard title="Solar production" value="82% of target" icon={<TreePine className="h-4 w-4" />} />
              <FeatureCard title="Waste diversion" value="68% recovered" icon={<Sparkles className="h-4 w-4" />} />
            </div>
          )}
        </Card>
        {config.panelType === 'assistant' ? <ChatPanel context={config.title} /> : <DataTable title={`${config.title} live table`} rows={rows} />}
      </section>

      {config.panelType !== 'assistant' && <ChatPanel context={config.title} />}
    </div>
  );
}

function FeatureCard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return <div className=" border border-black/10 bg-black/5 p-4"><div className="mb-2 flex items-center gap-2 text-primary">{icon}<span className="text-sm">{title}</span></div><div className="text-xl font-semibold text-stone-900">{value}</div></div>;
}

function ToggleCard({ title, active, onClick, icon }: { title: string; active: boolean; onClick: () => void; icon: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className=" border border-black/10 bg-black/5 p-4 text-left transition hover:bg-white">
      <div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2 text-primary">{icon}<span className="text-sm">{title}</span></div><Badge>{active ? 'On' : 'Off'}</Badge></div>
      <p className="text-sm text-stone-500">Tap to toggle the preference instantly across the platform.</p>
    </button>
  );
}
