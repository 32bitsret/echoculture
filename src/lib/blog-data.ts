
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
    title: 'How a Garden in Garki is Rebuilding Community Spirit',
    excerpt: 'How a small patch of land in Abuja transformed into a thriving hub for connection and sustainability.',
    date: 'October 26, 2023',
    author: 'Rachel Fidelis',
    content: `
<p class="lead">In the heart of Abuja, a small, once-neglected patch of land in the Garki district has been reborn. Once a forgotten lot, it now stands as a vibrant testament to the power of community and the promise of a greener future. This is the story of the Garki Community Garden, a project that did more than just grow vegetables—it rebuilt a community.</p>

<h3 class="font-bold text-xl my-4">From Dust to Diversity</h3>
<p>The journey began with a simple idea from a long-time resident, Mrs. Aisha Bello. "I saw this empty space every day on my way to the market," she recalls, "and all I could think of was what it could be." Aisha, along with a handful of neighbors from her yard, secured permission from the local council and began the arduous task of transforming the compacted, dusty soil into fertile ground.</p>
<p>They organized weekend clean-up drives, and what started as a small group soon swelled into a neighborhood-wide effort. People brought their own shovels and watering cans, sharing stories and forging friendships over wheelbarrows of compost. It was the first sign that this was about more than just gardening.</p>

<h3 class="font-bold text-xl my-4">A Harvest of Hope</h3>
<p>Today, Garki Community Garden is a thriving oasis. Rows of organic ugu, tomatoes, and peppers provide fresh, healthy food for local families, reducing their reliance on crowded markets and lowering their carbon footprint. A dedicated section for native Nigerian flowers has attracted bees and butterflies, turning the garden into a living classroom for children from nearby schools.</p>
<p>But the most significant yield has been the renewed sense of connection among residents. The garden hosts seasonal meetings, workshops on composting and seed-saving, and has become a safe, welcoming space for children to play and learn. "We didn't just grow food," says Ben, an early volunteer. "We grew a family."</p>
<p>The Garki garden is a powerful reminder that sustainable action, no matter how small, can create ripples of positive change that nourish both our environment and our souls.</p>
`
  },
  {
    slug: 'trash-to-treasure-the-art-of-upcycling',
    image: '/plastic/eco-culture-initiative-against-plastic.jpg',
    dataAiHint: 'recycled art',
    category: 'Waste Management',
    title: 'Trash to Treasure: The Abuja Upcycling Movement',
    excerpt: 'Meet the artists in Abuja turning plastic waste into powerful statements about consumer culture.',
    date: 'November 15, 2023',
    author: 'Rachel Fidelis',
    content: `
<p class="lead">In a city grappling with the challenges of urban waste, a new generation of creators in Abuja is fighting back with an unexpected weapon: art. Our "Trash to Treasure" initiative spotlights artists who are transforming discarded plastic into breathtaking works that challenge our perception of waste and consumption.</p>

<h3 class="font-bold text-xl my-4">Art from the Streets</h3>
<p>At the forefront of this movement is David, a sculptor who collects plastic waste from around the city—soda bottles from Wuse Market, 'pure water' sachets, and broken electronics. His studio in Apo is a kaleidoscope of urban detritus. From these unlikely materials, he creates stunning, intricate sculptures of Nigerian wildlife and cultural symbols.</p>
<p>"Each piece is a conversation," David explains. "It's a way to confront people with the reality of our throwaway culture here in Nigeria. When they see the beauty, they also have to see the waste it came from." His work has been featured in local galleries, sparking dialogue and action.</p>

<h3 class="font-bold text-xl my-4">Fashion with a Conscience</h3>
<p>The initiative also supports designers like Chinelo, who is pioneering upcycled fashion. She melts, shreds, and weaves plastic bags and packaging into durable, vibrant Ankara-inspired textiles. Her collection of bags and accessories is not only stylish but also carries a powerful message.</p>
<p>"The fashion industry can be incredibly wasteful," Chinelo states. "I want to show that we can create beautiful things without creating more waste. This isn't just recycled material; it's a statement of our ingenuity and our commitment to a cleaner Abuja."</p>
<p>Through the "Trash to Treasure" project, these artists and designers are proving that waste is a failure of imagination. They are transforming the symbols of our environmental crisis into beacons of hope and innovation, one masterpiece at a time.</p>
`
  },
  {
    slug: 'a-new-generation-of-climate-leaders',
    image: '/founder/eco-culture-360-founder.jpg',
    dataAiHint: 'youth activist protest',
    category: 'Youth Engagement',
    title: 'A New Generation of Climate Leaders Rises in Abuja',
    excerpt: 'Insights from our latest youth summit on the future of climate activism in Nigeria.',
    date: 'December 5, 2023',
    author: 'Rachel Fidelis',
    content: `
<p class="lead">The energy was electric at the Shehu Musa Yar'Adua Centre. Over two hundred young Nigerian leaders gathered for our annual Youth Climate Summit, a day dedicated to amplifying the voices of those who will inherit our nation's environmental future. As the founder of EcoCulture 360, I was filled with an overwhelming sense of hope watching these passionate, articulate, and determined individuals take the stage.</p>

<h3 class="font-bold text-xl my-4">Beyond Petitions: A Call for Systemic Change</h3>
<p>This year's summit marked a significant shift in the conversation. While advocacy remains a powerful tool, the focus has expanded. These young leaders are no longer just demanding action on issues like desertification and oil pollution; they are designing the solutions themselves.</p>
<p>Breakout sessions buzzed with discussions on renewable energy policy for Nigeria, circular economies for Lagos, and sustainable agriculture for the North. A 17-year-old from Maitama presented an app to track illegal logging. A team of university students shared their business plan for a solar-powered charging station network. They are moving beyond awareness and into the realm of tangible, local solutions.</p>

<h3 class="font-bold text-xl my-4">Our Commitment to Amplifying Their Voices</h3>
<p>"We are not just the leaders of tomorrow; we are the problem-solvers of today," declared Aisha, a 19-year-old panelist from Asokoro, to a standing ovation. Her words capture the spirit of this new generation. They are not waiting for permission to lead. They are building alliances, educating their peers, and holding decision-makers accountable right here in Nigeria.</p>
<p>Our role at EcoCulture 360 is to provide the platform, the resources, and the mentorship they need to succeed. The summit was a powerful reminder that the climate movement in Nigeria is in incredibly capable hands. The future is not just something to be feared; it is something to be built, and these young leaders are the architects.</p>
`
  },
  {
    slug: '27-trees-for-27-years',
    image: '/tree/eco-culture-360-tree1.jpg',
    dataAiHint: 'tree planting community',
    category: 'Sustainable Practices',
    title: '27 Trees for 27 Years: A Legacy of Green in Abuja',
    excerpt: 'A legacy project celebrating community milestones with a gift to the future, planting thousands of indigenous trees across Abuja.',
    date: 'January 12, 2024',
    author: 'Rachel Fidelis',
    content: `
<p class="lead">What started as a personal birthday celebration has blossomed into a city-wide greening movement. Our flagship project, "27 Trees for 27 Years," is an ongoing commitment to planting indigenous trees across Abuja, creating a living legacy that grows alongside our communities.</p>

<h3 class="font-bold text-xl my-4">The Roots of the Idea</h3>
<p>The concept was born from a simple desire to mark a personal milestone with a meaningful gift to the planet. For my 27th birthday, I committed to planting 27 trees. The response from friends and the community was so powerful that it evolved into a core EcoCulture 360 initiative. Today, it's a movement that has seen over two thousand native trees planted, from the residential streets of Wuse II to the green belts bordering the Central Business District.</p>
<p>We partner with local communities, schools, and businesses to identify areas in need of greening. Each planting event becomes a celebration, a moment for residents to connect with their environment and each other. It’s a hands-on lesson in ecology, demonstrating the vital role trees play in cooling our city, improving air quality, and providing habitats for urban wildlife.</p>

<h3 class="font-bold text-xl my-4">More Than Just Trees</h3>
<p>Each sapling planted is a promise to the future. We prioritize indigenous species like the Neem and Gmelina trees, which are well-suited to Abuja's climate and provide maximum ecological benefits. These are not just decorative additions; they are carefully chosen to restore natural balance within the urban landscape.</p>
<p>The "27 Trees" project is a testament to the idea that collective, small actions can lead to profound environmental change. It's a visible, growing symbol of our commitment to a greener, healthier Abuja for generations to come.</p>
`
  },
];
