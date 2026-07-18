'use client';

import { motion } from 'framer-motion';
import { Activity, ArrowUpRight, TriangleAlert } from 'lucide-react';
import { Metric } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Modal, ModalContent, ModalTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { LiveAreaChart } from './live-chart';

const statusClasses = {
  optimal: 'text-emerald-300 border-emerald-400/20 bg-emerald-400/10',
  warning: 'text-amber-300 border-amber-400/20 bg-amber-400/10',
  critical: 'text-orange-300 border-orange-400/20 bg-orange-400/10'
};

export function MetricCard({ metric }: { metric: Metric }) {
  return (
    <Modal>
      <ModalTrigger asChild>
        <motion.button whileHover={{ y: -5, rotateX: 4, rotateY: -3 }} className="text-left">
          <Card className="group relative overflow-hidden p-0 transition hover:border-cyan-400/20 hover:bg-white/[0.07]">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10 opacity-0 transition group-hover:opacity-100" />
            <CardContent className="relative space-y-4 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-300">{metric.title}</p>
                <Activity className="h-4 w-4 text-cyan-300" />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-3xl font-semibold text-white">{metric.value}<span className="ml-1 text-sm text-slate-400">{metric.unit}</span></div>
                  <p className="mt-1 text-xs text-slate-400">Delta {metric.change > 0 ? '+' : ''}{metric.change}</p>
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
              <h3 className="text-2xl font-semibold text-white">{metric.title}</h3>
              <p className="mt-1 text-slate-300">{metric.description}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-cyan-200"><ArrowUpRight className="h-4 w-4" /> Operational trend opened</div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-4"><p className="text-sm text-slate-400">Current</p><div className="mt-2 text-3xl font-semibold text-white">{metric.value} {metric.unit}</div></Card>
            <Card className="p-4"><p className="text-sm text-slate-400">Change</p><div className="mt-2 text-3xl font-semibold text-white">{metric.change}%</div></Card>
            <Card className="p-4"><p className="text-sm text-slate-400">Attention</p><div className="mt-2 flex items-center gap-2 text-lg text-white"><TriangleAlert className="h-4 w-4 text-orange-300" />{metric.status}</div></Card>
          </div>
          <Card className="p-4">
            <p className="mb-3 text-sm text-slate-300">Historical pulse</p>
            <LiveAreaChart data={metric.history} />
          </Card>
        </div>
      </ModalContent>
    </Modal>
  );
}
