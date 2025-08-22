import { Section } from "@/components/section-wrapper";
import { H1, H2, GradientText } from "@/components/headings";
import { DevelopmentLifecycleSection } from "@/components/sections/lifecycle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatsSection } from "@/components/sections/stats";


export default function AboutPage() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <Section id="about-hero" className="text-center animation-fade-in">
        <div className="flex flex-col gap-6 items-center">
            <Avatar className="w-40 h-40 border-4 border-primary/20 shadow-lg">
                <AvatarImage src="https://images.unsplash.com/photo-1579482126021-c29415de6eea?q=80&w=800&auto=format&fit=crop" alt="Om Parkash" data-ai-hint="professional portrait" />
                <AvatarFallback>OP</AvatarFallback>
            </Avatar>
            <H1>
                About <GradientText>Me</GradientText>
            </H1>
            <p className="max-w-3xl text-lg text-muted-foreground">
                I am a passionate Full Stack Developer with a knack for building beautiful, functional, and scalable web applications. Here's a little more about my journey and my process.
            </p>
        </div>
      </Section>
      <StatsSection />
      <DevelopmentLifecycleSection />
    </div>
  );
}
