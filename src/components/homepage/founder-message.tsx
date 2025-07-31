import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export default function FounderMessage() {
  return (
    <section id="founder-message" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-1 flex justify-center">
            <Image
              src="/founder/eco-culture-360-founder.jpg"
              alt="Founder of EcoCulture 360"
              data-ai-hint="organization founder portrait"
              width={300}
              height={300}
              className="rounded-full object-cover w-[250px] h-[250px] md:w-[300px] md:h-[300px] shadow-2xl border-4 border-primary"
            />
          </div>
          <div className="md:col-span-2">
            <Card className="border-none shadow-none bg-transparent">
              <CardContent className="p-0">
                <blockquote className="text-2xl md:text-3xl font-light text-foreground italic border-l-4 border-accent pl-6">
                  <p>"We started this journey with a simple belief: that young people have the power to not just participate in the climate conversation, but to lead it. Every tree planted, every piece of plastic recycled, is a testament to that belief."</p>
                </blockquote>
                <p className="mt-6 font-bold text-lg text-primary font-headline">
                  - Rachel Fidelis, Founder of EcoCulture 360
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
