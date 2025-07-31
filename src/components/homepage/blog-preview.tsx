import Image from 'next/image';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const blogPosts = [
  {
    image: '/tree/eco-culture-360-tree2.jpg',
    dataAiHint: 'community garden',
    category: 'Eco Storytelling',
    title: 'The Garden That Rebuilt a Community',
    excerpt: 'How a small patch of land transformed into a thriving hub for connection and sustainability.',
  },
  {
    image: '/plastic/eco-culture-initiative-against-plastic.jpg',
    dataAiHint: 'recycled art',
    category: 'Waste Management',
    title: 'Trash to Treasure: The Art of Upcycling',
    excerpt: 'Meet the artists turning plastic waste into powerful statements about consumer culture.',
  },
  {
    image: '/founder/eco-culture-360-founder.jpg',
    dataAiHint: 'youth activist protest',
    category: 'Youth Engagement',
    title: 'A New Generation of Climate Leaders Speaks Out',
    excerpt: 'Insights from our latest youth summit on the future of climate activism.',
  },
];

export default function BlogPreview() {
  return (
    <section id="blog" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Stories from the Movement</h2>
          <p className="mt-2 text-lg text-muted-foreground">Articles, photo stories, and campaign updates from the front lines.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.title} className="overflow-hidden flex flex-col group shadow-lg">
              <Link href="#" className="block overflow-hidden">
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
                  <Link href="#">{post.title}</Link>
                </CardTitle>
                <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                <Button asChild variant="link" className="p-0 h-auto self-start text-primary">
                  <Link href="#">Read More &rarr;</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            <Link href="#">Explore All Stories</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
