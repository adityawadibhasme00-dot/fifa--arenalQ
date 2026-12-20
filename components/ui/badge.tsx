import { cn } from '@/lib/utils';

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn('inline-flex items-center border border-black/10 bg-black/5 px-3 py-1 text-xs font-medium text-stone-800', className)}>{children}</span>;
}
