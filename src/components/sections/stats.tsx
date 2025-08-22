
"use client"

import { useEffect, useRef } from "react";
import { motion, useInView, useSpring } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";

const stats = [
    { value: 4, label: "Years of Experience" },
    { value: 20, suffix: "+", label: "Projects Completed" },
    { value: 95, suffix: "%", label: "Client Satisfaction" },
    { value: 10, suffix: "k+", label: "Lines of Code" },
];

const AnimatedCounter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useSpring(0, {
        damping: 100,
        stiffness: 100,
    });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [motionValue, isInView, value]);

    useEffect(() =>
        motionValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = `${Math.round(latest)}${suffix}`;
            }
        }),
        [motionValue, suffix]
    );

    return <span ref={ref}>0</span>;
};


export function StatsSection() {
    return (
        <Section id="stats" className="bg-muted/50 dark:bg-card/50">
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <H2>
                    By The <GradientText>Numbers</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    A snapshot of my journey as a developer, showcasing my experience and impact.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="p-6 rounded-lg bg-card text-card-foreground shadow-md flex flex-col items-center text-center gap-2"
                    >
                        <div className="text-5xl font-bold font-headline text-primary">
                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                        </div>
                        <p className="text-muted-foreground">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
