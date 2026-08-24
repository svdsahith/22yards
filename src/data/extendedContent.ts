import type { LeadType } from '@/lib/supabase';

export interface LensTheme {
  id: string;
  title: string;
  description: string;
  image: string;
  layout: 'full-bleed' | 'split' | 'typography' | 'cinematic';
}

export const lensThemes: LensTheme[] = [
  {
    id: 'spiritual',
    title: 'Spiritual India',
    description:
      'From the ghats of Varanasi to the ashrams of Rishikesh, we explore destinations where hospitality serves a deeper human need — the search for meaning, peace, and connection.',
    image: '/image%20copy%2020.png',
    layout: 'full-bleed',
  },
  {
    id: 'cultural',
    title: 'Cultural India',
    description:
      'India\'s living culture — its music, craft, cuisine, and festivals — is the foundation of hospitality experiences that feel rooted, authentic, and deeply personal.',
    image: '/cultural-india.png',
    layout: 'split',
  },
  {
    id: 'heritage',
    title: 'Heritage India',
    description:
      'Centuries of architecture, art, and storytelling live in India\'s heritage properties. We see hospitality as a way to give these places new life and new audiences.',
    image: 'https://images.pexels.com/photos/3573555/pexels-photo-3573555.jpeg?auto=compress&cs=tinysrgb&w=1600',
    layout: 'typography',
  },
  {
    id: 'wellness',
    title: 'Wellness India',
    description:
      'Wellness is becoming the organising principle for entire destinations — not a spa add-on, but a way of designing the guest experience around rest, recovery, and renewal.',
    image: '/image%20copy%2013.png',
    layout: 'cinematic',
  },
  {
    id: 'nature',
    title: 'Nature-Led India',
    description:
      'From forests to coastlines to mountain valleys, nature-led hospitality designs around the landscape — preserving it, celebrating it, and letting it shape the guest experience.',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1600',
    layout: 'full-bleed',
  },
  {
    id: 'emerging',
    title: 'Emerging Leisure Destinations',
    description:
      'India\'s next wave of hospitality growth is not in its metros but in its spiritual, cultural, and nature-led destinations — the places quietly becoming compelling stories.',
    image: 'https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg?auto=compress&cs=tinysrgb&w=1600',
    layout: 'typography',
  },
  {
    id: 'regional',
    title: 'Undiscovered Regional Experiences',
    description:
      'Beyond the well-known circuits lie regional destinations with distinctive character, local economies, and future demand — places that reward thoughtful hospitality development.',
    image: '/image%20copy%2021.png',
    layout: 'cinematic',
  },
  {
    id: 'urban',
    title: 'Urban Hospitality',
    description:
      'India\'s growing business hubs need professionally managed hospitality — from branded hotels to serviced stays designed for the modern corporate traveller.',
    image: '/image%20copy%2017.png',
    layout: 'full-bleed',
  },
  {
    id: 'weddings',
    title: 'Destination Weddings & Celebrations',
    description:
      'India\'s celebration economy is vast and growing. Destination-led hospitality assets designed for weddings and gatherings create memorable experiences and consistent demand.',
    image: '/image%20copy%2019.png',
    layout: 'split',
  },
];

export interface ProjectStage {
  label: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
}

export const projectStages: Record<string, ProjectStage[]> = {
  'lemon-tree-shirdi': [
    { label: 'Concept', description: 'Destination identified and hospitality concept defined.', status: 'completed' },
    { label: 'Planning', description: 'Project structuring, approvals, and brand partnership secured.', status: 'completed' },
    { label: 'Development', description: 'Asset development underway with Lemon Tree Hotels.', status: 'current' },
    { label: 'Construction', description: 'Construction and pre-opening preparations.', status: 'upcoming' },
    { label: 'Opening', description: 'Hotel opening and commencement of operations.', status: 'upcoming' },
  ],
  'whistling-woods': [
    { label: 'Concept', description: 'Nature-led hospitality concept established for Shamirpet.', status: 'completed' },
    { label: 'Planning', description: '118-acre master plan and development structuring.', status: 'completed' },
    { label: 'Development', description: 'Site development and infrastructure underway.', status: 'current' },
    { label: 'Construction', description: 'Construction of villas, clubhouse, and amenities.', status: 'upcoming' },
    { label: 'Opening', description: 'Launch of hospitality operations with premium homestay operator.', status: 'upcoming' },
  ],
  'tiruvannamalai-arunachalam': [
    { label: 'Concept', description: 'Spiritual and wellness-led hospitality concept defined for Tiruvannamalai.', status: 'completed' },
    { label: 'Planning', description: 'Site planning, approvals, and project structuring at the foothills of Arunachala.', status: 'current' },
    { label: 'Development', description: 'Asset development with meditation, wellness, and retreat spaces.', status: 'upcoming' },
    { label: 'Construction', description: 'Construction of retreat rooms, wellness amenities, and contemplative landscapes.', status: 'upcoming' },
    { label: 'Opening', description: 'Launch of hospitality operations for pilgrims and wellness travellers.', status: 'upcoming' },
  ],
};

export interface ProjectUpdate {
  date: string;
  title: string;
  description: string;
  stage: string;
}

export const projectUpdates: Record<string, ProjectUpdate[]> = {
  'lemon-tree-shirdi': [],
  'whistling-woods': [],
  'tiruvannamalai-arunachalam': [],
};

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faqItems: FAQItem[] = [
  {
    category: 'General',
    question: 'What does 22Yards do?',
    answer:
      '22Yards is a hospitality real estate platform that discovers destinations, develops distinctive hospitality assets, and creates long-term value for investors, partners, and communities across India. We bring together destination intelligence, development capability, hospitality partnerships, investment structuring, and asset management under one platform.',
  },
  {
    category: 'General',
    question: 'What types of hospitality assets does 22Yards develop?',
    answer:
      'We develop a range of destination-led hospitality assets including branded hotels, resorts, retreats, wellness properties, pilgrimage hospitality, heritage properties, and hospitality-led mixed-use developments.',
  },
  {
    category: 'Projects',
    question: 'What projects does 22Yards currently have?',
    answer:
      'Our current portfolio includes Lemon Tree Hotel - Shirdi, a branded pilgrimage hospitality hotel under development, and Whistling Woods, a nature-led hospitality retreat in Shamirpet, Hyderabad. We are actively evaluating destinations across India for future projects.',
  },
  {
    category: 'Projects',
    question: 'What types of projects does 22Yards consider?',
    answer:
      'We consider projects across pilgrimage and spiritual hospitality, wellness and retreat destinations, branded hotels, resorts, heritage and experiential properties, urban hospitality, leisure destinations, destination wedding properties, and hospitality-led mixed-use developments.',
  },
  {
    category: 'Partnerships',
    question: 'How can landowners work with 22Yards?',
    answer:
      '22Yards evaluates land or existing properties for hospitality development through joint ventures, development partnerships, long leases, revenue-share structures, property conversion, asset repositioning, and management or brand partnerships. Landowners can submit their property details through our Bring Us a Destination form.',
  },
  {
    category: 'Partnerships',
    question: 'Does 22Yards work with hotel brands?',
    answer:
      'Yes. We develop brand-ready hospitality assets and are open to hotel management agreements, franchise relationships, lease structures, revenue-share models, technical services agreements, pre-opening partnerships, and asset repositioning opportunities.',
  },
  {
    category: 'Investment',
    question: 'How can investors participate?',
    answer:
      'Investors can participate in professionally structured hospitality assets through project-specific opportunities, development-stage investments, and income-generating hospitality asset participation. We offer transparent documentation, professional governance, defined risk factors, and exit possibilities. All investments carry risk — please review documentation carefully.',
  },
  {
    category: 'Investment',
    question: 'Does 22Yards guarantee returns on investment?',
    answer:
      'No. We do not guarantee returns, assured appreciation, or risk-free investment. All investments carry risk, and returns depend on project performance, market conditions, and other factors. We provide transparent documentation and defined risk factors to help investors make informed decisions.',
  },
  {
    category: 'Development',
    question: 'How does 22Yards approach destination selection?',
    answer:
      'Every project begins with understanding the destination — its demand, its identity, and its long-term potential. We look beyond conventional tourist spots to the deeper character of a place: its spirituality, culture, history, nature, architecture, local economy, and future demand.',
  },
  {
    category: 'Hospitality',
    question: 'How can strategic partners collaborate?',
    answer:
      'We work with banks, NBFCs, private equity, family offices, hospitality funds, architects, project management consultants, design firms, technology partners, and sustainability partners. Strategic partners can reach out through our partnership enquiry form to explore collaboration opportunities.',
  },
];

export interface RiskDisclosure {
  title: string;
  description: string;
}

export const riskDisclosures: RiskDisclosure[] = [
  {
    title: 'Investment Risks',
    description:
      'All investments carry risk. The value of hospitality assets may go up or down, and investors may not recover the full amount invested. Past performance is not indicative of future results.',
  },
  {
    title: 'Project-Specific Risks',
    description:
      'Each project carries risks specific to its location, development stage, brand partnership, regulatory approvals, construction timeline, and operational performance.',
  },
  {
    title: 'Market Risks',
    description:
      'Hospitality markets are subject to economic conditions, travel demand fluctuations, competitive dynamics, regulatory changes, and other factors that may affect asset performance.',
  },
  {
    title: 'Development Risks',
    description:
      'Development-stage projects carry risks including construction delays, cost overruns, approval challenges, and other uncertainties inherent in real estate development.',
  },
  {
    title: 'Operational Risks',
    description:
      'Hospitality operations are subject to occupancy variability, seasonal demand, staffing, brand performance, and other factors that may affect revenue and asset value.',
  },
  {
    title: 'Liquidity & Exit Considerations',
    description:
      'Exit timing and pathways depend on project conditions, market conditions, and other factors. Liquidity is not guaranteed, and investors should consider their ability to hold investments for the applicable period.',
  },
];

export interface ValueCreationStage {
  number: string;
  title: string;
  description: string;
}

export const valueCreationStages: ValueCreationStage[] = [
  {
    number: '01',
    title: 'Development',
    description: 'We acquire land, structure the project, and manage development to institutional quality standards.',
  },
  {
    number: '02',
    title: 'Opening',
    description: 'We support pre-opening preparations and the transition to operational hospitality.',
  },
  {
    number: '03',
    title: 'Operations',
    description: 'We work with established brands and operators to deliver professional hospitality experiences.',
  },
  {
    number: '04',
    title: 'Asset Enhancement',
    description: 'We actively manage and enhance asset performance through operational improvements and strategic investments.',
  },
  {
    number: '05',
    title: 'Performance Improvement',
    description: 'We strengthen brand value, optimise revenue, and improve guest satisfaction to build sustainable returns.',
  },
  {
    number: '06',
    title: 'Refinancing',
    description: 'Where appropriate, we explore refinancing opportunities to optimise capital structure and improve returns.',
  },
  {
    number: '07',
    title: 'Strategic Participation',
    description: 'Depending on project conditions, we may bring in institutional participation or strategic investment.',
  },
  {
    number: '08',
    title: 'Exit / Liquidity',
    description: 'Subject to market conditions, potential pathways include asset sale, refinancing, institutional participation, REIT opportunities, or other suitable liquidity structures.',
  },
];

export interface PartnershipModel {
  title: string;
  description: string;
}

export const landownerModels: PartnershipModel[] = [
  { title: 'Joint Ventures', description: 'Co-develop hospitality assets on your land with shared investment and returns.' },
  { title: 'Development Partnerships', description: '22Yards manages development while you contribute the land as a partner.' },
  { title: 'Long Leases', description: 'Lease your property for hospitality development with structured rental terms.' },
  { title: 'Revenue Share', description: 'Participate in the revenue generated by the hospitality asset on your property.' },
  { title: 'Property Conversion', description: 'Convert existing properties into hospitality assets with professional development.' },
  { title: 'Asset Repositioning', description: 'Reposition underutilised properties for hospitality use and higher value.' },
  { title: 'Management / Brand Partnerships', description: 'Bring in professional hospitality management and brand partnerships for your property.' },
];

export const investorOpportunities: PartnershipModel[] = [
  { title: 'Project-Specific Opportunities', description: 'Participate in specific hospitality projects with defined scope and structure.' },
  { title: 'Development-Stage Opportunities', description: 'Invest during the development phase of hospitality assets.' },
  { title: 'Income-Generating Assets', description: 'Participate in operational hospitality assets generating income.' },
  { title: 'Structured Participation', description: 'Structured investment models tailored to project requirements.' },
  { title: 'Professional Governance', description: 'Projects managed with professional governance and transparent reporting.' },
  { title: 'Transparent Documentation', description: 'Clear documentation of terms, structures, and risk factors.' },
];

export const investorOutcomes: PartnershipModel[] = [
  { title: 'Potential Income', description: 'Hospitality assets may generate income through operations, subject to performance.' },
  { title: 'Asset Appreciation', description: 'Well-developed hospitality assets may appreciate in value over time, subject to market conditions.' },
  { title: 'Risk Factors', description: 'All investments carry risk. We provide defined risk factors for informed decision-making.' },
  { title: 'Exit Possibilities', description: 'Potential exit pathways, where appropriate, depending on project and market conditions.' },
];

export const hotelBrandModels: PartnershipModel[] = [
  { title: 'Hotel Management Agreements', description: 'Manage hospitality assets developed by 22Yards under your brand.' },
  { title: 'Franchise Relationships', description: 'Franchise your brand on 22Yards-developed hospitality assets.' },
  { title: 'Lease Structures', description: 'Lease hospitality assets for your brand\'s operations.' },
  { title: 'Revenue Share Models', description: 'Share in the revenue of hospitality assets under your brand.' },
  { title: 'Technical Services Agreements', description: 'Provide technical services and brand standards during development.' },
  { title: 'Pre-Opening Partnerships', description: 'Partner during pre-opening to ensure brand-ready operations.' },
  { title: 'Asset Repositioning', description: 'Reposition existing assets under your brand with professional development.' },
];

export const financialPartnerTypes: PartnershipModel[] = [
  { title: 'Banks', description: 'Debt financing and banking partnerships for hospitality development.' },
  { title: 'NBFCs', description: 'Non-banking financial company partnerships for project financing.' },
  { title: 'Private Equity', description: 'Private equity participation in hospitality assets and portfolios.' },
  { title: 'Family Offices', description: 'Family office investment in destination-led hospitality assets.' },
  { title: 'Hospitality Funds', description: 'Specialised hospitality fund partnerships for portfolio growth.' },
];

export const strategicPartnerTypes: PartnershipModel[] = [
  { title: 'Architects', description: 'Architectural design partnerships for destination-led hospitality assets.' },
  { title: 'Project Management Consultants', description: 'PMC partnerships for professional project delivery.' },
  { title: 'Design Firms', description: 'Interior and experience design partnerships for hospitality concepts.' },
  { title: 'Technology Partners', description: 'Technology partnerships for hospitality operations and guest experience.' },
  { title: 'Sustainability Partners', description: 'Sustainability partnerships for responsible hospitality development.' },
];

export const leadTypeLabels: Record<LeadType, string> = {
  LANDOWNER: 'Landowner',
  INVESTOR: 'Investor',
  HOTEL_BRAND_OPERATOR: 'Hotel Brand / Operator',
  FINANCIAL_PARTNER: 'Financial Partner',
  STRATEGIC_PARTNER: 'Strategic Partner',
  GENERAL_ENQUIRY: 'General Enquiry',
};

export interface CredibilityItem {
  label: string;
  value: string;
}

export const credibilityItems: CredibilityItem[] = [
  { label: 'Legal Entity', value: 'Twenty Two Yards PropTech Private Limited' },
  { label: 'Registered Office', value: '4A, TSS Towers, Kavuri Hills, Madhapur, Hyderabad' },
  { label: 'Portfolio Under Management (USA)', value: '$60M' },
  { label: 'Projects by Founders', value: '50+' },
  { label: 'Acres Under Development', value: '118' },
];

export interface ProjectDocument {
  name: string;
  type: string;
  available: boolean;
}

export const projectDocuments: Record<string, ProjectDocument[]> = {
  'lemon-tree-shirdi': [],
  'whistling-woods': [],
  'tiruvannamalai-arunachalam': [],
};
