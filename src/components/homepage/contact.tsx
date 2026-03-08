import { Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Contact</h2>
        <p className="text-lg text-muted-foreground mb-2">Do you want to reach us?</p>
        <p className="text-lg text-muted-foreground mb-8">You can reach us through any of the contact details here:</p>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-primary flex-shrink-0" />
            <p className="text-lg">Have a question? Call us - <span className="font-semibold">+2348068745820</span></p>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-primary flex-shrink-0" />
            <p className="text-lg">
              Email-{' '}
              <Link href="mailto:ecoculture360initiative@gmail.com" className="text-primary hover:underline font-semibold">
                ecoculture360initiative@gmail.com
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
