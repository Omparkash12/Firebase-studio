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
import { cn } from "@/lib/utils";

const skills = [
    { name: "HTML", level: 95, icon: IconHtml5, color: "text-orange-500", progressColor: "bg-orange-500", shadowColor: "dark:hover:shadow-orange-500/20" },
    { name: "CSS", level: 90, icon: IconCss3, color: "text-blue-500", progressColor: "bg-blue-500", shadowColor: "dark:hover:shadow-blue-500/20" },
    { name: "JavaScript", level: 90, icon: IconJavascript, color: "text-yellow-500", progressColor: "bg-yellow-500", shadowColor: "dark:hover:shadow-yellow-500/20" },
    { name: "React.js", level: 95, icon: IconReact, color: "text-sky-500", progressColor: "bg-sky-500", shadowColor: "dark:hover:shadow-sky-500/20" },
    { name: "Next.js", level: 85, icon: IconNextjs, color: "text-neutral-500", progressColor: "bg-neutral-500", shadowColor: "dark:hover:shadow-neutral-500/20" },
    { name: "Node.js", level: 80, icon: IconNodejs, color: "text-green-500", progressColor: "bg-green-500", shadowColor: "dark:hover:shadow-green-500/20" },
    { name: "Shopify Dev", level: 90, icon: IconShopify, color: "text-emerald-500", progressColor: "bg-emerald-500", shadowColor: "dark:hover:shadow-emerald-500/20" },
    { name: "PostgreSQL", level: 75, icon: IconPostgresql, color: "text-indigo-500", progressColor: "bg-indigo-500", shadowColor: "dark:hover:shadow-indigo-500/20" },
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
                        <Card key={skill.name} className={cn("p-4 flex flex-col items-center gap-2 transition-transform hover:scale-105 hover:shadow-lg", skill.shadowColor)}>
                           <skill.icon className={cn("w-10 h-10", skill.color)} />
                           <p className="font-semibold font-headline">{skill.name}</p>
                           <Progress value={skill.level} className="w-full h-2" indicatorClassName={skill.progressColor} />
                        </Card>
                    ))}
                </div>
            </motion.div>
        </Section>
    )
}
