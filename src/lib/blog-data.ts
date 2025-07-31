
import { StaticImageData } from 'next/image';

export interface BlogPost {
  slug: string;
  image: string;
  dataAiHint: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'the-garden-that-rebuilt-a-community',
    image: '/tree/eco-culture-360-tree2.jpg',
    dataAiHint: 'community garden',
    category: 'Eco Storytelling',
    title: 'The Garden That Rebuilt a Community',
    excerpt: 'How a small patch of land transformed into a thriving hub for connection and sustainability.',
    date: 'October 26, 2023',
    author: 'Rachel Fidelis',
    content: `
<p class="lead">In the heart of a bustling city, a small, neglected patch of land has been reborn. Once a forgotten lot, it now stands as a vibrant testament to the power of community and the promise of a greener future. This is the story of the Harmony Community Garden, a project that did more than just grow vegetables—it rebuilt a community.</p>

<h3 class="font-bold text-xl my-4">From Concrete to Canopy</h3>
<p>The journey began with a simple idea from local resident Maria Sanchez. "I saw this empty space every day," she recalls, "and all I could think of was what it could be." Maria, along with a handful of neighbors, secured a permit from the city and began the arduous task of transforming the compacted, debris-filled soil into fertile ground.</p>
<p>They organized weekend clean-up drives, and what started as a small group soon swelled into a neighborhood-wide effort. People brought their own tools, shared stories, and forged friendships over wheelbarrows of soil and compost. It was the first sign that this was about more than just gardening.</p>

<h3 class="font-bold text-xl my-4">A Harvest of Hope</h3>
<p>Today, Harmony Community Garden is a thriving oasis. Rows of organic vegetables provide fresh, healthy food for local families, reducing their reliance on grocery stores and lowering their carbon footprint. A dedicated section for native pollinators has attracted bees and butterflies, turning the garden into a living classroom for local schools.</p>
<p>But the most significant yield has been the renewed sense of connection among residents. The garden hosts seasonal potlucks, workshops on composting and seed-saving, and has become a safe, welcoming space for children to play and learn. "We didn't just grow food," says Ben, an early volunteer. "We grew a family."</p>
<p>The Garden That Rebuilt a Community is a powerful reminder that sustainable action, no matter how small, can create ripples of positive change that nourish both the planet and the soul.</p>
`
  },
  {
    slug: 'trash-to-treasure-the-art-of-upcycling',
    image: '/plastic/eco-culture-initiative-against-plastic.jpg',
    dataAiHint: 'recycled art',
    category: 'Waste Management',
    title: 'Trash to Treasure: The Art of Upcycling',
    excerpt: 'Meet the artists turning plastic waste into powerful statements about consumer culture.',
    date: 'November 15, 2023',
    author: 'Rachel Fidelis',
    content: `
<p class="lead">In a world grappling with the crisis of plastic pollution, a new generation of creators is fighting back with an unexpected weapon: art. Our "Trash to Treasure" initiative spotlights artists who are transforming discarded plastic into breathtaking works that challenge our perception of waste and consumption.</p>

<h3 class="font-bold text-xl my-4">Sculptures from the Shoreline</h3>
<p>At the forefront of this movement is Elena, a sculptor who collects plastic waste from local beaches. Her studio is a kaleidoscope of bottle caps, broken toys, and tangled fishing nets. From these unlikely materials, she creates stunning, intricate sculptures of marine life—turtles, dolphins, and seabirds—all woven from the very plastic that threatens their existence.</p>
<p>"Each piece is a memorial," Elena explains. "It's a way to confront people with the reality of our throwaway culture. When they see the beauty, they also have to see the tragedy embedded within it." Her work has been featured in galleries city-wide, sparking conversations and inspiring action.</p>

<h3 class="font-bold text-xl my-4">Fashion with a Conscience</h3>
<p>The initiative also supports designers like Leo, who is pioneering upcycled fashion. He melts, shreds, and weaves plastic bags and packaging into durable, vibrant textiles. His collection of jackets and accessories is not only stylish but also carries a powerful message.</p>
<p>"Fashion is one of the world's biggest polluters," Leo states. "I want to show that we can create beautiful things without creating more waste. This isn't just recycled clothing; it's a statement of intent."</p>
<p>Through the "Trash to Treasure" project, these artists and designers are proving that waste is a failure of imagination. They are transforming the symbols of our environmental crisis into beacons of hope and innovation, one masterpiece at a time.</p>
`
  },
  {
    slug: 'a-new-generation-of-climate-leaders',
    image: '/founder/eco-culture-360-founder.jpg',
    dataAiHint: 'youth activist protest',
    category: 'Youth Engagement',
    title: 'A New Generation of Climate Leaders Speaks Out',
    excerpt: 'Insights from our latest youth summit on the future of climate activism.',
    date: 'December 5, 2023',
    author: 'Rachel Fidelis',
    content: `
<p class="lead">The energy was electric. Over two hundred young leaders from across the region gathered for our annual Youth Climate Summit, a day dedicated to amplifying the voices of those who will inherit our planet. As the founder of EcoCulture 360, I was filled with an overwhelming sense of hope watching these passionate, articulate, and determined individuals take the stage.</p>

<h3 class="font-bold text-xl my-4">Beyond Protests: A Call for Systemic Change</h3>
<p>This year's summit marked a significant shift in the conversation. While the urgency and passion of climate strikes remain a powerful tool, the focus has expanded. These young leaders are no longer just demanding action; they are designing it.</p>
<p>Breakout sessions buzzed with discussions on policy-making, circular economies, and sustainable entrepreneurship. A 17-year-old coder presented an app to track local air quality. A team of high school students shared their business plan for a zero-waste grocery delivery service. They are moving beyond awareness and into the realm of solutions.</p>

<h3 class="font-bold text-xl my-4">Our Commitment to Amplifying Their Voices</h3>
<p>"We are not just the future; we are the present," declared Aisha, a 19-year-old panelist, to a standing ovation. Her words capture the spirit of this new generation. They are not waiting for permission to lead. They are building alliances, educating their peers, and holding decision-makers accountable.</p>
<p>Our role at EcoCulture 360 is to provide the platform, the resources, and the mentorship they need to succeed. The summit was a powerful reminder that the climate movement is in incredibly capable hands. The future is not just something to be feared; it is something to be built, and these young leaders are the architects.</p>
`
  },
];
