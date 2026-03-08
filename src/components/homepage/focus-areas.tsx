import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Leaf, Recycle, Camera, Users } from 'lucide-react';

const areas = [
  {
    icon: BookOpen,
    title: '1. Climate Education Programs',
    description: `Climate change remains widely misunderstood, especially among young people and underserved communities, where access to accurate, simplified, and locally relevant climate information is limited. This knowledge gap weakens public participation in climate action and slows down collective responses to environmental challenges.

EcoCulture 360 Initiative addresses this gap by delivering inclusive climate education through schools, community learning spaces, digital platforms, and grassroots workshops. Our programs simplify complex climate concepts, connect global climate issues to everyday realities, and equip participants with practical knowledge to make climate-smart decisions. Through interactive learning, storytelling, and community-based teaching methods, we are building climate-literate individuals who understand what is at stake and how to act.`,
  },
  {
    icon: Leaf,
    title: '2. Tree Planting Intervention Programs',
    description: `Deforestation, land degradation, and rapid urbanization continue to reduce green cover and increase climate vulnerability in many communities. The loss of trees not only accelerates climate change but also affects biodiversity, air quality, food systems, and livelihoods.

Our tree planting interventions focus on ecosystem restoration and long-term environmental resilience. EcoCulture 360 works with schools, youth groups, and local communities to plant and nurture trees in public spaces, learning institutions, and degraded environments. Beyond planting, we emphasize tree care education, community ownership, and awareness on the role of trees in climate mitigation, ensuring that tree planting becomes a sustainable practice rather than a one-off activity in the community.`,
  },
  {
    icon: Recycle,
    title: '3. Sustainable Waste Management Programs',
    description: `Poor waste management practices remain a major environmental and public health challenge, contributing to pollution, flooding, greenhouse gas emissions, and ecosystem degradation. In many communities, waste is poorly sorted, improperly disposed of, or entirely unmanaged due to limited awareness and infrastructure.

EcoCulture 360 Initiative promotes sustainable waste management through education, behavior change campaigns, and community-driven solutions. Our programs encourage waste reduction, recycling, reuse, and responsible disposal practices, while also introducing simple, practical systems that communities can adopt. By linking waste management to climate action and everyday living, we help individuals understand their role in creating cleaner, healthier, and more sustainable environments.`,
  },
  {
    icon: Camera,
    title: '4. Climate & EcoStorytelling',
    description: `Climate conversations are often dominated by technical language and data that feel distant and inaccessible to everyday people. This disconnect limits emotional engagement and reduces the urgency many people feel toward climate action.

EcoStorytelling is our creative response to this challenge. Through digital media, community narratives, visual storytelling, and youth-led content, EcoCulture 360 Initiative translates climate issues into relatable human stories. We amplify local voices, lived experiences, and grassroots solutions, using storytelling as a tool to educate, inspire, and mobilize action. By making climate stories visible and human-centered, we help people see themselves as part of the solution.`,
  },
  {
    icon: Users,
    title: '5. Youth and Community Engagement on Policy Advocacy',
    description: `Effective climate action requires inclusive policies that reflect the realities of communities most affected by environmental challenges. However, young people and grassroots communities are often excluded from policy conversations due to limited access, awareness, or capacity.

EcoCulture 360 Initiative strengthens youth and community participation in climate policy advocacy by building awareness of climate governance processes and empowering people to engage decision-makers. Through trainings, dialogues, campaigns, and collaborative platforms, we support young people and communities to understand climate policies, voice their concerns, and advocate for just, inclusive, and sustainable environmental decisions at local and national levels.`,
  },
];

export default function FocusAreas() {
  return (
    <section id="focus" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Program Areas</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {areas.map((area, index) => (
            <Card key={index} className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="p-3 bg-primary/10 rounded-full">
                  <area.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">{area.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {area.description.split('\n\n').map((para, i) => (
                  <p key={i} className="text-muted-foreground mb-3 last:mb-0">{para}</p>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
