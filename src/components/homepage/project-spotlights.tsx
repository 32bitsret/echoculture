import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProjectSpotlights() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Project Spotlights</h2>
          <p className="mt-2 text-lg text-muted-foreground">See our ideas in action. Real projects, real impact.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="overflow-hidden shadow-lg flex flex-col">
            <Image
              src="/tree/eco-culture-360-tree1.jpg"
              alt="People planting trees"
              data-ai-hint="tree planting community"
              width={600}
              height={400}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 flex flex-col flex-grow">
              <CardTitle className="font-headline text-2xl mb-2">27 Trees for 27 Years</CardTitle>
              <p className="text-muted-foreground mb-4 flex-grow">A legacy project celebrating community milestones with a gift to the future. We've planted thousands of indigenous trees, restoring local ecosystems and creating green spaces for generations to come.</p>
              <Button asChild variant="link" className="p-0 h-auto self-start text-primary">
                <Link href="/blog/27-trees-for-27-years">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </Card>
          <Card className="overflow-hidden shadow-lg flex flex-col">
            <Image
              src="/plastic/eco-culture-initiative-against-plastic.jpg"
              alt="Volunteers cleaning a beach"
              data-ai-hint="beach cleanup volunteer"
              width={600}
              height={400}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 flex flex-col flex-grow">
              <CardTitle className="font-headline text-2xl mb-2">Race Against Plastic Waste</CardTitle>
              <p className="text-muted-foreground mb-4 flex-grow">Our annual campaign mobilizes communities to combat plastic pollution through cleanups, workshops, and policy advocacy. This initiative has removed tons of plastic from our environment.</p>
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Full Report
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
