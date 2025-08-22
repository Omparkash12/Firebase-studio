import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
    children: ReactNode;
    className?: string;
}

export function H1({ children, className, ...props }: HeadingProps) {
    return (
        <h1
            className={cn(
                "font-headline text-4xl font-bold tracking-tight lg:text-5xl",
                className
            )}
            {...props}
        >
            {children}
        </h1>
    );
}

export function H2({ children, className, ...props }: HeadingProps) {
    return (
        <h2
            className={cn(
                "font-headline text-3xl font-bold tracking-tight sm:text-4xl",
                className
            )}
            {...props}
        >
            {children}
        </h2>
    );
}

export function GradientText({ children, className }: { children: ReactNode, className?: string }) {
    return (
        <span className={cn("bg-gradient-to-br from-primary via-blue-500 to-accent bg-clip-text text-transparent", className)}>
            {children}
        </span>
    );
}