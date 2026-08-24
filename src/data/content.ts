export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#about' },
  {
    label: 'What We Do',
    href: '#how-it-works',
    children: [
      { label: 'Destination Discovery', href: '#how-it-works' },
      { label: 'Hospitality Development', href: '#how-it-works' },
      { label: 'Project Structuring', href: '#how-it-works' },
      { label: 'Brand & Operator Partnerships', href: '#highlights' },
      { label: 'Asset Management', href: '#highlights' },
      { label: 'Investment Opportunities', href: '#properties' },
    ],
  },
  { label: 'Projects', href: '#properties' },
  {
    label: 'Partner With Us',
    href: '#contact',
    children: [
      { label: 'Landowners', href: '#contact' },
      { label: 'Investors', href: '#contact' },
      { label: 'Hotel Brands & Operators', href: '#contact' },
      { label: 'Financial Institutions', href: '#contact' },
      { label: 'Strategic Partners', href: '#contact' },
    ],
  },
  { label: '22Yards Perspective', href: '/perspective' },
];

export const heroContent = {
  badge: 'Hospitality Real Estate Platform',
  title: '22 Yards',
  subtitle: 'Experience India Through a Different Lens',
  description:
    '22Yards discovers destinations, develops distinctive hospitality assets, and brings together investors, landowners, hotel brands, and operating partners to create enduring hospitality experiences across India.',
  startingPrice: 'Destination-led development, from concept to operations',
  stats: [
    { value: '6', label: 'Strategic Pillars' },
    { value: 'Multi-Asset', label: 'Hospitality Portfolio' },
    { value: 'Pan-India', label: 'Destination Focus' },
  ],
};

export const aboutContent = {
  title: 'A hospitality real estate platform building destination-led assets across India.',
  intro:
    '22Yards is building a portfolio of destination led hotels, resorts, retreats, and hospitality assets across India. We combine destination intelligence, real estate development, hospitality partnerships, investment structuring, and asset management under one platform.',
  description:
    'Our role begins before construction and continues beyond opening  from identifying the right opportunity and shaping the concept to partnering with brands, raising capital, developing the asset, supporting operations, and creating long-term value. We see possibilities in destinations that others may overlook, and bring together the vision, partnerships, capital, and hospitality expertise required to transform those possibilities into enduring assets.',
  vision:
    'To build one of India\u2019s most trusted hospitality real estate platforms by creating destination-led assets that offer meaningful guest experiences and enduring value.',
  mission:
    'To discover high-potential destinations, create hospitality concepts rooted in their character, and bring together the right land, capital, brands, operators, design, and development capabilities to build successful hospitality assets.',
  symbol:
    'The pentagon symbolizes the core principles of our hospitality platform: unity, balance, strength, interconnectedness, and human aspiration. The five equal sides represent harmony among diverse partners  landowners, investors, brands, operators, and communities.',
  founders: [
    {
      name: 'Yashwant Ram Meesala',
      role: 'Co-Founder',
      description:
        'A seasoned construction entrepreneur with over 50 successful projects under Amplify Infra, driving innovation and sustainable growth in real estate. His journey stands as a testament to progress and innovation, inspiring change in the EPC and real estate sectors while creating a lasting impact through sustainable infrastructure.',
    },
    {
      name: 'Vikas Vardha',
      role: 'Co-Founder',
      description:
        'A hospitality real estate pioneer, managing a $60M portfolio in the USA, and championing accessible and high-return investments in India. By making real estate investment more accessible, Vikas has empowered a new generation of investors to participate in hospitality-led opportunities.',
    },
  ],
  originStory:
    '22Yards began by exploring new ways for individuals to participate in real estate. As our understanding of hospitality assets deepened, our vision expanded. Today, we are building an integrated hospitality real estate platform focused on destinations, development, partnerships, operations, and long-term value creation. What started as a conversation between two friends in New Jersey has grown into a platform that brings together land, capital, brands, and operators to build India\u2019s next generation of destination hotels.',
};

export const howItWorks = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We identify destinations, properties, and demand opportunities with long-term hospitality potential — looking beyond conventional tourist spots to the deeper character of a place.',
  },
  {
    number: '02',
    title: 'Imagine',
    description:
      'We create a hospitality concept inspired by the destination, its visitors, its culture, and its future — designing the experience before the architecture.',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'We structure the project, assemble partners, obtain approvals, design the asset, and manage its development to institutional quality standards.',
  },
  {
    number: '04',
    title: 'Operate',
    description:
      'We work with established hotel brands, operators, and specialist partners to deliver professional hospitality experiences that guests return to.',
  },
  {
    number: '05',
    title: 'Grow',
    description:
      'We improve asset performance, strengthen brand value, and create sustainable long-term returns through active asset management.',
  },
  {
    number: '06',
    title: 'Realise Value',
    description:
      'We explore structured exits, asset sales, refinancing, institutional participation, REIT opportunities, or other suitable liquidity pathways for investors.',
  },
];

export const highlights = [
  {
    icon: 'Compass',
    title: 'Destination-Led Development',
    description: 'Every project begins with understanding the destination, its demand, its identity, and its long-term potential  not with a building plan.',
  },
  {
    icon: 'Sparkles',
    title: 'Experience Before Architecture',
    description: 'The guest experience guides the design. We shape hospitality concepts around how people want to feel in a place, not the other way around.',
  },
  {
    icon: 'Handshake',
    title: 'Partnership-Led Growth',
    description: 'We grow through relationships with landowners, investors, hotel brands, operators, financial institutions, consultants, and local stakeholders.',
  },
  {
    icon: 'Building2',
    title: 'Professional Asset Creation',
    description: 'Projects are designed for operational efficiency, guest satisfaction, financial sustainability, and institutional quality from day one.',
  },
  {
    icon: 'Layers',
    title: 'Flexible Capital Structures',
    description: 'Depending on the project, we may use promoter capital, private investors, joint ventures, debt, structured ownership, or institutional capital.',
  },
  {
    icon: 'TrendingUp',
    title: 'Long-Term Value',
    description: 'We consider the full lifecycle of the asset from acquisition and development to operations, asset enhancement, refinancing, and exit.',
  },
];

export interface ProjectItem {
  name: string;
  destination: string;
  category: string;
  status: string;
  image: string;
  cardImage?: string;
  slideshowImages?: string[];
  tagline: string;
  description: string;
  price: string;
  plotPrice: string;
  keyFacts: { label: string; value: string }[];
  amenities: string[];
  story: string;
}

export const projects: ProjectItem[] = [
  {
    name: 'Lemon Tree Hotel - Shirdi',
    destination: 'Shirdi, Maharashtra',
    category: 'Pilgrimage Hospitality Hotel',
    status: 'Under Development',
    image: '/lemon-tree-shirdi-hotel-exterior.jpg',
    slideshowImages: [
      '/lemon-tree-shirdi-hotel-exterior.jpg',
      '/lemon-tree-shirdi-exterior-wide.jpg',
      '/lemon-tree-shirdi-entrance.jpg',
      '/lemon-tree-shirdi-lobby.jpg',
    ],
    tagline: 'Faith meets hospitality.',
    description:
      'Located in one of India\u2019s most visited pilgrimage destinations, Lemon Tree Hotel - Shirdi is a branded hospitality asset designed to serve the millions of devotees who visit the Sai Baba temple each year. The hotel combines the trusted Lemon Tree brand with destination-led development, offering comfortable accommodation, dining, and event spaces tailored to pilgrimage travellers and families.',
    price: 'Branded pilgrimage hospitality asset',
    plotPrice: 'Prime location near Shirdi temple',
    keyFacts: [
      { label: 'Location', value: 'Shirdi, Maharashtra' },
      { label: 'Category', value: 'Branded Hotel' },
      { label: 'Brand Partner', value: 'Lemon Tree Hotels' },
      { label: 'Segment', value: 'Pilgrimage Hospitality' },
      { label: 'Target Guests', value: 'Pilgrims & Families' },
      { label: 'Status', value: 'Under Development' },
    ],
    amenities: [
      'Branded hotel with professional operations',
      'Comfortable rooms designed for pilgrimage travellers',
      'Multi-cuisine restaurant and dining facilities',
      'Event and gathering spaces for devotee groups',
      'Convenient access to the Sai Baba temple',
      'Professional hospitality management by Lemon Tree',
      'Designed for high occupancy and consistent demand',
      'Destination-led development in a faith tourism hub',
    ],
    story:
      'Shirdi is one of India\u2019s most significant pilgrimage destinations, drawing millions of devotees annually to the Sai Baba temple. Lemon Tree Hotel - Shirdi is positioned to serve this sustained demand with a branded hospitality asset that combines the trust and operational excellence of Lemon Tree Hotels with the destination expertise of 22Yards. The hotel is designed to offer pilgrims and families a comfortable, well-managed stay experience, with dining, gathering spaces, and convenient temple access — making it a compelling hospitality asset in one of India\u2019s largest faith-based travel markets.',
  },
  {
    name: 'Whistling Woods',
    destination: 'Shamirpet, Hyderabad',
    category: 'Nature-Led Hospitality Retreat',
    status: 'Under Development',
    image: '/whistling-woods-villa.jpg',
    tagline: 'A quieter side of Hyderabad.',
    description:
      'Set within the green surroundings of Shamirpet, Whistling Woods offers an intimate escape designed around privacy, nature, and unhurried experiences. A 118-acre gated community surrounded by 1,000+ acres of forest, it is a place for short escapes, family gatherings, wellness, celebrations, and meaningful downtime.',
    price: 'Destination-led hospitality asset',
    plotPrice: '118 acres of nature-led development',
    keyFacts: [
      { label: 'Total Area', value: '118 Acres' },
      { label: 'Adjoining Forest', value: '1,000+ Acres' },
      { label: 'Clubhouse', value: '5 Acres Dedicated' },
      { label: 'Parkland', value: '2 Acres of Lush Parks' },
      { label: 'Location', value: 'Shamirpet, North Hyderabad' },
      { label: 'Connectivity', value: '13 min from Genome Valley' },
    ],
    amenities: [
      'Private, green, low-density environment',
      '10,000+ plants across 118 acres',
      '1,000+ acres of adjoining forest',
      'Intimate retreat from the pace of the city',
      '5-acre clubhouse & wellness amenities',
      '2 acres of lush parkland',
      'Spaces for gatherings, celebrations, and downtime',
      'Professional hospitality management',
    ],
    story:
      'Strategically located near Shamirpet in Hyderabad, Whistling Woods benefits from easy connectivity, breathtaking natural vistas, and a sense of community that is both intimate and expansive. The experience is shaped by morning light, greenery, open spaces, quiet conversations, and family time. A premium homestay operator will manage villa operations with an emphasis on warm, professional hospitality — making Whistling Woods a hospitality asset that combines location, nature, design, and operational excellence.',
  },
  {
    name: 'Tiruvannamalai - Arunachalam',
    destination: 'Tiruvannamalai, Tamil Nadu',
    category: 'Spiritual & Wellness Retreat',
    status: 'Under Development',
    image: 'https://images.pexels.com/photos/26524953/pexels-photo-26524953.jpeg?auto=compress&cs=tinysrgb&w=1600',
    tagline: 'At the foot of the sacred hill.',
    description:
      'Set against the backdrop of the sacred Arunachala hill in Tiruvannamalai, Tiruvannamalai - Arunachalam is a spiritual and wellness-led hospitality retreat designed for pilgrims, seekers, and travellers drawn to one of India\u2019s most revered spiritual destinations. The property blends quiet contemplation with modern comfort, offering spaces for meditation, wellness, and meaningful stays.',
    price: 'Spiritual & wellness hospitality asset',
    plotPrice: 'Foothills of Arunachala hill',
    keyFacts: [
      { label: 'Location', value: 'Tiruvannamalai, Tamil Nadu' },
      { label: 'Category', value: 'Spiritual & Wellness Retreat' },
      { label: 'Segment', value: 'Spiritual Hospitality' },
      { label: 'Target Guests', value: 'Pilgrims, Seekers & Wellness Travellers' },
      { label: 'Setting', value: 'Foothills of Arunachala Hill' },
      { label: 'Status', value: 'Under Development' },
    ],
    amenities: [
      'Serene setting at the foothills of Arunachala hill',
      'Spaces for meditation, yoga, and wellness practices',
      'Comfortable rooms designed for spiritual and wellness travellers',
      'Multi-cuisine restaurant with sattvic and local cuisine',
      'Proximity to the Arunachalesvara Temple and girivalam path',
      'Wellness amenities including spa and retreat spaces',
      'Quiet gardens and contemplative landscapes',
      'Professional hospitality management',
    ],
    story:
      'Tiruvannamalai is one of India\u2019s most profound spiritual destinations, home to the sacred Arunachala hill, the ancient Arunachalesvara Temple, and the legacy of Ramana Maharshi. Tiruvannamalai - Arunachalam is designed for the growing number of pilgrims, seekers, and wellness travellers drawn to this sacred landscape. The retreat offers a tranquil base for meditation, temple visits, the girivalam circumambulation, and wellness escapes — combining the spiritual depth of the destination with professional, comfort-led hospitality.',
  },
];

export const pipeline = [
  { destination: 'Shirdi, Maharashtra', category: 'Branded Pilgrimage Hotel', status: 'Under Development' },
  { destination: 'Shamirpet, Hyderabad', category: 'Nature-Led Retreat', status: 'Under Development' },
  { destination: 'Tiruvannamalai, Tamil Nadu', category: 'Spiritual & Wellness Retreat', status: 'Under Development' },
];

export const ownershipModels = [
  {
    name: 'Partnership Opportunities',
    tagline: 'Bring us a destination',
    description:
      '22Yards evaluates land or existing properties for hospitality development through joint ventures, development partnerships, long leases, revenue-share structures, property conversion, asset repositioning, or management and brand partnerships. Ideal for landowners looking to unlock the hospitality potential of their property.',
    features: [
      'Joint ventures and development partnerships',
      'Long leases and revenue-share structures',
      'Property conversion and asset repositioning',
      'Management or brand partnerships',
      'Destination evaluation and feasibility',
      'Professional development and operations',
    ],
    highlight: 'For Landowners and Property Partners',
  },
  {
    name: 'Investment Participation',
    tagline: 'Participate in professionally structured hospitality assets',
    description:
      'Position your capital in professionally structured hospitality assets  not as the purchase of fractional units, but as participation in development-stage and income-generating opportunities. We offer project-specific opportunities with transparent documentation, professional project governance, and defined risk factors.',
    features: [
      'Project-specific investment opportunities',
      'Structured hospitality asset participation',
      'Development-stage and income-generating options',
      'Transparent documentation and governance',
      'Potential income and asset appreciation',
      'Defined risk factors and exit possibilities',
    ],
    highlight: 'For Investors Seeking Hospitality Exposure',
  },
];

export const blogs = [
  {
    title: 'Emerging Hospitality Destinations in India Beyond the Obvious',
    category: 'Destination Intelligence',
    excerpt:
      'India\u2019s next wave of hospitality growth is not in its metros but in its spiritual, cultural, and nature-led destinations. We explore the places that are quietly becoming the country\u2019s most compelling hospitality stories.',
    image: 'https://images.pexels.com/photos/16128124/pexels-photo-16128124.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2026',
  },
  {
    title: 'Spiritual and Pilgrimage Tourism: The Next Hospitality Frontier',
    category: 'Market Trends',
    excerpt:
      'Faith-based travel is one of India\u2019s largest and most under-served hospitality segments. We examine why destination-led hospitality in pilgrimage centres is becoming a long-term asset class.',
    image: 'https://images.pexels.com/photos/20035184/pexels-photo-20035184.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2026',
  },
  {
    title: 'Experience Before Architecture: Why Guest Experience Must Guide Design',
    category: 'Development Philosophy',
    excerpt:
      'The most successful hospitality assets are not designed from the outside in, but from the inside out. We share how 22Yards approaches experience-led development for every project.',
    image: 'https://images.pexels.com/photos/29710782/pexels-photo-29710782.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2026',
  },
  {
    title: 'Wellness Hospitality: Designing for Rest, Recovery, and Renewal',
    category: 'Wellness',
    excerpt:
      'Wellness is no longer a spa add-on. It is becoming the organising principle for entire destinations. We explore how wellness-led hospitality assets are reshaping the Indian travel landscape.',
    image: 'https://images.pexels.com/photos/5288134/pexels-photo-5288134.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2026',
  },
  {
    title: 'Branded vs Independent Hotels: What Works for Destination Assets',
    category: 'Operations',
    excerpt:
      'For destination-led hospitality assets, the choice between a branded partnership and an independent concept is strategic, not cosmetic. We examine the trade-offs and when each approach fits.',
    image: 'https://images.pexels.com/photos/13691355/pexels-photo-13691355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2026',
  },
  {
    title: 'The Future of Tier-II and Tier-III Destination Hospitality',
    category: 'Market Trends',
    excerpt:
      'As travel demand disperses beyond metros, tier-II and tier-III destinations are becoming the centre of India\u2019s hospitality growth story. We look at where the opportunities are emerging and what makes them sustainable.',
    image: 'https://images.pexels.com/photos/33681488/pexels-photo-33681488.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2025',
  },
];

export const contactInfo = {
  phone: '+91 7275252528',
  email: 'sales@22yardsprop.com',
  office: '4A, TSS Towers, Kavuri Hills, Madhapur, Hyderabad',
  socials: {
    facebook: 'https://www.facebook.com/people/22Yards/61563374311398/',
    instagram: 'https://www.instagram.com/22_yards_proptech/',
    youtube: 'https://www.youtube.com/@22_Yards_Proptech',
    linkedin: 'https://www.linkedin.com/company/22yardsprop/',
  },
};

export const companyInfo = {
  name: 'Twenty Two Yards PropTech Private Limited',
  tagline: 'Hospitality Real Estate Platform',
  description:
    '22Yards is a hospitality real estate platform that discovers destinations, develops distinctive hospitality assets, and creates long-term value for investors, partners, and communities across India.',
};

export const stats = [
  { value: '6', label: 'Strategic Pillars' },
  { value: '118', label: 'Acres Under Development' },
  { value: '$60M', label: 'Portfolio (USA)' },
  { value: '50+', label: 'Projects by Founders' },
];
