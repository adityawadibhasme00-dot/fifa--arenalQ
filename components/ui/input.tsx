import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn('flex h-11 w-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-stone-900 outline-none transition focus:border-primary', className)} {...props} />
));
Input.displayName = 'Input';
