import { Target, Globe, Users, Droplets } from 'lucide-react';

const sdgs = [
  { icon: Target, title: 'SDG 13: Climate Action', description: 'Taking urgent action to combat climate change and its impacts.' },
  { icon: Globe, title: 'SDG 15: Life on Land', description: 'Protecting and restoring terrestrial ecosystems and biodiversity.' },
  { icon: Users, title: 'SDG 11: Sustainable Cities', description: 'Making communities inclusive, safe, resilient and sustainable.' },
  { icon: Droplets, title: 'SDG 6: Clean Water', description: 'Ensuring availability and sustainable management of water for all.' },
];

export default function SdgAlignment() {
  return (
    <section id="sdg" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Aligned with Global Goals</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Our work contributes directly to the UN's Sustainable Development Goals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {sdgs.map((sdg) => (
            <div key={sdg.title} className="text-center flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <sdg.icon className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-semibold font-headline text-lg">{sdg.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{sdg.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
