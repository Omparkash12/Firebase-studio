"use client"
import { motion } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layers, Code, ShoppingCart, Database } from "lucide-react";

const services = [
    {
        icon: <Layers className="w-10 h-10 text-primary" />,
        title: "Full Stack Development",
        description: "End-to-end development of web applications, from database design to UI implementation, ensuring a seamless and integrated final product."
    },
    {
        icon: <ShoppingCart className="w-10 h-10 text-primary" />,
        title: "Shopify Apps",
        description: "Custom Shopify application development to extend store functionality, automate processes, and enhance the customer experience."
    },
    {
        icon: <Database className="w-10 h-10 text-primary" />,
        title: "Custom APIs",
        description: "Design and development of secure, scalable, and well-documented RESTful APIs to connect services and power applications."
    },
    {
        icon: <Code className="w-10 h-10 text-primary" />,
        title: "Frontend Development",
        description: "Building beautiful, responsive, and performant user interfaces with modern frameworks like React.js and Next.js."
    },
]

const fadeInAnimationVariants = {
    initial: {
        opacity: 0,
        y: 100,
    },
    animate: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.05 * index,
        },
    }),
};

export function ServicesSection() {
    return (
        <Section id="services" className="bg-muted/50 dark:bg-card/50">
            <div className="flex flex-col items-center gap-4 text-center">
                <H2>
                    Professional <GradientText>Services</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    I offer a range of services to bring your ideas to life, focusing on quality, performance, and user experience.
                </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                {services.map((service, index) => (
                     <motion.div
                        key={service.title}
                        variants={fadeInAnimationVariants}
                        initial="initial"
                        whileInView="animate"
                        viewport={{
                            once: true,
                        }}
                        custom={index}
                     >
                        <Card className="text-center p-6 flex flex-col items-center gap-4 transition-transform hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-primary/20 h-full">
                            {service.icon}
                            <CardHeader className="p-0">
                                <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 text-muted-foreground flex-grow">
                                {service.description}
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    )
}
