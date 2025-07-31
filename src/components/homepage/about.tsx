import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
              Turning Eco-Consciousness into Everyday Culture
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              EcoCulture 360 is more than an organization; it's a movement driven by a simple, powerful mantra: <strong className="font-semibold text-foreground">"I am an EcoCulturer."</strong> We believe in empowering youth to lead the charge for a sustainable future.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-accent-foreground mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold font-headline">Our Mission</h3>
                  <p className="text-muted-foreground">To close the climate literacy gap through impactful storytelling, accessible education, and community-driven sustainable action.</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-accent-foreground mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold font-headline">Our Vision</h3>
                  <p className="text-muted-foreground">A world where ecological balance is deeply woven into the fabric of our diverse cultures and communities.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex justify-center">
             <Card className="w-full max-w-md transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-xl">
               <CardHeader>
                 <CardTitle className="text-center font-headline text-2xl">Our Drive</CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-center text-muted-foreground italic text-lg">
                    "We're not just creating awareness; we're building a culture. A culture of action, respect for our planet, and hope for the future, one community at a time."
                  </p>
               </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
