import Link from "next/link";
import { Section } from "@/components/section-wrapper";
import { Button } from "@/components/ui/button";
import { H1, GradientText } from "@/components/headings";
import { ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function HeroSection() {
  return (
    <Section id="hero" className="animation-fade-in">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left">
          <H1>
            Hi, I'm <GradientText>Om Parkash</GradientText>
            <br />
            Full Stack Developer
          </H1>
          <p className="max-w-md text-lg text-muted-foreground">
            A passionate developer with 4 years of experience, specializing in creating modern, responsive, and user-friendly web applications with a focus on performance and scalability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link href="#projects">
                View My Work
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Contact Me</Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
            <Avatar className="w-64 h-64 lg:w-80 lg:h-80 border-4 border-primary/20 shadow-lg">
                <AvatarImage src="https://images.unsplash.com/photo-1579482126021-c29415de6eea?q=80&w=800&auto=format&fit=crop" alt="Om Parkash" data-ai-hint="professional portrait" />
                <AvatarFallback>OP</AvatarFallback>
            </Avatar>
        </div>
      </div>
    </Section>
  );
}
