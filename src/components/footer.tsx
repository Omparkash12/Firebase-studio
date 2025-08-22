"use client"

import Link from "next/link"
import { Github, Linkedin, Twitter, Facebook, Youtube } from "lucide-react"

const footerLinks = {
  product: [
    { label: "Features", href: "#" },
    { label: "Security", href: "#" },
    { label: "Business", href: "#" },
    { label: "Case studies", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Resources", href: "#" },
  ],
  explore: [
    { label: "Developer", href: "#" },
    { label: "API", href: "#" },
    { label: "Partners", href: "#" },
    { label: "Atom", href: "#" },
    { label: "Electron", href: "#" },
    { label: "GitHub Desktop", href: "#" },
  ],
  support: [
    { label: "Help", href: "#" },
    { label: "Community", href: "#" },
    { label: "Forum", href: "#" },
    { label: "Training", href: "#" },
    { label: "Status", href: "#" },
    { label: "Contact GitHub", href: "#" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/#blog" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Shop", href: "#" },
  ],
}

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com" },
  { icon: Facebook, href: "https://facebook.com" },
  { icon: Youtube, href: "https://youtube.com" },
  { icon: Linkedin, href: "https://linkedin.com" },
  { icon: Github, href: "https://github.com" },
]

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Github className="h-8 w-8 text-foreground" />
              <span className="font-bold font-headline text-lg">GitHub</span>
            </Link>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>&copy; {new Date().getFullYear()} GitHub, Inc.</span>
                <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
                <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            </div>
            <div className="flex items-center gap-4">
                {socialLinks.map((link, index) => (
                    <Link href={link.href} key={index} target="_blank" rel="noreferrer noopener" className="text-muted-foreground hover:text-primary transition-colors">
                        <link.icon className="h-5 w-5" />
                        <span className="sr-only">{link.icon.displayName}</span>
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </footer>
  )
}
