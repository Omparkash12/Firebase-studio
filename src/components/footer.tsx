"use client"

import Link from "next/link"
import { Code, Github, Linkedin, Twitter } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://github.com" },
  { icon: Linkedin, href: "https://linkedin.com" },
  { icon: Twitter, href: "https://twitter.com" },
]

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Code className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by{" "}
            <span className="font-medium font-headline">
              Om Parkash
            </span>
            . The source code is available on GitHub.
          </p>
        </div>
        <div className="flex items-center gap-4">
            {socialLinks.map((link, index) => (
                <Link href={link.href} key={index} target="_blank" rel="noreferrer noopener" className="text-muted-foreground hover:text-foreground transition-colors">
                    <link.icon className="h-5 w-5" />
                    <span className="sr-only">{link.icon.displayName}</span>
                </Link>
            ))}
        </div>
      </div>
    </footer>
  )
}
