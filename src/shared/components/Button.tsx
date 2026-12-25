import { Slot } from '@radix-ui/react-slot';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/utils';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'default' | 'outline' | 'ghost';
  asChild?: boolean;
};

export function Button({ className, variant = 'default', asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(
        'inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber disabled:pointer-events-none disabled:opacity-50',
        variant === 'default' && 'bg-amber text-obsidian hover:bg-amber/90',
        variant === 'outline' && 'border border-ash/30 bg-transparent text-ivory hover:bg-graphite',
        variant === 'ghost' && 'bg-transparent text-ivory hover:bg-graphite',
        className,
      )}
      {...props}
    />
  );
}
