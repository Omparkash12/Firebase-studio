import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projects = [
    {
        title: "E-commerce Platform",
        description: "A full-featured e-commerce site built with Next.js and Shopify integration, offering a seamless shopping experience.",
        image: "https://placehold.co/600x400.png",
        tags: ["Next.js", "React", "Shopify", "PostgreSQL"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageHint: "online store"
    },
    {
        title: "Project Management Tool",
        description: "A collaborative tool to help teams manage tasks and projects efficiently, featuring a real-time dashboard.",
        image: "https://placehold.co/600x400.png",
        tags: ["React", "Node.js", "Tailwind CSS"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageHint: "dashboard interface"
    },
    {
        title: "Developer Portfolio CMS",
        description: "A custom CMS for developers to easily manage and showcase their projects and skills.",
        image: "https://placehold.co/600x400.png",
        tags: ["Next.js", "GraphQL", "PostgreSQL"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageHint: "content management"
    },
    {
        title: "Custom Shopify Theme",
        description: "A bespoke, performance-optimized Shopify theme designed for a high-volume fashion retailer.",
        image: "https://placehold.co/600x400.png",
        tags: ["Shopify", "Liquid", "JavaScript"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageHint: "fashion website"
    }
];

export function ProjectsSection() {
    return (
        <Section id="projects">
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <H2>
                    My <GradientText>Projects</GradientText>
                </H2>
                <p className="max-w-2xl text-muted-foreground">
                    A selection of projects that demonstrate my skills in full stack development and creating impactful web solutions.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project) => (
                    <Card key={project.title} className="overflow-hidden flex flex-col group transition-shadow hover:shadow-xl dark:hover:shadow-primary/20">
                        <div className="overflow-hidden">
                             <Image
                                src={project.image}
                                alt={project.title}
                                width={600}
                                height={400}
                                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                                data-ai-hint={project.imageHint}
                            />
                        </div>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
                            <CardDescription>{project.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-4">
                            <Button asChild variant="outline">
                                <Link href={project.githubUrl} target="_blank">
                                    <Github />
                                    GitHub
                                </Link>
                            </Button>
                            <Button asChild>
                                <Link href={project.liveUrl} target="_blank">
                                    <ExternalLink />
                                    Live Demo
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
