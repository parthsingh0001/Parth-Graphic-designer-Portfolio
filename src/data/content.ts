export interface NavLinkItem {
  label: string;
  href: string;
  count?: number;
}

export interface DisciplineItem {
  name: string;
  summary: string;
}

export interface StoryChapter {
  number: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  body: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  tagline: string;
  categories: string[];
  year: string;
  client: string;
  role: string;
  slotName: string;
  coverImageSrc?: string;
  coverImageAlt?: string;
  meshClass: string;
  motif: 'botanical' | 'grid' | 'aurora' | 'monolith' | 'cinema' | 'vessel';
  brief: string;
  approach: string;
  deliverables: string[];
  typefacePair: string;
  paletteLabels: string[];
}

export interface PillarItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ResumeExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  context: string;
  location: string;
  impactMetric: string;
  impactLabel: string;
  skillsUsed: string[];
  highlights: string[];
}

export interface ResumeProjectHighlight {
  experienceId: string;
  title: string;
  focus: string;
  summary: string;
}

export interface ResumeSkillGroup {
  label: string;
  items: string[];
}

export interface ResumeAwardItem {
  title: string;
  issuer: string;
  year: string;
  note: string;
}

export interface PortfolioContent {
  person: {
    name: string;
    monogram: string;
    role: string;
    location: string;
    email: string;
    phone: string;
    linkedinUrl: string;
    tagline: [string, string];
  };
  navigation: {
    skipToWorkLabel: string;
    links: NavLinkItem[];
    ctaLabel: string;
    ctaHref: string;
  };
  introLoader: {
    label: string;
    titlePrefix: string;
    titleAccent: string;
    skipLabel: string;
    maxDurationMs: number;
    sessionKey: string;
  };
  hero: {
    eyebrow: string;
    headlineLineOne: string;
    headlineLineTwoPrefix: string;
    headlineLineTwoAccent: string;
    lead: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    portraitSlot: {
      slotName: string;
      imageSrc: string;
      alt: string;
      caption: string;
      aspectLabel: string;
    };
    disciplines: DisciplineItem[];
    scrollCueLabel: string;
  };
  story: {
    sectionLabel: string;
    chapters: StoryChapter[];
    ctaLabel: string;
    ctaHref: string;
  };
  statement: {
    words: string[];
    accentWordIndices: number[];
    caption: string;
  };
  work: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subline: string;
    scrollHint: string;
    exploreLabel: string;
    viewAllLabel: string;
    closeIndexLabel: string;
    projects: ProjectItem[];
  };
  about: {
    eyebrow: string;
    titleLineOne: string;
    titleLineTwoPrefix: string;
    titleLineTwoAccent: string;
    titleLineThree: string;
    paragraphs: string[];
    storyLinkLabel: string;
    linkedinLinkLabel: string;
    portraitSlotName: string;
    portraitImageSrc: string;
    portraitAlt: string;
  };
  services: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    pillars: PillarItem[];
  };
  resume: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    roleLine: string;
    downloadLabel: string;
    fileUrl: string;
    profile: string;
    experience: ResumeExperienceItem[];
    selectedProjects: ResumeProjectHighlight[];
    skills: ResumeSkillGroup[];
    education: {
      degree: string;
      institution: string;
      period: string;
    };
    awards: ResumeAwardItem[];
  };
  faq: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    closingPrompt: string;
    closingCtaLabel: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subline: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    copyPhoneLabel: string;
    copiedPhoneLabel: string;
  };
  footer: {
    copyright: string;
    craftedNote: string;
    backToTopLabel: string;
    replayIntroLabel: string;
  };
}

export const portfolioContent: PortfolioContent = {
  person: {
    name: 'Parth Singh Karki',
    monogram: 'PSK',
    role: 'Graphic Designer',
    location: 'Dehradun, Uttarakhand',
    email: 'parthsinghkarki@gmail.com',
    phone: '+91 95111 12491',
    linkedinUrl: 'https://www.linkedin.com/in/parth-singh-karki-762a45368/',
    tagline: ['Clear design for', 'thoughtful brands.'],
  },
  navigation: {
    skipToWorkLabel: 'Skip to work',
    links: [
      { label: 'Work', href: '#work', count: 6 },
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Resume', href: '#resume' },
    ],
    ctaLabel: "Let's talk",
    ctaHref: '#contact',
  },
  introLoader: {
    label: 'Preparing type & light',
    titlePrefix: 'Calm, confident, a little ',
    titleAccent: 'magical.',
    skipLabel: 'Skip intro',
    maxDurationMs: 3500,
    sessionKey: 'psk_portfolio_intro_seen',
  },
  hero: {
    eyebrow: 'Parth Singh Karki — Graphic Designer',
    headlineLineOne: 'Clear design for',
    headlineLineTwoPrefix: 'thoughtful ',
    headlineLineTwoAccent: 'brands.',
    lead: 'I partner with thoughtful founders and studios to turn complex ideas into calm, human visual systems and digital experiences.',
    primaryCtaLabel: 'Explore my work',
    primaryCtaHref: '#work',
    portraitSlot: {
      slotName: 'hero-portrait',
      imageSrc: '/assets/aistudio/image_6568ca19.png',
      alt: 'Parth Singh Karki standing outdoors against snow-dusted Himalayan hills near Dehradun, Uttarakhand',
      caption: 'Parth Singh Karki',
      aspectLabel: 'Dehradun, Uttarakhand',
    },
    disciplines: [
      {
        name: 'Brand Identity',
        summary:
          'Distinctive marks, bespoke typography, and calm visual worlds built to endure.',
      },
      {
        name: 'Graphics Designer',
        summary:
          'Structured grids, print-inspired rhythm, and expressive hierarchy across screens.',
      },
      {
        name: 'Art Direction',
        summary:
          'Mood, lighting, and visual storytelling shaped with human warmth and restraint.',
      },
      {
        name: 'Digital Design',
        summary:
          'Thoughtful websites and product interfaces where clarity meets tactile motion.',
      },
    ],
    scrollCueLabel: 'Release the magic',
  },
  story: {
    sectionLabel: 'Story',
    chapters: [
      {
        number: '01',
        eyebrow: '01 · The Human',
        titlePrefix: 'Raised where mist meets ',
        titleAccent: 'print.',
        body: 'Growing up in Dehradun between mountain light and neighbourhood print presses taught me to notice the quiet geometry of everyday things. Before I knew what grids or kerning were, I was collecting book spines, railway tickets, and hand-lettered signboards.',
      },
      {
        number: '02',
        eyebrow: '02 · The Builder',
        titlePrefix: 'Craft sharpened by real ',
        titleAccent: 'constraints.',
        body: 'Over the past few years working alongside founders, cultural spaces, and product teams, I learned that great graphic design does more than look composed—it organizes complexity so people immediately understand what matters and feel something true.',
      },
      {
        number: '03',
        eyebrow: '03 · The Creator',
        titlePrefix: 'Curiosity beyond the ',
        titleAccent: 'brief.',
        body: 'Away from client work, I spend evenings experimenting with analog film grain, ambient soundscapes, and expressive type posters. Those side obsessions keep my eye restless and bring small, unexpected moments of magic back into every project.',
      },
    ],
    ctaLabel: 'Explore what I make',
    ctaHref: '#work',
  },
  statement: {
    words: [
      'Good',
      'design',
      'removes',
      'noise',
      'until',
      'only',
      'meaning,',
      'emotion,',
      'and',
      'quiet',
      'wonder',
      'remain.',
    ],
    accentWordIndices: [6, 10],
    caption: 'A design philosophy rooted in Dehradun — built for clarity across print and screen.',
  },
  work: {
    eyebrow: '01 / Selected Work',
    titlePrefix: 'Crafted in light & ',
    titleAccent: 'form.',
    subline:
      'Six brand, editorial, and digital commissions designed to turn layered stories into tactile systems. Select any project to inspect the full case study.',
    scrollHint: 'Scroll to discover',
    exploreLabel: 'Explore project',
    viewAllLabel: 'View all 06 projects',
    closeIndexLabel: 'Back to gallery',
    projects: [
      {
        id: 'fosho-cafe',
        slug: 'fosho-cafe',
        index: '01',
        title: "Fo'Sho Café",
        tagline:
          'Pan Asian and Italian Bistro in Dehradun — everyday visual identity, print menus, posters, and social media campaigns built around warm editorial typography.',
        categories: ['BRANDING', 'PRINT DESIGN', 'SOCIAL MEDIA'],
        year: '2026',
        client: "Fo'Sho Café",
        role: 'Freelance Graphic Designer',
        slotName: 'project-cover-01',
        coverImageSrc: '/assets/aistudio/F_24e888b2.png',
        coverImageAlt:
          "Fo'Sho Café Pan Asian and Italian Bistro promotional poster with 'It's All Foody' typography",
        meshClass: 'project-mesh-1',
        motif: 'botanical',
        brief:
          "Shape a warm, instantly recognisable visual identity for Fo'Sho Café—a Pan Asian and Italian bistro in Dehradun—spanning in-house menus, table posters, packaging, and everyday social media promotions.",
        approach:
          'Paired expressive display serifs and framed photography with rich crimson, roasted terracotta, and warm sand tones so every print piece and Instagram campaign feels cohesive, appetizing, and unmistakable at a glance.',
        deliverables: ['Visual Identity', 'Menus & Print Posters', 'Packaging Graphics', 'Social Media Campaigns'],
        typefacePair: 'Display Serif + Editorial Sans',
        paletteLabels: ['Bistro Crimson', 'Roasted Terracotta', 'Warm Sand'],
      },
      {
        id: 'messi-final-chapter',
        slug: 'the-final-chapter-messi',
        index: '02',
        title: 'The Final Chapter — Messi',
        tagline:
          'Personal tribute poster & editorial triptych celebrating Lionel Messi’s international journey—blending monochrome archival moments with foreground colour compositing.',
        categories: ['POSTER DESIGN', 'PHOTO COMPOSITING', 'PERSONAL PROJECT'],
        year: '2026',
        client: 'Personal Project',
        role: 'Concept, Compositing & Typography',
        slotName: 'project-cover-02',
        coverImageSrc: '/assets/aistudio/Screenshot_20261026_094750_Instagram_1_a03e2038.png',
        coverImageAlt:
          'The Final Chapter — Lionel Messi editorial triptych tribute poster featuring Argentina jerseys 10 and 19',
        meshClass: 'project-mesh-2',
        motif: 'grid',
        brief:
          'A self-initiated visual tribute capturing the quiet gravity and legacy of Lionel Messi’s final chapter in international football, designed for print and Instagram editorial sharing.',
        approach:
          'Constructed a three-panel grayscale archival backdrop framing Messi’s iconic number 10 milestones behind a full-colour foreground composite in the classic number 19 kit alongside the G.O.A.T. motif, anchored by bold editorial serif titling.',
        deliverables: ['Editorial Tribute Poster', 'Multi-Layer Photo Composite', 'Print & Social Layout'],
        typefacePair: 'High-Contrast Serif + Clean Grotesque',
        paletteLabels: ['Archival Monochrome', 'Albiceleste Sky Blue', 'Warm Newsprint Paper'],
      },
      {
        id: 'fosho-special-salad',
        slug: 'fosho-cafe-special-salad',
        index: '03',
        title: "Fo'Sho Café — Special Salad",
        tagline:
          'Second visual series for Fo’Sho Café in Dehradun — layered menu feature and social promo pairing deep burgundy tones, vertical display typography, and fresh bowl cutouts.',
        categories: ['SOCIAL MEDIA', 'MENU PROMO', 'FOOD STYLING'],
        year: '2026',
        client: "Fo'Sho Café",
        role: 'Freelance Graphic Designer',
        slotName: 'project-cover-03',
        coverImageSrc: '/assets/aistudio/Screenshot_20261026_102820_Instagram_1_b27ac09a.png',
        coverImageAlt:
          "Fo'Sho Special Salad promotional graphic featuring a wooden salad bowl over warm sand and deep burgundy vertical serif typography",
        meshClass: 'project-mesh-3',
        motif: 'aurora',
        brief:
          "Extend Fo'Sho Café’s visual system into dish-specific Instagram promos and in-café highlight graphics designed to make everyday menu items stand out on mobile feeds.",
        approach:
          'Balanced a warm sand vertical arch and deep burgundy backdrop against repeating vertical serif lettering and a crisp overhead wooden bowl cutout so the dish pops off the frame at first glance.',
        deliverables: ['Instagram Promo Series', 'Dish Highlight Graphics', 'Typography System', 'Print & Story Adaptations'],
        typefacePair: 'Editorial Display Serif + Condensed Sans',
        paletteLabels: ['Deep Bistro Burgundy', 'Warm Cream Arch', 'Fresh Botanical Green'],
      },
      {
        id: 'lumea-candles',
        slug: 'lumea-candles',
        index: '04',
        title: 'Luméa Candles',
        tagline:
          'Brand identity, amber vessel label design, and launch campaign for a handmade scented candle studio crafted to turn quiet moments into rituals.',
        categories: ['BRAND IDENTITY', 'PACKAGING', 'CAMPAIGN'],
        year: '2026',
        client: 'Luméa (@Bylumea)',
        role: 'Brand, Packaging & Campaign Designer',
        slotName: 'project-cover-04',
        coverImageSrc: '/assets/aistudio/candles__1__ef56974c.png',
        coverImageAlt:
          'Luméa Scented Candles promotional poster featuring an amber wooden-wick candle on folded linen with expressive script and serif typography',
        meshClass: 'project-mesh-4',
        motif: 'monolith',
        brief:
          'Craft an intimate, gift-worthy visual identity, candle jar label, and social launch poster for Luméa—an artisanal handmade scented candle brand built around calm daily rituals.',
        approach:
          'Combined a delicate flame-crowned L monogram and warm parchment vessel label with bold condensed display type, flowing espresso script, and tactile torn-tape callouts set against sunlit linen.',
        deliverables: ['Monogram & Wordmark', 'Amber Jar Label', 'Social Launch Posters', 'Art Direction'],
        typefacePair: 'Condensed Display + Script & Italic Serif',
        paletteLabels: ['Amber Vessel', 'Warm Linen Cream', 'Espresso Umber'],
      },
      {
        id: 'by-lumea-sculptural-series',
        slug: 'by-lumea-sculptural-candles',
        index: '05',
        title: 'By Lumea — Sculptural Reveal',
        tagline:
          'Playful campaign poster for Luméa’s bubble-cube candle collection—pairing a lifted silver cloche reveal, hand-drawn feature callouts, and bold berry-pink contrast.',
        categories: ['POSTER DESIGN', 'PHOTO MANIPULATION', 'SOCIAL MEDIA'],
        year: '2026',
        client: 'Luméa (@Bylumea)',
        role: 'Campaign & Graphic Designer',
        slotName: 'project-cover-05',
        coverImageSrc: '/assets/aistudio/By_Lumea__2__48eb7b24.png',
        coverImageAlt:
          'By Lumea sculptural bubble candle promotional poster featuring a lifted silver cloche over oversized CANDLE serif typography and blush pink tray',
        meshClass: 'project-mesh-5',
        motif: 'cinema',
        brief:
          'Create an eye-catching promotional poster introducing Luméa’s handmade bubble-cube candles—highlighting soothing fragrance, giftable polish, and accessible pricing in one memorable frame.',
        approach:
          'Layered a lifted metallic cloche interacting directly with oversized condensed serif titling, encircled the lit ivory wax candle with dotted orbital guides and playful hand-drawn callout arrows, and anchored it in crisp crimson and blush pink.',
        deliverables: ['Launch Reveal Poster', 'Layered Photo Composite', 'Annotated Feature System', 'Story & Feed Creatives'],
        typefacePair: 'High-Contrast Condensed Serif + Delicate Script',
        paletteLabels: ['Raspberry Crimson', 'Blush Linen Pink', 'Brushed Silver'],
      },
      {
        id: 'lumea-coffee-fragrance',
        slug: 'lumea-coffee-fragrance',
        index: '06',
        title: 'Luméa — Coffee Fragrance',
        tagline:
          'Second campaign drop for Luméa — customizable iced-coffee scented candle feature built with warm cream arches, refined hairline frames, and burgundy editorial serif type.',
        categories: ['CAMPAIGN DESIGN', 'PACKAGING', 'SOCIAL MEDIA'],
        year: '2026',
        client: 'Luméa (@Bylumea._)',
        role: 'Brand, Packaging & Social Designer',
        slotName: 'project-cover-06',
        coverImageSrc: '/assets/aistudio/_Bylumea.__e72150de.png',
        coverImageAlt:
          'Luméa Coffee Fragrance promotional graphic featuring an iced-coffee scented glass candle framed inside a warm sand arch',
        meshClass: 'project-mesh-6',
        motif: 'vessel',
        brief:
          'Showcase Luméa’s customizable iced-coffee scented candle release with an inviting editorial social layout that balances artisanal warmth with clear order callouts.',
        approach:
          'Anchored the clear glass candle inside a minimal sandstone arch and thin curved rule lines, pairing flowing script accents with crisp deep-burgundy serifs and balanced copy.',
        deliverables: ['Product Drop Poster', 'Arch Layout System', 'Custom Candle Callouts', 'Social Carousel Assets'],
        typefacePair: 'Flowing Script + Bold Italic Serif',
        paletteLabels: ['Roast Burgundy', 'Warm Sand Arch', 'Oat Milk Cream'],
      },
    ],
  },
  about: {
    eyebrow: 'About',
    titleLineOne: "A designer's eye.",
    titleLineTwoPrefix: 'A builder’s ',
    titleLineTwoAccent: 'mind.',
    titleLineThree: 'A curious soul.',
    paragraphs: [
      'I’m Parth Singh Karki, an independent graphic designer working out of Dehradun, Uttarakhand. My practice sits between editorial print craft and modern digital systems—helping startups, founders, and cultural brands look unmistakably like themselves.',
      'Whether it’s a brand identity from scratch, a packaging architecture, or a flagship portfolio website, I care deeply about proportion, typography, and the quiet emotional details people remember long after closing the tab.',
    ],
    storyLinkLabel: 'Read the full story',
    linkedinLinkLabel: 'Connect on LinkedIn',
    portraitSlotName: 'about-constellation-portrait',
    portraitImageSrc: '/assets/aistudio/image_61401e8c.png',
    portraitAlt: 'Parth Singh Karki reflected in a circular wooden mirror, framed with an interactive constellation overlay',
  },
  services: {
    eyebrow: 'Services',
    titlePrefix: 'Three ways we build ',
    titleAccent: 'together.',
    pillars: [
      {
        number: '01',
        title: 'Think it through',
        subtitle: 'Strategy · Positioning · UX Systems',
        description:
          'Before a single frame is drawn, we clarify your story, audience, and architecture so every visual decision has a clear reason to exist.',
      },
      {
        number: '02',
        title: 'Make it distinct',
        subtitle: 'Brand Identity · Art Direction · Editorial UI',
        description:
          'Bespoke typography, cohesive color systems, packaging, and expressive layouts crafted to stand apart from generic templates.',
      },
      {
        number: '03',
        title: 'Bring it to life',
        subtitle: 'Interactive Web · Motion · Print Craft',
        description:
          'Translating static design systems into fluid digital experiences, tactile prototypes, and print-ready production files.',
      },
    ],
  },
  resume: {
    eyebrow: 'Resume',
    titlePrefix: 'Experience & ',
    titleAccent: 'credentials.',
    roleLine: 'Graphic Designer · UI/UX Designer',
    downloadLabel: 'Download resume',
    fileUrl: '/assets/aistudio/Graphic_Designer_Resume_e37c71d3',
    profile:
      'Good design is noticed in a second and remembered for years, and that is the standard I design to. Having worked with a fintech startup, a growing brand studio, a local café, and a university design team, I know how to make a brand look sharp whether on a phone screen or a printed banner. I welcome constructive feedback, respect deadlines, and thrive on turning a rough brief into work people talk about.',
    experience: [
      {
        id: 'flextenure',
        index: '01',
        role: 'Graphic Designer',
        company: 'FlexTenure',
        context: 'Fintech Startup',
        location: 'Remote',
        impactMetric: '5 → 2 days',
        impactLabel: 'Campaign turnaround with reusable templates',
        skillsUsed: [
          'Branding',
          'Typography',
          'Layout',
          'Social Media Design',
          'Figma',
          'Adobe Illustrator',
          'Canva (Brand Certified)',
          'Attention to Detail',
          'Deadline Discipline',
        ],
        highlights: [
          'Gave a fintech brand a clear, trustworthy look across social media, marketing graphics, and presentations.',
          'Turned complicated financial ideas into simple visuals customers could understand in seconds.',
          'Built a reusable template system that kept every campaign consistent and cut turnaround from 5 days to 2.',
          'Partnered with product and marketing teams to deliver campaigns on schedule.',
        ],
      },
      {
        id: 'indeeva',
        index: '02',
        role: 'Graphic Designer',
        company: 'Indeeva',
        context: 'Startup',
        location: 'Remote',
        impactMetric: 'Web + Print',
        impactLabel: 'Production-ready identity & marketing collateral',
        skillsUsed: [
          'Branding',
          'Logo Design',
          'Layout',
          'Print Design',
          'Social Media Design',
          'Adobe Illustrator',
          'Figma',
          'Framer',
          'Creative Direction',
          'Client Communication',
        ],
        highlights: [
          'Shaped the visual identity of a growing startup, from branding to social media and marketing content.',
          'Delivered web and print-ready files with quick, clean revisions so feedback never slowed the team down.',
          'Took ideas from rough brief to final artwork while collaborating directly with the core team.',
        ],
      },
      {
        id: 'fosho-cafe',
        index: '03',
        role: 'Freelance Graphic Designer',
        company: 'Fosho Café',
        context: 'Hospitality Brand',
        location: 'Dehradun',
        impactMetric: 'Print + Social',
        impactLabel: 'Cohesive everyday brand recognition',
        skillsUsed: [
          'Branding',
          'Typography',
          'Packaging',
          'Print Design',
          'Social Media Design',
          'Affinity',
          'Adobe Illustrator',
          'Canva (Brand Certified)',
          'Client Communication',
          'User-Centered Design',
        ],
        highlights: [
          'Created posters, social media posts, and promotional graphics that gave the café a warm, recognisable personality.',
          'Kept every design consistent across print and online so customers recognized the café at a glance.',
          'Delivered cohesive collateral with clear client communication and fast iterations.',
        ],
      },
    ],
    selectedProjects: [
      {
        experienceId: 'fosho-cafe',
        title: 'Fosho Café',
        focus: 'Branding & Promotions',
        summary:
          "Designed the café's everyday visuals—from menus to posters and social media posts—giving a local café a consistent look that is easy to recognise.",
      },
      {
        experienceId: 'flextenure',
        title: 'FlexTenure',
        focus: 'Fintech Campaign Visuals',
        summary:
          'Turned complex financial topics into simple, trustworthy graphics for social media and marketing campaigns, helping the brand feel credible and approachable.',
      },
      {
        experienceId: 'indeeva',
        title: 'Indeeva',
        focus: 'Branding & Promotions',
        summary:
          'Designed posters and pamphlets with appealing visual hierarchy to support the startup’s growth and connect its audience with the brand.',
      },
    ],
    skills: [
      {
        label: 'Design',
        items: [
          'Branding',
          'Logo Design',
          'Typography',
          'Layout',
          'Packaging',
          'Social Media Design',
          'Print Design',
        ],
      },
      {
        label: 'Tools',
        items: [
          'Adobe Illustrator',
          'Figma',
          'Framer',
          'Affinity',
          'Canva (Brand Certified)',
        ],
      },
      {
        label: 'Working Style',
        items: [
          'Creative Direction',
          'Client Communication',
          'Attention to Detail',
          'Deadline Discipline',
          'User-Centered Design',
        ],
      },
    ],
    education: {
      degree: 'Bachelor in Design / UI-UX',
      institution: 'DIT University',
      period: '2025 – 2029',
    },
    awards: [
      {
        title: 'Bharatiya Antriksh Hackathon',
        issuer: 'ISRO',
        year: '2026',
        note: 'Collaborated on user-centered visual communication and interface design for a national space-technology challenge.',
      },
      {
        title: 'Industrial Design Problem',
        issuer: 'IIT Bombay',
        year: '2026',
        note: 'Tackled an applied industrial and product design brief emphasizing clarity, ergonomics, and systems thinking.',
      },
      {
        title: 'Canva Brand Certification',
        issuer: 'Canva',
        year: '2026',
        note: 'Verified proficiency in scalable brand systems, template governance, and rapid multi-channel brand consistency.',
      },
      {
        title: 'Elite Hack 1.0',
        issuer: 'Elite Coders',
        year: '2025',
        note: 'Designed product flows, branding, and pitch visuals under rapid hackathon deadlines.',
      },
      {
        title: 'UX Sprint',
        issuer: 'Unstop',
        year: '2025',
        note: 'Completed intensive user-research synthesis, wireframing, and rapid UI prototyping sprint.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    titlePrefix: 'A little ',
    titleAccent: 'clarity.',
    closingPrompt: 'Have something else in mind?',
    closingCtaLabel: "Let's talk",
    items: [
      {
        id: 'faq-1',
        question: 'Do you handle both brand identity and interactive web design?',
        answer:
          'Yes. Most projects pair brand strategy, visual identity, and custom editorial web or product design so the story feels cohesive from first mark to final screen.',
      },
      {
        id: 'faq-2',
        question: 'Who do you typically work with?',
        answer:
          'I partner primarily with early-stage founders, independent studios, boutique consumer brands, and design-led teams looking for high-craft visual direction without agency overhead.',
      },
      {
        id: 'faq-3',
        question: 'How does a project usually start?',
        answer:
          'Send a quick note with what you are building and your rough timeline. We’ll have a relaxed 25-minute intro call to align on goals, scope, and fit before putting together a clear proposal.',
      },
      {
        id: 'faq-4',
        question: 'How do we collaborate across timezones from Dehradun?',
        answer:
          'I work asynchronously with clear milestone walkthroughs, shared Figma workspaces, and overlap windows for US, European, and Indian teams so communication always feels effortless.',
      },
      {
        id: 'faq-5',
        question: 'Can you help define the scope if we only have a rough idea?',
        answer:
          'Absolutely. Many clients arrive with a product vision or feeling rather than a formal brief—pillar 01 is built specifically to shape that raw direction into an actionable roadmap.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    titlePrefix: "Let's make a little ",
    titleAccent: 'magic.',
    subline:
      'Currently booking select brand identity, editorial, and interactive design commissions for 2026.',
    copyEmailLabel: 'Copy email',
    copiedEmailLabel: 'Copied',
    copyPhoneLabel: 'Copy number',
    copiedPhoneLabel: 'Copied',
  },
  footer: {
    copyright: '© 2026 Parth Singh Karki',
    craftedNote: 'Crafted with intention',
    backToTopLabel: 'Back to top',
    replayIntroLabel: 'Replay intro',
  },
};
