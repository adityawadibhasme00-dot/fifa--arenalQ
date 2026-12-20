import Link from 'next/link';
import { ArrowRight, Bot, HeartPulse, MapPinned, ShieldCheck, Sparkles, Trees, Users } from 'lucide-react';
import { Hero } from '@/components/home/hero';
import { Tilt } from '@/components/effects';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { partners, testimonials } from '@/lib/mock-data';

const featureGrid = [
  { title: 'Fans', icon: Users, text: 'Seat help, indoor routing, food suggestions and live match AI.' },
  { title: 'Security', icon: ShieldCheck, text: 'Restricted area monitoring, incident workflows and threat summaries.' },
  { title: 'Medical', icon: HeartPulse, text: 'Nearest team lookup, AED visibility and first aid assistant.' },
  { title: 'Transport', icon: MapPinned, text: 'Metro, bus, taxi and walking optimization with predictive ETAs.' },
  { title: 'Sustainability', icon: Trees, text: 'Carbon, water, waste and energy intelligence with AI actions.' },
  { title: 'AI Copilot', icon: Bot, text: 'Gemini-style operational assistant across every screen.' }
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-8 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border border-black/10 bg-[#F2EDE3]/60 p-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center bg-primary font-bold text-stone-950">AQ</div>
          <div>
            <div className="font-semibold text-stone-900">ArenalQ</div>
            <div className="text-xs text-stone-500">AI Operating System for FIFA World Cup 2026</div>
          </div>
        </Link>
        <div className="flex gap-3">
          <Button asChild variant="secondary"><Link href="/fan-assistant">Open AI Assistant</Link></Button>
          <Button asChild><Link href="/dashboard">Launch Platform</Link></Button>
        </div>
      </header>

      <Hero />

      <section className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
        <Card className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <Badge className="mb-3 text-primary"><Sparkles className="mr-2 h-3.5 w-3.5" />Live tournament intelligence</Badge>
              <h2 className="text-3xl font-semibold text-stone-900">Operational heartbeat</h2>
              <p className="mt-2 max-w-2xl text-stone-600">ArenalQ blends fan services, venue control, safety operations and sustainability insights into one immersive system with simulated realtime behavior.</p>
            </div>
            <Button asChild variant="secondary"><Link href="/analytics">View analytics <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['Live Match Counter', '12 matches operational'],
              ['Live Crowd Count', '182,450 attendees'],
              ['Current Alerts', '07 active advisories'],
              ['Weather', '24°C · Clear sky'],
              ['Water Usage', '62% optimized'],
              ['Carbon Score', 'A- operational grade']
            ].map(([title, value]) => (
              <div key={title} className=" border border-black/10 bg-black/5 p-4">
                <p className="text-sm text-stone-500">{title}</p>
                <div className="mt-2 text-2xl font-semibold text-stone-900">{value}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-semibold text-stone-900">Tournament timeline</h3>
          <div className="mt-5 space-y-4">
            {[
              'Morning ingress orchestration and mobility balancing',
              'Pre-match crowd pulse, security sweep and volunteer check-ins',
              'Kickoff live command, AI incident summarization and route updates',
              'Post-match egress optimization with transport, parking and medical oversight'
            ].map((item, index) => (
              <div key={item} className="flex gap-4 border border-black/10 bg-black/5 p-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center bg-primary/10 text-primary">0{index + 1}</div>
                <p className="text-sm text-stone-600">{item}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featureGrid.map((feature) => {
          const Icon = feature.icon;
          return (
            <Tilt key={feature.title} intensity={6} className="h-full">
              <Card className="group p-6 h-full transition hover:border-primary/20">
                <div className="mb-4 grid h-12 w-12 place-items-center bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                <h3 className="text-xl font-semibold text-stone-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{feature.text}</p>
              </Card>
            </Tilt>
          );
        })}
      </section>

      <section className="grid gap-5 lg:grid-cols-[.85fr_1.15fr]">
        <Card className="p-6">
          <h3 className="text-2xl font-semibold text-stone-900">Partners</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {partners.map((partner) => <span key={partner} className=" border border-black/10 bg-black/5 px-4 py-2 text-sm text-stone-600">{partner}</span>)}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-2xl font-semibold text-stone-900">Testimonials</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className=" border border-black/10 bg-black/5 p-4">
                <p className="text-sm text-stone-800">“{testimonial.quote}”</p>
                <p className="mt-4 text-xs text-stone-500">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <footer className=" border border-black/10 bg-[#F2EDE3]/60 p-6 text-sm text-stone-500">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-stone-900">ArenalQ</p>
            <p>Full-stack operational AI experience for World Cup 2026 venues.</p>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="secondary"><Link href="/dashboard">Dashboard</Link></Button>
            <Button asChild><Link href="/admin">Admin Panel</Link></Button>
          </div>
        </div>
      </footer>
    </main>
  );
}
