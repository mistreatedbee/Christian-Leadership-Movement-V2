// src/components/ui/input.tsx
import * as React from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'glass' | 'gold' | 'blue';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', variant = 'default', ...props }, ref) => {
    const variants = {
      default:
        'bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-white/50 focus-visible:ring-accent-gold focus-visible:ring-2 focus-visible:ring-offset-2',
      glass:
        'bg-white/15 backdrop-blur-xl border border-white/30 text-white placeholder:text-white/60 focus-visible:ring-clm-blue-400 focus-visible:ring-2 focus-visible:ring-offset-2',
      gold:
        'bg-gradient-to-r from-clm-gold-500 to-clm-gold-300 border-none text-clm-blue-900 placeholder:text-clm-blue-400 focus-visible:ring-clm-gold-500 focus-visible:ring-2 focus-visible:ring-offset-2',
      blue:
        'bg-gradient-to-r from-clm-blue-600 to-clm-blue-900 border-none text-white placeholder:text-white/60 focus-visible:ring-clm-blue-400 focus-visible:ring-2 focus-visible:ring-offset-2',
    };

    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          `
          flex w-full rounded-2xl px-4 py-3 text-sm transition-all duration-300
          shadow-[0_4px_15px_rgba(0,0,0,0.1)]
          placeholder:text-gray-400
          disabled:cursor-not-allowed disabled:opacity-50
          focus:outline-none focus:ring-2 focus:ring-offset-2
        `,
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export { Input };
