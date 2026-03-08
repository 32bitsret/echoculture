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

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <AboutSection />
      <FounderMessage />
      <FocusAreas />
      <ProjectSpotlights />
      <TeamSection />
      <SdgAlignment />
      <VolunteerForm />
      <DonateSection />
      <ContactSection />
      <BlogPreview />
    </main>
  );
}
