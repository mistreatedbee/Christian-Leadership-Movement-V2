// src/components/ui/button.tsx
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  `
    inline-flex items-center justify-center
    font-semibold transition-all duration-300
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:pointer-events-none
    shadow-[0_4px_15px_rgba(0,0,0,0.1)]
    rounded-2xl transform-gpu
  `,
  {
    variants: {
      variant: {
        primary: `
          bg-gradient-to-r from-clm-gold-500 to-clm-gold-300
          text-clm-blue-900
          hover:from-clm-gold-300 hover:to-clm-gold-500
          hover:shadow-lg hover:scale-105
          focus-visible:ring-clm-gold-500
        `,
        secondary: `
          bg-gradient-to-r from-clm-blue-600 to-clm-blue-900
          text-white
          hover:from-clm-blue-500 hover:to-clm-blue-800
          hover:shadow-lg hover:scale-105
          focus-visible:ring-clm-blue-400
        `,
        glass: `
          bg-white/15 backdrop-blur-xl border border-white/30 text-white
          hover:bg-white/25 hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]
          hover:scale-105
          focus-visible:ring-clm-blue-400
        `,
        outline: `
          border-2 border-clm-blue-900 text-clm-blue-900 bg-transparent
          hover:bg-clm-blue-900 hover:text-white
          hover:scale-105 focus-visible:ring-clm-blue-400
        `,
        danger: `
          bg-red-600 text-white shadow-lg
          hover:bg-red-700 hover:shadow-xl hover:scale-105
          focus-visible:ring-red-600
        `,
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-base',
        lg: 'h-12 px-8 text-lg',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
