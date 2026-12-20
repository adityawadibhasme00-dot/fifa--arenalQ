import { cn } from '@/lib/utils';

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn('inline-flex items-center border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-stone-200', className)}>{children}</span>;
}
