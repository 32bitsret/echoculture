import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Leaf, Recycle, Users, Camera, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const areas = [
  { icon: BookOpen, title: 'Climate Education', description: 'Bridging the gap in climate literacy with accessible resources.' },
  { icon: Leaf, title: 'Sustainable Practices', description: 'Promoting eco-friendly products and daily habits.' },
  { icon: Recycle, title: 'Waste Management', description: 'Innovating solutions for community-level waste reduction.' },
  { icon: Users, title: 'Youth Engagement', description: 'Empowering the next generation of climate leaders.' },
  { icon: Camera, title: 'Eco Storytelling', description: 'Sharing powerful narratives that inspire environmental action.' },
  { icon: ArrowRight, title: 'Explore More', description: 'Our work is always expanding to meet new challenges.' },
];

export default function FocusAreas() {
  return (
    <section id="focus" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Focus Areas</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            We tackle the climate crisis from multiple angles, creating a full circle of impact.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <Link href="#" key={index} className="group">
              <Card className="h-full transform hover:-translate-y-2 transition-transform duration-300 hover:shadow-xl hover:border-primary">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <area.icon className="h-8 w-8 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="font-headline text-xl mb-2">{area.title}</CardTitle>
                  <p className="text-muted-foreground">{area.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
