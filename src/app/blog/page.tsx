
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { blogPosts } from '@/lib/blog-data';

export default function BlogIndexPage() {
  return (
    <main className="flex-1 bg-secondary">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Stories from the Movement</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Welcome to the heart of EcoCulture 360. Here you'll find articles, photo stories, and campaign updates from the front lines of the climate movement.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.slug} className="overflow-hidden flex flex-col group shadow-lg">
              <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  data-ai-hint={post.dataAiHint}
                  width={600}
                  height={400}
                  className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <CardContent className="p-6 flex-grow flex flex-col">
                <Badge variant="outline" className="mb-2 w-fit text-primary border-primary">{post.category}</Badge>
                <CardTitle className="font-headline text-xl mb-2 flex-grow">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </CardTitle>
                <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                <Button asChild variant="link" className="p-0 h-auto self-start text-primary">
                  <Link href={`/blog/${post.slug}`}>Read More &rarr;</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
