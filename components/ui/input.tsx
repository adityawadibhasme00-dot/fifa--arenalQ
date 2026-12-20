import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn('flex h-11 w-full border border-white/10 bg-stone-900/70 px-4 py-2 text-sm text-white outline-none transition focus:border-primary', className)} {...props} />
));
Input.displayName = 'Input';
