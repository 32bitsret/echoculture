import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center text-center text-primary-foreground">
      <Image
        src="https://placehold.co/1600x900.png"
        alt="Youth volunteers planting trees in a sunny field"
        data-ai-hint="youth climate action"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>
          A Full Circle for a Healthier Planet
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.5)'}}>
          We are a youth-led movement closing the climate literacy gap through storytelling, education, and sustainable community action.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
            <Link href="#get-involved">Join the Movement <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground/10 backdrop-blur-sm">
            <Link href="#projects">Explore Our Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
