"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Jane Doe",
        title: "CEO, Tech Corp",
        image: "https://placehold.co/100x100.png",
        imageHint: "woman portrait",
        testimonial: "Working with Om was a fantastic experience. He is a true professional and delivered a product that exceeded our expectations. I would highly recommend him.",
        rating: 5,
    },
    {
        name: "John Smith",
        title: "Marketing Director, Innovate LLC",
        image: "https://placehold.co/100x100.png",
        imageHint: "man portrait",
        testimonial: "The new e-commerce platform is a game-changer for our business. Om's expertise in Next.js and Shopify was evident from day one. He is a talented developer.",
        rating: 5,
    },
    {
        name: "Peter Jones",
        title: "Project Manager, Creative Solutions",
        image: "https://placehold.co/100x100.png",
        imageHint: "professional headshot",
        testimonial: "Om is a great communicator and collaborator. He was always responsive to our needs and delivered high-quality work on time. I look forward to working with him again.",
        rating: 5,
    },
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
            delay: 0.05 * index,
        },
    }),
};

export function TestimonialsSection() {
    return (
        <Section id="testimonials">
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <H2>
                    What My <GradientText>Clients Say</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    Here&apos;s what some of my clients have to say about my work.
                </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        key={index}
                        variants={fadeInAnimationVariants}
                        initial="initial"
                        whileInView="animate"
                        viewport={{
                            once: true,
                        }}
                        custom={index}
                    >
                        <Card className="flex flex-col h-full">
                            <CardContent className="pt-6 flex-grow">
                                <p className="text-muted-foreground">&quot;{testimonial.testimonial}&quot;</p>
                            </CardContent>
                            <CardFooter className="flex items-center gap-4 mt-4">
                                <Avatar className="w-12 h-12">
                                    <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.imageHint} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold font-headline">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                                <div className="ml-auto flex items-center">
                                    <span className="font-bold text-lg">{testimonial.rating}</span>
                                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                </div>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
