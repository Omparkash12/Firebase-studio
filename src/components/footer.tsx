
"use client"

import Link from "next/link"
import { Code, Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/#projects" },
    { label: "Blog", href: "/#blog" },
    { label: "Contact", href: "/#contact" },
]

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com" },
  { icon: Linkedin, href: "https://linkedin.com" },
  { icon: Github, href: "https://github.com" },
]

const contactDetails = [
    { icon: Mail, text: "info@omparkash.dev" },
    { icon: Phone, text: "+1 234 567 890" },
    { icon: MapPin, text: "San Francisco, CA" },
]

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Code className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-lg">OmParkash.dev</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
                Full Stack Developer crafting digital experiences.
            </p>
            <div className="flex items-center gap-4">
                {socialLinks.map((link, index) => (
                    <Link href={link.href} key={index} target="_blank" rel="noreferrer noopener" className="text-muted-foreground hover:text-primary transition-colors">
                        <link.icon className="h-5 w-5" />
                        <span className="sr-only">{link.icon.displayName}</span>
                    </Link>
                ))}
            </div>
          </div>
          <div className="md:col-start-3">
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Get In Touch</h3>
            <ul className="space-y-2">
              {contactDetails.map(detail => (
                <li key={detail.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <detail.icon className="h-4 w-4 text-primary" />
                    <span>{detail.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>&copy; {new Date().getFullYear()} Om Parkash. All rights reserved.</span>
            </div>
        </div>
      </div>
    </footer>
  )
}
