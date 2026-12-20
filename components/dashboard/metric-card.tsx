'use client';

import { motion } from 'framer-motion';
import { Activity, ArrowUpRight, TriangleAlert } from 'lucide-react';
import { Metric } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Modal, ModalContent, ModalTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { LiveAreaChart } from './live-chart';
import { CountUp } from '@/components/effects';

const statusClasses = {
  optimal: 'text-secondary border-secondary/20 bg-secondary/10',
  warning: 'text-amber-700 border-amber-600/25 bg-amber-500/10',
  critical: 'text-orange-700 border-orange-600/25 bg-orange-500/10'
};

export function MetricCard({ metric }: { metric: Metric }) {
  return (
    <Modal>
      <ModalTrigger asChild>
        <motion.button whileHover={{ y: -5, rotateX: 4, rotateY: -3 }} className="text-left">
          <Card className="group relative overflow-hidden p-0 transition hover:border-primary/20 hover:bg-white/[0.07]">
            <div className="absolute inset-0 bg-white opacity-0 transition group-hover:opacity-100" />
            <CardContent className="relative space-y-4 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-stone-600">{metric.title}</p>
                <Activity className="h-4 w-4 text-primary" />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-3xl font-semibold text-stone-900"><CountUp value={metric.value} /><span className="ml-1 text-sm text-stone-500">{metric.unit}</span></div>
                  <p className="mt-1 text-xs text-stone-500">Delta {metric.change > 0 ? '+' : ''}{metric.change}</p>
                </div>
                <Badge className={statusClasses[metric.status]}>{metric.status}</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.button>
      </ModalTrigger>
      <ModalContent>
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-semibold text-stone-900">{metric.title}</h3>
              <p className="mt-1 text-stone-600">{metric.description}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary"><ArrowUpRight className="h-4 w-4" /> Operational trend opened</div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-4"><p className="text-sm text-stone-500">Current</p><div className="mt-2 text-3xl font-semibold text-stone-900">{metric.value} {metric.unit}</div></Card>
            <Card className="p-4"><p className="text-sm text-stone-500">Change</p><div className="mt-2 text-3xl font-semibold text-stone-900">{metric.change}%</div></Card>
            <Card className="p-4"><p className="text-sm text-stone-500">Attention</p><div className="mt-2 flex items-center gap-2 text-lg text-stone-900"><TriangleAlert className="h-4 w-4 text-orange-300" />{metric.status}</div></Card>
          </div>
          <Card className="p-4">
            <p className="mb-3 text-sm text-stone-600">Historical pulse</p>
            <LiveAreaChart data={metric.history} />
          </Card>
        </div>
      </ModalContent>
    </Modal>
  );
}
