export type DocsPageId =
  | 'about'
  | 'getting-started'
  | 'spartan-system'
  | 'houses'
  | 'ascendancy'
  | 'academy'
  | 'contribute'
  | 'roadmap'
  | 'brand'

export interface DocsSection {
  heading: string
  body?: string
  bullets?: string[]
  subsections?: { heading: string; body?: string; bullets?: string[] }[]
}

export interface DocsPage {
  id: DocsPageId
  path: string
  label: string
  navLabel: string
  kicker: string
  title: string
  summary: string
  sections: DocsSection[]
  sourceUrl: string
}

/** Public documentation adapted from https://the-arena-1.gitbook.io/the-arena */
export const DOCS_PAGES: DocsPage[] = [
  {
    id: 'about',
    path: '/about',
    label: 'About The Arena',
    navLabel: 'About',
    kicker: 'THE ARENA',
    title: 'Forge creators. Amplify culture. Build the future.',
    summary:
      'The Arena is a movement built to empower builders, creators, innovators, and dreamers across the Base ecosystem — a community-powered hub where contribution is how you rise.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/about-the-arena',
    sections: [
      {
        heading: 'Vision',
        body:
          'Create a thriving Base-native creative economy built on purpose, education, collaboration, and contribution. Africa has a pivotal role in Web3, and The Arena stands as a bridge for that future.',
        bullets: ['Purpose', 'Education', 'Collaboration', 'Contribution'],
      },
      {
        heading: 'Who we welcome',
        bullets: [
          'Emerging projects',
          'Creators and designers',
          'Writers and storytellers',
          'Developers and builders',
          'Alpha seekers and analysts',
          'Speakers and hosts',
        ],
      },
      {
        heading: 'What makes us different',
        bullets: [
          'Lore-based community structure',
          'Spartan Ascendancy system',
          'House-based contribution paths',
          'Clear progression ladders',
          'Real-world educational impact (Arena Academy)',
        ],
      },
    ],
  },
  {
    id: 'getting-started',
    path: '/getting-started',
    label: 'Getting Started',
    navLabel: 'Get started',
    kicker: 'NEW SPARTAN',
    title: 'Your first steps in The Arena',
    summary: 'Welcome, new Spartan. Follow these steps to join, choose a House, contribute, and begin your ascent.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/getting-started',
    sections: [
      {
        heading: 'Step 1 — Join the community',
        body: 'Enter The Arena through the main hub (Discord, WhatsApp, or Community Portal) and create your Spartan profile.',
      },
      {
        heading: 'Step 2 — Read the Spartan Code',
        body: 'Before contributing, understand roles, Houses, conduct, and culture.',
        bullets: ['Roles', 'Houses', 'Conduct', 'Culture'],
      },
      {
        heading: 'Step 3 — Choose your House',
        body: 'Pick a niche path that reflects your skillset and passion. You may change Houses as you grow.',
        bullets: ['Scribes', 'Heralds', 'Artisans', 'Echoes', 'Forge Masters', 'Seers'],
      },
      {
        heading: 'Step 4 — Begin contributing',
        body: 'Campaigns are announced weekly. Pick one and participate at your pace.',
      },
      {
        heading: 'Step 5 — Start your ascension',
        body: 'Consistent participation equals progression. XP, missions, and House impact move you up the ladder.',
      },
    ],
  },
  {
    id: 'spartan-system',
    path: '/spartan-system',
    label: 'Spartan System',
    navLabel: 'Spartan System',
    kicker: 'MEMBERSHIP',
    title: 'Every member begins as a Spartan',
    summary:
      'The Spartan System defines how you enter a House, contribute meaningfully, and ascend through rank and mastery.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/spartan-system',
    sections: [
      {
        heading: 'Spartan (default role)',
        bullets: [
          'Learns the Arena ethos',
          'Participates in campaigns',
          'Contributes to House missions',
          'Gains XP through work, consistency, and initiative',
        ],
      },
      {
        heading: 'Houses (niche paths)',
        body: 'Spartans choose a House based on their strengths:',
        subsections: [
          { heading: 'Scribes', body: 'Writers and thread strategists powering the Arena’s narratives.' },
          { heading: 'Heralds', body: 'Speakers and space hosts who amplify our voice.' },
          { heading: 'Artisans', body: 'Designers, editors, and meme-smiths shaping visual culture.' },
          { heading: 'Echoes', body: 'Amplifiers who push campaigns across the ecosystem.' },
          { heading: 'Forge Masters', body: 'Builders and developers creating tools and experiments.' },
          { heading: 'Seers', body: 'Alpha hunters and analysts who scout opportunities across Base.' },
        ],
      },
      {
        heading: 'Contribution XP system',
        body: 'You earn XP by joining campaigns, completing tasks, collaborating across Houses, showing initiative, and leading small missions. XP contributes to Ascension.',
      },
    ],
  },
  {
    id: 'houses',
    path: '/houses-guide',
    label: 'Houses of The Arena',
    navLabel: 'Houses guide',
    kicker: 'SIX HOUSES',
    title: 'Choose a House. Master its craft. Rise through the ranks.',
    summary:
      'The Arena is divided into six Houses. Each represents a creative or strategic niche with duties, expectations, and pathways to mastery.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/houses-of-the-arena/overview',
    sections: [
      {
        heading: 'House of Scribes',
        body: 'The Arena’s storytellers.',
        bullets: [
          'Craft threads and campaigns',
          'Build narratives and document wins',
          'Shape the Arena voice',
          'Expectations: clear writing, timely delivery, collaboration with Heralds and Artisans',
        ],
      },
      {
        heading: 'House of Heralds',
        body: 'Heralds carry the voice of the Arena.',
        bullets: [
          'Host Spaces and lead AMAs',
          'Welcome new members',
          'Amplify partnerships and announce campaigns',
          'Expectations: strong speaking, reliability, clear cross-House communication',
        ],
      },
      {
        heading: 'House of Artisans',
        body: 'The Arena’s creative core — designers, editors, meme-smiths, visual storytellers.',
        bullets: [
          'Create graphics, memes, banners, and promo visuals',
          'Support all Houses with aesthetic assets',
          'Expectations: consistency, originality, brand guidelines',
        ],
      },
      {
        heading: 'House of Echoes',
        body: 'Echoes amplify the Arena’s voice across Base.',
        bullets: [
          'Reply to threads, boost posts, quote campaigns',
          'Act as the Arena’s public wave',
          'Expectations: timely engagement, daily presence, strong messaging',
        ],
      },
      {
        heading: 'House of Forge Masters',
        body: 'Builders, developers, and technical crafters of Arena infrastructure.',
        bullets: [
          'Build tools and develop experiments',
          'Integrate Base features and support technical campaigns',
          'Expectations: clean code, innovation, documentation',
        ],
      },
      {
        heading: 'House of Seers',
        body: 'Seers guide the Arena with insight.',
        bullets: [
          'Scout alpha on Base and analyze trends',
          'Provide reports and identify opportunities',
          'Expectations: research accuracy, consistent updates, insightful perspectives',
        ],
      },
    ],
  },
  {
    id: 'ascendancy',
    path: '/ascendancy',
    label: 'Ascendancy Ladder',
    navLabel: 'Ascendancy',
    kicker: 'GOVERNANCE & OPS',
    title: 'Rise through mastery, consistency, and impact',
    summary:
      'The Arena operates through structured leadership. Campaigns, decisions, and operations follow a council-based model.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/ascendancy-ladder',
    sections: [
      {
        heading: '1 · Vanguard',
        body: 'The first step into leadership. Part-time ambassador. Shows promise and initiative.',
      },
      {
        heading: '2 · Gladiator',
        body: 'Full Arena ambassador. A proven contributor in campaigns and House duties.',
      },
      {
        heading: '3 · Strategos',
        body: 'Leader of a House. Coordinates missions and manages Spartans within that niche.',
      },
      {
        heading: '4 · Elder (mentor role)',
        body: 'Experienced guide and teacher. Trains Spartans and supports House Strategoi.',
      },
      {
        heading: '5 · Champion',
        body: 'The pinnacle. Champions embody leadership, mastery, and high impact. They shape the Arena’s future.',
      },
    ],
  },
  {
    id: 'academy',
    path: '/academy-mission',
    label: 'Arena Academy',
    navLabel: 'Academy',
    kicker: 'EDUCATION',
    title: 'The heart of our mission',
    summary:
      'Arena Academy is the educational and humanitarian pillar of The Arena — empowering African youth, closing the digital divide, and creating pathways into Web3, creativity, and technology.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/arena-academy',
    sections: [
      {
        heading: 'Why it exists',
        body:
          'Across Nigeria and much of Africa, millions of young people have creativity but no platform, intelligence but no access, passion but no opportunity. Innovation should not be a privilege.',
      },
      {
        heading: 'What the Academy provides',
        subsections: [
          {
            heading: 'Web3 & digital skill training',
            bullets: [
              'Blockchain fundamentals',
              'Creativity on-chain',
              'Digital art & storytelling',
              'On-chain music & culture',
              'Basic coding & smart contract literacy',
              'Using Base, Zora, and Farcaster',
            ],
          },
          {
            heading: 'Inclusion for underprivileged youth',
            body: 'Onboarding orphans, underserved children, and young learners from low-income communities.',
          },
          {
            heading: 'Creative training for music & art',
            body: 'With Arena Studio: tools for digital art, mentoring in music, pathways to mint work and earn.',
          },
          {
            heading: 'Real-world development support',
            bullets: ['On-site workshops', 'Local training sessions', 'Safe learning environments', 'Mentorship from Arena Spartans'],
          },
        ],
      },
      {
        heading: 'How it fits the ecosystem',
        bullets: [
          'Arena Studio trains creators → Academy teaches youth the same tools → Houses help them specialize → Ascendancy gives growth paths',
          'House contributors volunteer or lead teaching sessions',
          'Campaigns can run alongside Academy cohorts for real on-chain student output',
        ],
      },
      {
        heading: 'Academy roadmap',
        subsections: [
          {
            heading: 'Q4 2025',
            bullets: ['Begin onboarding newcomers', 'Build learning foundations', 'Expand access to Base App, Zora, Farcaster'],
          },
          {
            heading: 'Q3 2026',
            bullets: ['Onboard underserved youth across Nigeria', 'Partner with schools and local hubs', 'Deliver early creative workshops'],
          },
          {
            heading: 'Q1 2027',
            bullets: [
              'First IRL Arena Academy event',
              'Official programs for orphans',
              'Hands-on tech training sessions',
              'Long-term youth mentorship cycles',
            ],
          },
        ],
      },
      {
        heading: 'Partnership opportunities',
        body: 'Open to Web3 foundations, blockchain networks, creative collectives, NGOs, accelerators, angels, tech hubs, and philanthropic institutions — funding, devices, hubs, cohorts, mentorship, and amplification.',
      },
    ],
  },
  {
    id: 'contribute',
    path: '/contribute',
    label: 'How to Contribute',
    navLabel: 'Contribute',
    kicker: 'ACTION',
    title: 'The Arena grows through action',
    summary: 'Contribution types, rules, and best practices for Spartans across every House.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/how-to-contribute',
    sections: [
      {
        heading: 'Contribution types',
        bullets: [
          'Campaign participation',
          'House tasks',
          'Design requests',
          'Threads & writing',
          'Research & alpha',
          'Development work',
        ],
      },
      {
        heading: 'Contribution rules',
        bullets: ['Deliver on time', 'Communicate clearly', 'Support your House', 'Maintain Arena quality'],
      },
      {
        heading: 'Best practices',
        bullets: [
          'Use templates',
          'Tag Houses correctly',
          'Document your work',
          'Notify Strategos for review',
        ],
      },
    ],
  },
  {
    id: 'roadmap',
    path: '/roadmap',
    label: 'Roadmap & Changelog',
    navLabel: 'Roadmap',
    kicker: 'TIMELINE',
    title: 'Where The Arena is heading',
    summary: 'Milestone roadmap and product history from the official Arena documentation.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/roadmap-and-changelog',
    sections: [
      {
        heading: 'Roadmap',
        subsections: [
          { heading: 'Q4 2025', body: 'Onboarding, Base exploration, creative foundations.' },
          { heading: 'Q3 2026', body: 'Youth onboarding across Nigeria.' },
          { heading: 'Q1 2027', body: 'Arena Academy IRL programs.' },
        ],
      },
      {
        heading: 'Changelog',
        bullets: [
          '2025: Spartan System introduced',
          '2025: Houses fully defined',
          '2025: Ascendancy Ladder implemented',
        ],
      },
    ],
  },
  {
    id: 'brand',
    path: '/brand',
    label: 'Brand Bible',
    navLabel: 'Brand',
    kicker: 'IDENTITY',
    title: 'Arena visual style & resources',
    summary: 'Reference identity themes and resource templates from the Arena Brand Bible. Product UI uses Arena blue & white.',
    sourceUrl: 'https://the-arena-1.gitbook.io/the-arena/brand-bible',
    sections: [
      {
        heading: 'Documented brand colors (GitBook)',
        bullets: ['Purple (#5928FF)', 'Gold (#F3D35C)', 'Midnight (#0C0A1A)'],
      },
      {
        heading: 'Themes',
        bullets: [
          'Colosseum architecture',
          'Starry skies',
          'Spartan silhouettes',
          'Sigils & banners',
        ],
      },
      {
        heading: 'Resources & templates',
        bullets: ['Campaign Template', 'Design Request Template', 'Event Template', 'Research Template'],
      },
    ],
  },
]

export const DOCS_BY_PATH = Object.fromEntries(DOCS_PAGES.map((p) => [p.path, p])) as Record<
  string,
  DocsPage
>

export const DOCS_NAV = DOCS_PAGES.map((p) => ({
  id: p.id,
  label: p.navLabel,
  to: p.path,
}))

export const PUBLIC_DOC_PATHS = DOCS_PAGES.map((p) => p.path)

export function isPublicDocsPath(pathname: string): boolean {
  return PUBLIC_DOC_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'))
}
