import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: ReactNode;
    className?: string;
}

export function Section({ children, className, ...props }: SectionProps) {
    return (
        <section
            className={cn("w-full container py-12 md:py-16 lg:py-20", className)}
            {...props}
        >
            {children}
        </section>
    );
}
