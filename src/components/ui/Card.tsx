import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'parchment' | 'dark';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(({
    className,
    variant = 'default',
    children,
    ...props
}, ref) => {
    const variants = {
        default: "bg-slate-800/90 border-2 border-slate-600",
        parchment: "bg-parchment text-slate-900 border-2 border-parchment-dark",
        dark: "bg-slate-900/95 border-2 border-slate-700",
    };

    return (
        <div
            ref={ref}
            className={cn(
                "relative rounded-lg p-4 shadow-lg backdrop-blur-sm",
                variants[variant],
                className
            )}
            {...props}
        >
            {/* Decorative corners could be added here */}
            {children}
        </div>
    );
});

Card.displayName = 'Card';
