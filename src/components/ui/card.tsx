import * as React from 'react';
import { cn } from '@/utils/cn';

/* ------------------------------------------------------- */
/* 🔵 BASE MODERN CARD – GLASS + DEPTH + SHADOW LAYER      */
/* ------------------------------------------------------- */
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      `
      rounded-3xl 
      bg-white/10 
      backdrop-blur-xl 
      border border-white/20 
      shadow-[0_8px_30px_rgba(0,0,0,0.12)] 
      transition-all duration-300 
      hover:shadow-[0_15px_40px_rgba(0,0,0,0.18)] 
      hover:bg-white/20 
      hover:-translate-y-1
    `,
      className
    )}
    {...props}
  />
));
Card.displayName = 'Card';

/* ------------------------------------------------------- */
/* 🔵 HEADER                                                */
/* ------------------------------------------------------- */
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-2 p-6 pb-4', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

/* ------------------------------------------------------- */
/* 🔵 TITLE (Uses CLM Blue)                                 */
/* ------------------------------------------------------- */
const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      `
      text-3xl 
      font-bold 
      leading-tight 
      tracking-tight 
      bg-gradient-to-r from-clm-gold-500 to-clm-gold-300 
      bg-clip-text 
      text-transparent
    `,
      className
    )}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

/* ------------------------------------------------------- */
/* 🔵 DESCRIPTION                                            */
/* ------------------------------------------------------- */
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-base text-white/70 leading-relaxed', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

/* ------------------------------------------------------- */
/* 🔵 CONTENT                                                */
/* ------------------------------------------------------- */
const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
));
CardContent.displayName = 'CardContent';

/* ------------------------------------------------------- */
/* 🔵 FOOTER                                                 */
/* ------------------------------------------------------- */
const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-4', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

/* ------------------------------------------------------- */
/* ⭐ PREMIUM VARIANTS                                       */
/* ------------------------------------------------------- */
const PremiumCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'default' | 'gold' | 'blue' | 'glass';
  }
>(({ className, variant = 'default', ...props }, ref) => {
  const variants = {
    default:
      'bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl',
    gold:
      'bg-gradient-to-br from-clm-gold-500 to-clm-gold-300 text-clm-blue-900 shadow-[0_15px_40px_rgba(212,165,39,0.45)]',
    blue:
      'bg-gradient-to-br from-clm-blue-600 to-clm-blue-900 text-white shadow-xl shadow-clm-blue-900/40',
    glass:
      'bg-white/20 backdrop-blur-2xl border border-white/30 shadow-lg shadow-black/20',
  };

  return (
    <div
      ref={ref}
      className={cn(
        `
        rounded-3xl 
        p-8 
        transition-all 
        duration-300 
        hover:-translate-y-1 
        hover:shadow-2xl
      `,
        variants[variant],
        className
      )}
      {...props}
    />
  );
});
PremiumCard.displayName = 'PremiumCard';

/* ------------------------------------------------------- */
/* ⭐ PURE GLASS CARD                                         */
/* ------------------------------------------------------- */
const GlassCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      `
      rounded-3xl
      bg-white/15 
      backdrop-blur-2xl 
      border border-white/30 
      shadow-[0_8px_30px_rgba(0,0,0,0.2)] 
      p-8 
      transition-all duration-300 
      hover:bg-white/25 
      hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)] 
      hover:-translate-y-1
    `,
      className
    )}
    {...props}
  />
));
GlassCard.displayName = 'GlassCard';

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  PremiumCard,
  GlassCard,
};
