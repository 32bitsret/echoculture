
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { blogPosts, BlogPost } from '@/lib/blog-data';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

async function getPostFromSlug(slug: string): Promise<BlogPost | undefined> {
  return blogPosts.find((post) => post.slug === slug);
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostFromSlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="flex-1 py-12 md:py-20">
      <article className="container mx-auto px-4 md:px-6 max-w-4xl">
        <header className="mb-8 md:mb-12 text-center">
          <Badge variant="outline" className="mb-4 text-primary border-primary">{post.category}</Badge>
          <h1 className="text-3xl md:text-5xl font-bold font-headline leading-tight">
            {post.title}
          </h1>
          <div className="mt-6 flex items-center justify-center gap-4 text-muted-foreground">
             <Avatar>
               <AvatarImage src={`/founder/eco-culture-360-founder.jpg`} alt={post.author} />
               <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
             </Avatar>
            <div>
              <span>By {post.author}</span>
              <span className="mx-2">&middot;</span>
              <time dateTime={new Date(post.date).toISOString()}>{post.date}</time>
            </div>
          </div>
        </header>

        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg mb-8 md:mb-12">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div
          className="prose prose-lg dark:prose-invert max-w-none mx-auto space-y-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </main>
  );
}
