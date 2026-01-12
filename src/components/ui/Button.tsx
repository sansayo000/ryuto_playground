import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
    className,
    variant = 'primary',
    size = 'md',
    children,
    ...props
}, ref) => {
    const variants = {
        primary: "bg-gradient-to-b from-blue-600 to-blue-800 border-blue-400 text-white shadow-[0_4px_0_rgb(30,58,138)] active:shadow-none active:translate-y-[4px]",
        secondary: "bg-gradient-to-b from-fantasy-gold to-amber-600 border-amber-300 text-amber-950 shadow-[0_4px_0_rgb(180,83,9)] active:shadow-none active:translate-y-[4px]",
        danger: "bg-gradient-to-b from-red-600 to-red-800 border-red-400 text-white shadow-[0_4px_0_rgb(153,27,27)] active:shadow-none active:translate-y-[4px]",
        ghost: "bg-transparent border-transparent text-slate-300 hover:text-white hover:bg-white/10 shadow-none",
    };

    const sizes = {
        sm: "px-3 py-1 text-sm",
        md: "px-6 py-2 text-base",
        lg: "px-8 py-3 text-lg font-bold",
    };

    return (
        <motion.button
            ref={ref}
            className={cn(
                "relative inline-flex items-center justify-center rounded-lg border-2 font-fantasy transition-all duration-75 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                sizes[size],
                className
            )}
            whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
            whileTap={{ scale: 0.98 }}
            {...props}
        >
            {children}
        </motion.button>
    );
});

Button.displayName = 'Button';
