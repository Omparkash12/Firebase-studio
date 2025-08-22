"use client"

import { motion } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, PencilRuler, Code, Bug, Rocket, Wrench } from "lucide-react";

const lifecycleSteps = [
    {
        icon: <Search className="w-10 h-10 text-primary" />,
        title: "1. Discovery & Planning",
        description: "We start by understanding your vision, defining clear goals, and creating a strategic roadmap for success. This phase ensures we're aligned from day one."
    },
    {
        icon: <PencilRuler className="w-10 h-10 text-primary" />,
        title: "2. Design & Prototyping",
        description: "Next, we craft intuitive user interfaces and create interactive prototypes. This allows us to visualize the final product and refine the user experience before development."
    },
    {
        icon: <Code className="w-10 h-10 text-primary" />,
        title: "3. Development",
        description: "With a solid plan and design, I write clean, efficient, and scalable code, bringing the designs to life and building the core functionality of your application."
    },
    {
        icon: <Bug className="w-10 h-10 text-primary" />,
        title: "4. Testing & QA",
        description: "Rigorous testing is performed to identify and fix any issues, ensuring the application is stable, secure, and ready for users. Quality is a top priority."
    },
    {
        icon: <Rocket className="w-10 h-10 text-primary" />,
        title: "5. Deployment",
        description: "After successful testing, I handle the deployment process, launching your application smoothly and making it available to the world."
    },
    {
        icon: <Wrench className="w-10 h-10 text-primary" />,
        title: "6. Maintenance & Support",
        description: "My commitment doesn't end at launch. I provide ongoing support and maintenance to ensure your application remains up-to-date and performs optimally."
    }
];

const fadeInAnimationVariants = {
    initial: {
        opacity: 0,
        y: 100,
    },
    animate: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.1 * index,
        },
    }),
};

export function DevelopmentLifecycleSection() {
    return (
        <Section id="lifecycle" className="bg-muted/50 dark:bg-card/50">
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <H2>
                    My Development <GradientText>Lifecycle</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    I follow a structured and agile process to ensure every project is a success, from initial idea to final deployment and beyond.
                </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {lifecycleSteps.map((step, index) => (
                    <motion.div
                        key={step.title}
                        variants={fadeInAnimationVariants}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        custom={index}
                        className="flex"
                    >
                        <Card className="p-6 flex flex-col items-center text-center gap-4 transition-transform hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-primary/20 h-full">
                            {step.icon}
                            <CardHeader className="p-0">
                                <CardTitle className="font-headline text-xl">{step.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 text-muted-foreground flex-grow">
                                {step.description}
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
