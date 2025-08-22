"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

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
    {
        name: "Sarah Lee",
        title: "Founder, Design Studio",
        image: "https://placehold.co/100x100.png",
        imageHint: "woman smiling",
        testimonial: "Om's attention to detail and creative solutions were instrumental in the success of our project. A truly skilled and reliable developer.",
        rating: 5,
    },
    {
        name: "Mike Brown",
        title: "CTO, Fintech Startup",
        image: "https://placehold.co/100x100.png",
        imageHint: "man in suit",
        testimonial: "The API Om developed for us is robust, scalable, and well-documented. He is an excellent backend engineer.",
        rating: 5,
    },
     {
        name: "Emily White",
        title: "E-commerce Manager",
        image: "https://placehold.co/100x100.png",
        imageHint: "woman at computer",
        testimonial: "Our new Shopify store is not only beautiful but also incredibly fast. Om's work has significantly improved our conversion rates.",
        rating: 5,
    },
];


const AnimatedAvatar = ({ testimonial, index }: { testimonial: typeof testimonials[0], index: number }) => {
    const isEven = index % 2 === 0;
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative"
        >
            <Avatar className="w-24 h-24 border-4 border-background shadow-lg">
                <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.imageHint} />
                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-0 right-0 bg-background p-1 rounded-full shadow-md">
                <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-background" />
            </div>
            <motion.div 
                className="absolute w-px h-12 bg-border -bottom-12 left-1/2 -translate-x-1/2"
                initial={{ height: 0 }}
                whileInView={{ height: '3rem' }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                viewport={{ once: true }}
            />
        </motion.div>
    )
}

export function TestimonialsSection() {
    return (
        <Section id="testimonials" className="relative overflow-hidden bg-muted/50 dark:bg-card/50">
            <div className="absolute inset-0.5/2.5 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5 [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] -z-10" />

            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <Badge>Testimonials</Badge>
                <H2>
                    Trusted by leaders <br /> from <GradientText>various industries</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    Learn why professionals trust our solutions to complete their customer journeys.
                </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-4 place-items-center mb-12">
                {testimonials.map((testimonial, index) => (
                    <AnimatedAvatar key={index} testimonial={testimonial} index={index} />
                ))}
            </div>

            <div className="flex justify-center">
                 <Button asChild size="lg">
                    <Link href="#">
                        Read Success Stories
                        <ArrowRight />
                    </Link>
                </Button>
            </div>
        </Section>
    );
}