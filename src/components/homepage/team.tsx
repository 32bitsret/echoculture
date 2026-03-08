import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function TeamSection() {
  return (
    <section id="team" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-8">Our Team &amp; Volunteers</h2>
        <p className="text-lg text-muted-foreground mb-4">
          EcoCulture 360 Initiative is powered by a growing network of passionate volunteers, youth leaders, climate educators, creatives, and professionals who are committed to advancing climate literacy and environmental sustainability.
        </p>
        <p className="text-lg text-muted-foreground mb-8">
          The organization is led by a Founder and Coordinating Team that provides strategic direction, program oversight, and partnerships management, while volunteers form the backbone of project implementation across schools, communities, and digital platforms.
        </p>
        <div>
          <p className="font-bold mb-1">LINK TO MEDIA FILES-</p>
          <Button asChild variant="link" className="p-0 h-auto text-primary">
            <Link href="https://drive.google.com/file/d/1mUKp-XmyvZtARuhTsJ3XRSlbjO2Num-_/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              https://drive.google.com/file/d/1mUKp-XmyvZtARuhTsJ3XRSlbjO2Num-_/view?usp=sharing
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
