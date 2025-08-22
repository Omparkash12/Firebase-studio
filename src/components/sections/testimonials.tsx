"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
  } from "@/components/ui/carousel"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const testimonials = [
    {
        name: "Jane Doe",
        title: "CEO, Tech Corp",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
        imageHint: "woman portrait",
        testimonial: "Working with Om was a fantastic experience. He is a true professional and delivered a product that exceeded our expectations. I would highly recommend him.",
        rating: 5,
    },
    {
        name: "John Smith",
        title: "Marketing Director, Innovate LLC",
        image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop",
        imageHint: "man portrait",
        testimonial: "The new e-commerce platform is a game-changer for our business. Om's expertise in Next.js and Shopify was evident from day one. He is a talented developer.",
        rating: 5,
    },
    {
        name: "Peter Jones",
        title: "Project Manager, Creative Solutions",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop",
        imageHint: "professional headshot",
        testimonial: "Om is a great communicator and collaborator. He was always responsive to our needs and delivered high-quality work on time. I look forward to working with him again.",
        rating: 5,
    },
    {
        name: "Sarah Lee",
        title: "Founder, Design Studio",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
        imageHint: "woman smiling",
        testimonial: "Om's attention to detail and creative solutions were instrumental in the success of our project. A truly skilled and reliable developer.",
        rating: 5,
    },
];

export function TestimonialsSection() {
    return (
        <Section id="testimonials">
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <H2>
                    What My <GradientText>Clients Say</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    Here's what some of my clients have to say about my work.
                </p>
            </div>
            
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full"
                >
                <CarouselContent>
                    {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <Card className="h-full">
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                    <Avatar>
                                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.imageHint} />
                                        <AvatarFallback>{testimonial.name.slice(0,2)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="font-headline text-lg">{testimonial.name}</CardTitle>
                                        <CardDescription>{testimonial.title}</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">&quot;{testimonial.testimonial}&quot;</p>
                                <div className="flex mt-4">
                                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                                        <span key={i} className="text-yellow-500">&#9733;</span>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </Section>
    );
}
