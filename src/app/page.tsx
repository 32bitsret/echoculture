import Hero from '@/components/homepage/hero';
import AboutSection from '@/components/homepage/about';
import FounderMessage from '@/components/homepage/founder-message';
import FocusAreas from '@/components/homepage/focus-areas';
import ProjectSpotlights from '@/components/homepage/project-spotlights';
import TeamSection from '@/components/homepage/team';
import SdgAlignment from '@/components/homepage/sdg-alignment';
import VolunteerForm from '@/components/homepage/volunteer-form';
import DonateSection from '@/components/homepage/donate';
import ContactSection from '@/components/homepage/contact';
import BlogPreview from '@/components/homepage/blog-preview';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <AboutSection />
      <FounderMessage />
      <FocusAreas />
      <ProjectSpotlights />

      {/* MEDIA FILES BUTTON */}
      <section id="media" className="py-8 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Button asChild size="lg">
            <Link href="https://drive.google.com/drive/folders/1VtCEEtD4Wvj-GDPdxBO-FhA9AunEw6Xr?usp=sharing" target="_blank" rel="noopener noreferrer">
              Media Files <ExternalLink className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <TeamSection />
      <SdgAlignment />
      <VolunteerForm />
      <DonateSection />
      <ContactSection />
      <BlogPreview />
    </main>
  );
}
