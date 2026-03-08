import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  return (
    <>
      {/* ABOUT US */}
      <section id="about" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-8">About Us</h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-lg text-muted-foreground">
                EcoCulture 360 Initiative is a youth-led, community-driven organization devoted to closing the climate literacy gap through climate education, climate storytelling, and sustainable community development action. We believe that a well-informed society is key to solving the climate crisis, and we are committed to ensuring that no one is left behind in understanding what&apos;s at stake.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                We operate at the intersection of Climate Education, Climate Policy, Eco-conscious living, and Environmental Advocacy, thereby empowering individuals, especially young people and underserved communities, to take action for a greener, healthier, and more sustainable world.
              </p>
              <ul className="mt-8 space-y-6">
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-accent-foreground mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-headline">OUR MISSION</h3>
                    <p className="text-muted-foreground">To close the climate literacy gap through accessible learning, compelling climate storytelling, policy advocacy, and sustainable initiatives in building a society that understands the climate crisis and acts to solve it.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-accent-foreground mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-headline">OUR VISION</h3>
                    <p className="text-muted-foreground">A world where climate literacy is universal, and every community takes ownership of its environmental impact through knowledge, action, and innovation.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="flex justify-center">
              <Card className="w-full max-w-md transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-center font-headline text-2xl">OUR DRIVE</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground italic text-lg">
                    More than creating awareness, we are building a movement where eco-living is not a trend but a way of life, with societies becoming eco-cultured.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTIVE SUMMARY */}
      <section id="executive-summary" className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-8">Executive Summary</h2>
          <p className="text-lg text-muted-foreground mb-4">
            Climate change is not only an environmental challenge; it is a knowledge challenge. Across communities, especially among young people and underserved populations, limited access to clear, relatable climate information continues to widen the gap between awareness and action. Addressing the climate crisis, therefore, requires more than solutions; it requires understanding, inclusion, and participation at every level of society.
          </p>
          <p className="text-lg text-muted-foreground mb-4">
            EcoCulture 360 Initiative exists to close this climate literacy gap. As a youth-led, community-driven organization, we work to democratize climate knowledge through education, storytelling, and sustainable community development initiatives that are locally relevant and globally informed. We recognize that people are more likely to protect what they understand, and our work is grounded in making climate issues accessible, practical, and actionable.
          </p>
          <p className="text-lg text-muted-foreground mb-4">
            Operating at the intersection of climate education, climate policy engagement, eco-conscious living, and environmental advocacy, EcoCulture 360 empowers individuals and communities to move from passive awareness to informed action. Our approach emphasizes grassroots engagement, youth leadership, and culturally grounded communication as critical tools for driving long-term environmental stewardship.
          </p>
          <p className="text-lg text-muted-foreground">
            Through participatory learning, strategic advocacy, and community-focused programs, EcoCulture 360 Initiative seeks to nurture an ecocultured society, one that is equipped with the knowledge and skills needed to contribute meaningfully to climate solutions and sustainable development, ensuring that no one is left behind in the transition to a greener and more resilient future.
          </p>
        </div>
      </section>
    </>
  );
}
