import React from 'react';
import { cn } from '../../lib/utils';

interface GameContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    backgroundImage?: string;
}

export const GameContainer = React.forwardRef<HTMLDivElement, GameContainerProps>(({
    className,
    children,
    backgroundImage,
    ...props
}, ref) => {
    return (
        <div
            ref={ref}
            className={cn(
                "relative w-full h-screen max-h-[900px] max-w-[1200px] mx-auto overflow-hidden shadow-2xl bg-black md:rounded-xl border-4 border-slate-700",
                className
            )}
            style={{
                backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
            {...props}
        >
            {/* Scanline effect or overlay */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none z-50 mix-blend-overlay" />
            {children}
        </div>
    );
});

GameContainer.displayName = 'GameContainer';
