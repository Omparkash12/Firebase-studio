"use client"

import { motion } from "framer-motion";
import { Section } from "@/components/section-wrapper";
import { H2, GradientText } from "@/components/headings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
    IconHtml5,
    IconCss3,
    IconJavascript,
    IconReact,
    IconNextjs,
    IconNodejs,
    IconShopify,
    IconPostgresql,
} from "@/components/icons";

const skills = [
    { name: "HTML", level: 95, icon: IconHtml5 },
    { name: "CSS", level: 90, icon: IconCss3 },
    { name: "JavaScript", level: 90, icon: IconJavascript },
    { name: "React.js", level: 95, icon: IconReact },
    { name: "Next.js", level: 85, icon: IconNextjs },
    { name: "Node.js", level: 80, icon: IconNodejs },
    { name: "Shopify Dev", level: 90, icon: IconShopify },
    { name: "PostgreSQL", level: 75, icon: IconPostgresql },
];

export function AboutSection() {
    return (
        <Section id="about">
            <motion.div 
                className="grid md:grid-cols-2 gap-12 items-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
            >
                <div className="flex flex-col gap-4">
                    <H2>
                        About <GradientText>Me</GradientText>
                    </H2>
                    <p className="text-muted-foreground leading-relaxed">
                        I&apos;m a dedicated Full Stack Developer with a solid 4-year track record of building and maintaining robust web applications. My expertise spans from crafting pixel-perfect frontends with React and Next.js to engineering powerful backends with Node.js and managing databases with PostgreSQL.
                        <br /><br />
                        I thrive in collaborative environments and am passionate about turning complex problems into elegant, user-centric solutions. I also have deep experience in the Shopify ecosystem, developing custom themes and applications that drive e-commerce success.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {skills.map((skill) => (
                        <Card key={skill.name} className="p-4 flex flex-col items-center gap-2 transition-transform hover:scale-105 hover:shadow-lg dark:hover:shadow-primary/20">
                           <skill.icon className="w-10 h-10 text-primary" />
                           <p className="font-semibold font-headline">{skill.name}</p>
                           <Progress value={skill.level} className="w-full h-2" />
                        </Card>
                    ))}
                </div>
            </motion.div>
        </Section>
    )
}
