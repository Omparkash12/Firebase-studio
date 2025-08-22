

"use client"

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const posts = [
    {
        slug: "the-rise-of-server-side-components",
        title: "The Rise of Server-Side Components",
        description: "Exploring the benefits of Next.js 14 and how server-side components are changing the game for web development.",
        image: "https://images.unsplash.com/photo-1633356122102-3fe601e0557c?q=80&w=2070&auto=format&fit=crop",
        imageHint: "server room",
        category: "Next.js",
        author: "Om Parkash",
        authorImage: "https://images.unsplash.com/photo-1579482126021-c29415de6eea?q=80&w=800&auto=format&fit=crop",
        authorImageHint: "man portrait",
        date: "July 26, 2024",
    },
    {
        slug: "mastering-state-management-in-react",
        title: "Mastering State Management in React",
        description: "A deep dive into advanced state management techniques using Zustand and Jotai for cleaner, more maintainable code.",
        image: "https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=2070&auto=format&fit=crop",
        imageHint: "abstract code",
        category: "React",
        author: "Om Parkash",
        authorImage: "https://images.unsplash.com/photo-1579482126021-c29415de6eea?q=80&w=800&auto=format&fit=crop",
        authorImageHint: "man portrait",
        date: "July 18, 2024",

    },
    {
        slug: "optimizing-your-shopify-store-for-speed",
        title: "Optimizing Your Shopify Store for Speed",
        description: "Practical tips and tricks to boost your Shopify store's performance and improve conversion rates.",
        image: "https://images.unsplash.com/photo-1561715276-a2d02e249062?q=80&w=2070&auto=format&fit=crop",
        imageHint: "online shopping",
        category: "Shopify",
        author: "Om Parkash",
        authorImage: "https://images.unsplash.com/photo-1579482126021-c29415de6eea?q=80&w=800&auto=format&fit=crop",
        authorImageHint: "man portrait",
        date: "July 10, 2024",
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
            delay: 0.1 * index,
        },
    }),
};

export function BlogSection() {
    return (
        <Section id="blog">
            <div className="flex flex-col items-start gap-4 mb-12">
                <Badge>Our Blog</Badge>
                <H2>
                    Resources and insights <br/> from our <GradientText>expert team</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    A selection of articles that demonstrate my skills in full stack development and creating impactful web solutions.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {posts.slice(0, 3).map((post, index) => (
                    <motion.div
                        key={post.title}
                        variants={fadeInAnimationVariants}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        custom={index}
                        className="flex"
                    >
                    <Link href={`/blog/${post.slug}`} className="flex">
                        <Card className="overflow-hidden flex flex-col group transition-shadow hover:shadow-xl dark:hover:shadow-primary/20">
                            <div className="relative w-full h-60 overflow-hidden">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    layout="fill"
                                    objectFit="cover"
                                    className="transition-transform duration-500 group-hover:scale-105"
                                    data-ai-hint={post.imageHint}
                                />
                            </div>
                            <CardHeader>
                                <Badge variant="secondary" className="w-fit mb-2">{post.category}</Badge>
                                <CardTitle className="font-headline text-2xl flex items-start justify-between">
                                    {post.title}
                                    <span className="p-1 rounded-full hover:bg-muted -mt-2 -mr-2 transition-colors">
                                        <ArrowUpRight />
                                    </span>
                                </CardTitle>
                                <CardDescription>{post.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow" />
                            <CardFooter className="flex items-center gap-4">
                                <Avatar className="w-10 h-10 border">
                                    <AvatarImage src={post.authorImage} alt={post.author} data-ai-hint={post.authorImageHint}/>
                                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{post.author}</p>
                                    <p className="text-sm text-muted-foreground">{post.date}</p>
                                </div>
                            </CardFooter>
                        </Card>
                    </Link>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
