
import { H1, GradientText } from "@/components/headings";
import { Section } from "@/components/section-wrapper";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

// This is a temporary data store. In a real application, you'd fetch this from a CMS or database.
const posts = [
    {
        slug: "the-rise-of-server-side-components",
        title: "The Rise of Server-Side Components",
        description: "Exploring the benefits of Next.js 14 and how server-side components are changing the game for web development. This is some more detailed content about the rise of server-side components. It would be much longer in a real blog post.",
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
        description: "A deep dive into advanced state management techniques using Zustand and Jotai for cleaner, more maintainable code. This is some more detailed content about mastering state management. It would be much longer in a real blog post.",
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
        description: "Practical tips and tricks to boost your Shopify store's performance and improve conversion rates. This is some more detailed content about optimizing Shopify stores. It would be much longer in a real blog post.",
        image: "https://images.unsplash.com/photo-1561715276-a2d02e249062?q=80&w=2070&auto=format&fit=crop",
        imageHint: "online shopping",
        category: "Shopify",
        author: "Om Parkash",
        authorImage: "https://images.unsplash.com/photo-1579482126021-c29415de6eea?q=80&w=800&auto=format&fit=crop",
        authorImageHint: "man portrait",
        date: "July 10, 2024",
    },
];

function getPostBySlug(slug: string) {
    return posts.find(p => p.slug === slug);
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <Section className="max-w-4xl mx-auto animation-fade-in">
            <article className="space-y-8">
                <div className="space-y-4 text-center">
                    <Badge variant="secondary">{post.category}</Badge>
                    <H1 className="!text-4xl lg:!text-6xl">
                       <GradientText>{post.title}</GradientText>
                    </H1>
                    <div className="flex items-center justify-center gap-4">
                        <Avatar className="w-12 h-12 border">
                            <AvatarImage src={post.authorImage} alt={post.author} data-ai-hint={post.authorImageHint} />
                            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{post.author}</p>
                            <p className="text-sm text-muted-foreground">{post.date}</p>
                        </div>
                    </div>
                </div>

                <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg">
                    <Image
                        src={post.image}
                        alt={post.title}
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-500 hover:scale-105"
                        data-ai-hint={post.imageHint}
                    />
                </div>

                <div className="prose dark:prose-invert max-w-none text-lg text-muted-foreground leading-relaxed">
                    <p>{post.description}</p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. 
                    </p>
                     <p>
                        Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet.
                    </p>
                </div>

                <div className="text-center mt-12">
                    <Link href="/#blog" className="text-primary hover:underline">
                        &larr; Back to Blog
                    </Link>
                </div>
            </article>
        </Section>
    );
}
