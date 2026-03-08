import Image from 'next/image';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

function PhotoGrid({ photos }: { photos: { src: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-6">
      {photos.map((photo, i) => (
        <div key={i} className="relative aspect-square overflow-hidden rounded-lg">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </div>
      ))}
    </div>
  );
}

export default function ProjectSpotlights() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Project Spotlights</h2>
        </div>

        {/* CLIMATE EDUCATION PROGRAM */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-headline text-primary mb-6 border-b pb-2">Climate Education Program</h3>

          <Card className="overflow-hidden shadow-lg mb-8">
            <div className="p-6 md:p-8">
              <CardTitle className="font-headline text-2xl mb-4 underline">Student4Climate Literacy Project</CardTitle>

              <PhotoGrid photos={[
                { src: '/student4climate/IMG_4476.jpg', alt: 'Students with Student4Climate Project banner' },
                { src: '/student4climate/student4climate-social-1.jpg', alt: 'Climate literacy session presenter' },
                { src: '/student4climate/IMG_4458.jpg', alt: 'Students attending climate literacy session' },
                { src: '/student4climate/IMG_4460.jpg', alt: 'Student4Climate engagement' },
                { src: '/student4climate/IMG_4481.jpg', alt: 'Student4Climate activity' },
                { src: '/student4climate/IMG_4485.jpg', alt: 'Student4Climate session' },
              ]} />

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Objectives</h4>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>To raise students&apos; awareness of climate change, its impacts, and their role in mitigating it.</li>
                  <li>To promote practical recycling habits and responsible waste management within school environments.</li>
                  <li>To encourage climate-conscious behavior among young people through participatory and engaging learning methods.</li>
                </ol>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Key Activities</h4>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>Climate Literacy Sessions: Engaging presentations and discussions on climate change, environmental protection, and sustainability.</li>
                  <li>Recycling Demonstrations: Hands-on training on sorting, recycling, and upcycling waste, led by experts such as TrashMonger.</li>
                  <li>Student Climate Debates Forum: Formation of a climate debate forum for schools that benefited from the student4climate literacy initiative to engage with themselves in a debate, thereby strengthening climate knowledge.</li>
                </ol>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Project Brief</h4>
                <p className="text-muted-foreground mb-3">The Student4Climate Literacy Project is a one-year, school-based climate education initiative designed to strengthen climate awareness and environmental responsibility among secondary school students within the Federal Capital Territory (FCT), Abuja. The project officially commenced in October 2025 and is currently being implemented across selected schools.</p>
                <p className="text-muted-foreground mb-3">Through structured school visits, EcoCulture 360 Initiative engages students using interactive, age-appropriate, and locally relevant learning approaches. Climate educators, trained volunteers, and partner organizations facilitate sessions focused on climate change science, environmental conservation, waste reduction, and recycling practices. Students are guided to understand the causes and impacts of climate change, explore adaptation and mitigation strategies, and recognize the role of responsible consumption in building a sustainable future.</p>
                <p className="text-muted-foreground mb-3">Each engagement includes hands-on recycling demonstrations, creative upcycling activities, and student-led conversations around environmental challenges within their communities.</p>
                <p className="text-muted-foreground mb-3">By linking theory with practice, the project moves beyond awareness to action, empowering students to become informed climate advocates within their schools, homes, and neighborhoods.</p>
                <p className="text-muted-foreground">The Student4Climate Literacy Project is designed to cultivate a generation of climate-literate students, young ecoculturers, equipped to influence positive environmental behavior and long-term sustainability outcomes.</p>
              </div>

              <div className="bg-secondary rounded-lg p-6 mb-6">
                <h4 className="font-bold text-lg mb-3">Student4Climate Literacy Project × Gopherwood Montessori Academy, Bwari (October 2025)</h4>
                <p className="text-muted-foreground mb-3">In October 2025, EcoCulture 360 Initiative conducted a climate education engagement at Gopherwood Montessori Academy, Bwari, Abuja, as part of the ongoing Student4Climate Literacy Project. The session reached over 130 students through interactive and participatory climate learning activities.</p>
                <p className="text-muted-foreground mb-3">Students were introduced to foundational environmental and climate concepts, including the causes and impacts of climate change, the importance of environmental conservation, responsible waste practices, and the critical role young people play in driving sustainable action. The engagement encouraged open discussions, questions, and reflections on how everyday choices affect the environment.</p>
                <p className="text-muted-foreground">At the conclusion of the session, students collectively pledged to become climate actors, committing to apply the knowledge gained within their school environment, homes, and wider communities. This engagement demonstrates EcoCulture 360&apos;s commitment to delivering practical, school-centered climate education that empowers young people to take ownership of climate action.</p>
              </div>

              <div>
                <p className="font-bold mb-1">LINK TO MEDIA FILES-</p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link href="https://drive.google.com/drive/folders/1klBEtkWLyrju23FoO7kLVuLUzksOmRmd?usp=sharing" target="_blank" rel="noopener noreferrer">
                    https://drive.google.com/drive/folders/1klBEtkWLyrju23FoO7kLVuLUzksOmRmd?usp=sharing
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* TREE PLANTING INTERVENTION PROGRAM */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-headline text-primary mb-6 border-b pb-2">Tree Planting Intervention Program</h3>

          <Card className="overflow-hidden shadow-lg mb-8">
            <div className="p-6 md:p-8">
              <CardTitle className="font-headline text-2xl mb-4 underline">Founder&apos;s Birthday Tree Planting Project</CardTitle>

              <PhotoGrid photos={[
                { src: '/founder-trees/IMG_7191.jpg', alt: 'EcoCulture member and children planting a tree' },
                { src: '/founder-trees/IMG_7126.jpg', alt: 'Children planting trees' },
                { src: '/founder-trees/IMG_7164.jpg', alt: 'Community members with tree saplings' },
                { src: '/founder-trees/IMG_7110.jpg', alt: 'Tree planting activity' },
                { src: '/founder-trees/IMG_7161.jpg', alt: 'Founder tree planting' },
                { src: '/founder-trees/IMG_7177.jpg', alt: 'Community tree planting event' },
              ]} />

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Brief</h4>
                <p className="text-muted-foreground mb-3">The Founder&apos;s Birthday Tree Planting Project is a symbolic, action-driven initiative that marks the founder&apos;s birthday through tree planting, as a commitment to environmental stewardship and climate responsibility. The project began in 2025, when the founder planted 27 trees to commemorate her 27th birthday, using the moment as an opportunity to turn personal celebration into collective climate action.</p>
                <p className="text-muted-foreground mb-3">Designed as an annual tradition, the initiative reflects the belief that individual milestones can be leveraged to create lasting environmental impact. Each year, trees are planted to celebrate growth, not only in her age, but in responsibility to the planet, while raising awareness on the role of trees in climate mitigation, ecosystem restoration, and community well-being.</p>
                <p className="text-muted-foreground">This project serves as both a personal commitment and a public call to action, encouraging individuals to align life milestones with meaningful contributions to environmental sustainability.</p>
              </div>

              <div>
                <p className="font-bold mb-1">LINK TO MEDIA FILES-</p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link href="https://drive.google.com/drive/folders/1aYftbrw5gPz3ZwUZj0Re16EMtxJ5kHOx?usp=sharing" target="_blank" rel="noopener noreferrer">
                    https://drive.google.com/drive/folders/1aYftbrw5gPz3ZwUZj0Re16EMtxJ5kHOx?usp=sharing
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden shadow-lg mb-8">
            <div className="p-6 md:p-8">
              <CardTitle className="font-headline text-2xl mb-4">Community Tree Planting Program</CardTitle>

              <PhotoGrid photos={[
                { src: '/community-trees/IMG_7219.jpg', alt: 'Community members holding tree saplings' },
                { src: '/community-trees/IMG_7080.jpg', alt: 'Community tree planting' },
                { src: '/community-trees/IMG_7227.jpg', alt: 'Community tree planting activity' },
                { src: '/community-trees/IMG_7234.jpg', alt: 'Tree planting community effort' },
                { src: '/community-trees/IMG_7313.jpg', alt: 'Community tree planting program' },
                { src: '/community-trees/IMG_7314.jpg', alt: 'Tree planting initiative' },
              ]} />

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Brief</h4>
                <p className="text-muted-foreground mb-3">Building on the organization&apos;s commitment to ecosystem restoration, EcoCulture 360 Initiative is implementing a Community Tree Planting Program with a target of planting 500 trees annually across schools, public spaces, and underserved communities in Nigeria.</p>
                <p className="text-muted-foreground mb-3">The program is designed to address deforestation, land degradation, and declining green cover by promoting community-led tree planting and care. Beyond planting, the initiative emphasizes environmental education, local participation, and long-term tree survival through community ownership and awareness.</p>
                <p className="text-muted-foreground mb-3">By engaging young people, community members, and local stakeholders, the program strengthens collective responsibility for environmental protection while contributing to climate resilience, improved air quality, biodiversity conservation, and healthier living environments.</p>
                <p className="text-muted-foreground">Together, these tree planting initiatives represent EcoCulture 360&apos;s commitment to combining symbolic action with scalable impact, transforming individual inspiration into community-driven climate solutions.</p>
              </div>

              <div>
                <p className="font-bold mb-1">LINK TO MEDIA-</p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link href="https://drive.google.com/drive/folders/1rcK87T32WJuixIhxVcQYlqJptGSwfcYi?usp=sharing" target="_blank" rel="noopener noreferrer">
                    https://drive.google.com/drive/folders/1rcK87T32WJuixIhxVcQYlqJptGSwfcYi?usp=sharing
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* SUSTAINABLE WASTE MANAGEMENT PROGRAMS */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-headline text-primary mb-6 border-b pb-2">Sustainable Waste Management Programs</h3>

          <Card className="overflow-hidden shadow-lg mb-8">
            <div className="p-6 md:p-8">
              <CardTitle className="font-headline text-2xl mb-4">Bwari Youth-Led Community Clean-Up 2025</CardTitle>

              <PhotoGrid photos={[
                { src: '/bwari-cleanup/bwari-cleanup-4.jpg', alt: 'Bwari Youth Clean-Up group photo at ESU Sa-Bwaya Palace' },
                { src: '/bwari-cleanup/bwari-cleanup-2.jpg', alt: 'Volunteers cleaning up waste in the community' },
                { src: '/bwari-cleanup/bwari-cleanup-1.jpg', alt: 'Volunteer with World Clean Up Day sign' },
                { src: '/bwari-cleanup/bwari-cleanup-3.jpg', alt: 'Community clean-up activity' },
                { src: '/bwari-cleanup/bwari-cleanup-5.jpg', alt: 'Youth-led clean-up effort' },
                { src: '/bwari-cleanup/bwari-cleanup-6.jpg', alt: 'Bwari community clean-up' },
              ]} />

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Brief</h4>
                <p className="text-muted-foreground mb-3">The Bwari Youth-Led Community Clean-Up marked the first community-wide, youth-driven environmental clean-up initiative in Bwari, organized to commemorate World Clean-Up Day on 20 September. The project was led by EcoCulture 360 Initiative, in partnership with the Bwari Youth Development Association and the Acheajebwa Youth Association.</p>
                <p className="text-muted-foreground mb-3">The clean-up aimed to promote environmental cleanliness while fostering a culture of sustainability and responsible waste management within the community. By placing young people at the center of action, the initiative demonstrated the power of youth leadership in driving practical solutions to local environmental challenges.</p>
                <p className="text-muted-foreground mb-3">A total of 23 indigenous Bwari youths were mobilized for the first edition of the clean-up exercise. Participants actively engaged in community sanitation activities while reinforcing messages around proper waste disposal, shared responsibility, and environmental stewardship.</p>
                <p className="text-muted-foreground">This project represents a foundational step toward sustained, youth-led environmental action in Bwari and reflects EcoCulture 360&apos;s commitment to community-based solutions.</p>
              </div>

              <div>
                <p className="font-bold mb-1">Link to Pictures-</p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link href="https://drive.google.com/drive/folders/1FrwtPQ5cussZfKdTu7cLmN5p05c4npvX?usp=sharing" target="_blank" rel="noopener noreferrer">
                    https://drive.google.com/drive/folders/1FrwtPQ5cussZfKdTu7cLmN5p05c4npvX?usp=sharing
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden shadow-lg mb-8">
            <Image
              src="/plastic/eco-culture-initiative-against-plastic.jpg"
              alt="Race Against Plastic Waste Campaign"
              width={1200}
              height={400}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 md:p-8">
              <CardTitle className="font-headline text-2xl mb-1">Race Against Plastic Waste Campaign</CardTitle>
              <p className="text-sm text-muted-foreground italic mb-4">(Partnership Project)</p>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Brief</h4>
                <p className="text-muted-foreground mb-3">The Race Against Plastic Waste Campaign is a collaborative environmental initiative aimed at tackling plastic pollution through advocacy, education, and community-led action. EcoCulture 360 Initiative participated in the campaign in collaboration with Pathshakers Africa and other climate-focused organizations committed to promoting sustainable waste practices.</p>
                <p className="text-muted-foreground mb-3">As part of the partnership, EcoCulture 360 Initiative supported volunteer mobilization and strengthened campaign outreach by amplifying key messages around responsible plastic use, proper waste disposal, circular economy principles, and eco-conscious living. The campaign engaged community members and young people in conversations and actions focused on reducing plastic pollution and fostering sustainable behavior change.</p>
                <p className="text-muted-foreground">Through this collaboration, EcoCulture 360 Initiative contributed to a collective effort to raise awareness on plastic pollution while reinforcing the importance of shared responsibility and community-driven solutions in addressing environmental challenges.</p>
              </div>

              <div>
                <p className="font-bold mb-1">LINK TO MEDIA-</p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link href="https://drive.google.com/drive/folders/1qHupJ_AOmnC4wXbZdfkH6jvO9hx17c93?usp=sharing" target="_blank" rel="noopener noreferrer">
                    https://drive.google.com/drive/folders/1qHupJ_AOmnC4wXbZdfkH6jvO9hx17c93?usp=sharing
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* CLIMATE/ECO-STORYTELLING PROJECTS */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-headline text-primary mb-6 border-b pb-2">Climate/ Eco-Storytelling Projects</h3>

          <Card className="overflow-hidden shadow-lg">
            <div className="p-6 md:p-8">
              <CardTitle className="font-headline text-2xl mb-4 underline">Digital Storytelling Campaign on Climate Literacy</CardTitle>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Brief</h4>
                <p className="text-muted-foreground mb-3">EcoCulture 360 Initiative&apos;s Digital Storytelling Campaign is a creative climate literacy initiative designed to build climate consciousness and nurture an eco-culture within Nigerian society. Through simplified, relatable, and locally grounded storytelling, the campaign translates complex climate and sustainability issues into content that resonates with everyday people.</p>
                <p className="text-muted-foreground mb-3">To date, EcoCulture 360 has published 12 short digital storytelling pieces focused on climate literacy and sustainable living. These stories highlight environmental challenges, everyday actions, and practical solutions, using digital media to inspire awareness, reflection, and responsible behavior.</p>
                <p className="text-muted-foreground mb-3">By centering people, culture, and lived experiences, the campaign uses storytelling as a tool to make climate conversations accessible, engaging, and actionable—especially for young people and online communities.</p>
                <p className="text-muted-foreground mb-3">Click the link to explore and watch our digital storytelling content on climate literacy and sustainability.</p>
              </div>

              <div>
                <p className="font-bold mb-1">LINK TO MEDIA-</p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link href="https://drive.google.com/drive/folders/15HZj7-xvy74eXTGCT0IQ9jVaY4j_ceD4?usp=sharing" target="_blank" rel="noopener noreferrer">
                    https://drive.google.com/drive/folders/15HZj7-xvy74eXTGCT0IQ9jVaY4j_ceD4?usp=sharing
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
