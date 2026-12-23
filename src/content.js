const img = (name) => '/assets/images/' + name;

export const SERVICES = [
  {
    slug: 'web-design-development',
    order: 1,
    featuredOnHome: true,
    icon: img('programming.svg'),
    title: 'Web Design & Development',
    shortDescription: 'Create a professional website that communicates your value and helps potential customers take the next step.',
    body: 'Create a professional website that communicates your value and helps potential customers take the next step.',
    image: img('service_3-768x512.jpg'),
    detailImage: img('service_1-768x432.jpg'),
    href: '/our-services/web-design-development',
    seoTitle: 'Web Design & Development | Efritin Digital',
    seoDescription: 'Custom, responsive websites built around your business goals to turn visitors into enquiries.',
    heroSubtitle: 'Create a fast, credible website that clearly communicates your value and guides visitors to take action.',
    overviewEyebrow: 'Service overview',
    overviewTitle: 'Websites built around clarity, trust and conversion',
    overviewBody: 'Your website is often the first impression a customer has of your business. We design and build websites that look polished on every screen, explain what you offer clearly, and make it effortless for people to get in touch or buy.',
    extendedBody: 'Whether you are launching a new business or replacing an outdated site, we focus on clean structure, responsive layouts, solid technical foundations, and straightforward content updates.',
    deliverablesTitle: 'What is included',
    deliverables: [
      { icon: img('uxui.svg'), meta: '01', title: 'Structure & UX Planning', body: 'Clear page hierarchy, intuitive navigation and user journeys shaped around what your customers look for first.' },
      { icon: img('programming.svg'), meta: '02', title: 'Responsive Build', body: 'Clean front-end development that adapts smoothly across desktop, tablet and mobile devices.' },
      { icon: img('system.svg'), meta: '03', title: 'Speed & On-Page SEO', body: 'Optimised page structure, metadata, accessible markup and fast load times from day one.' },
      { icon: img('brand.svg'), meta: '04', title: 'Easy Content Handover', body: 'Flexible page sections and clear guidance so you can update copy, services and offers without hassle.' }
    ],
    outcomesTitle: 'How this helps your business',
    outcomes: [
      'Present a trustworthy, professional brand online',
      'Guide visitors naturally toward enquiries, bookings or sales',
      'Deliver a smooth experience on mobile and desktop screens',
      'Launch with clean technical SEO and analytics tracking in place'
    ],
    sidebarTitle: 'Planning a new website or refresh?',
    sidebarBody: 'Share your goals and current site if you have one. We’ll recommend a clear scope and timeline.',
    sidebarCtaLabel: 'Discuss your website',
    processEyebrow: 'How we build',
    processTitle: 'From first conversation to launch',
    processSteps: [
      { meta: '01', title: 'Discovery & Scope', body: 'We learn about your customers, key services and what success looks like for your website.' },
      { meta: '02', title: 'Wireframes & Copy', body: 'We map out the pages, messaging hierarchy and calls to action before visual build begins.' },
      { meta: '03', title: 'Design & Development', body: 'We craft the visual system and build responsive pages with speed and accessibility in mind.' },
      { meta: '04', title: 'Testing & Launch', body: 'We check forms, links, mobile layout and search basics before taking your site live.' }
    ],
    faqEyebrow: 'Web design FAQs',
    faqTitle: 'Common questions about website projects',
    faqs: [
      { title: 'How long does a typical website take?', body: 'Most small-business websites take between 3 and 6 weeks depending on the number of pages and how quickly content is ready.' },
      { title: 'Can you redesign my existing website?', body: 'Yes. We can review what is working, refresh the structure and design, and preserve important links and search visibility.' },
      { title: 'Will my website work properly on mobile phones?', body: 'Every website we build is responsive from the ground up and tested across mobile, tablet and desktop viewports.' },
      { title: 'Can you help with website copy and images?', body: 'Yes. We help refine page messaging for clarity and guide you on photography, graphics and layout.' }
    ],
    bottomCtaEyebrow: 'Start your website project',
    bottomCtaTitle: 'Ready for a website that works harder?',
    bottomCtaBody: 'Tell us about your business and what you want your site to achieve.',
    bottomCtaLabel: 'Request a consultation'
  },
  {
    slug: 'digital-marketing',
    order: 2,
    featuredOnHome: true,
    icon: img('digital.svg'),
    title: 'Digital Marketing',
    shortDescription: 'Strengthen your online visibility and connect your business with the people you want to reach.',
    body: 'Strengthen your online visibility and connect your business with the people you want to reach.',
    image: img('service_6-768x512.jpg'),
    detailImage: img('service_4-768x512.jpg'),
    href: '/our-services/digital-marketing',
    seoTitle: 'Digital Marketing | Efritin Digital',
    seoDescription: 'Practical digital marketing to improve visibility, attract qualified leads and grow consistently.',
    heroSubtitle: 'Strengthen your online visibility and connect your business with the customers most likely to need you.',
    overviewEyebrow: 'Service overview',
    overviewTitle: 'Focused marketing built for real customer enquiries',
    overviewBody: 'Being online is only useful if the right people can find and trust you. We build practical marketing plans combining search visibility, social presence and targeted campaigns without wasted spend or unnecessary jargon.',
    extendedBody: 'Every campaign is aligned with your budget, audience and capacity so you know which channels are driving attention, enquiries and repeat business.',
    deliverablesTitle: 'What is included',
    deliverables: [
      { icon: img('strategy.svg'), meta: '01', title: 'Channel & Audience Plan', body: 'Identify where your customers spend time and prioritise the channels with the strongest return.' },
      { icon: img('digital.svg'), meta: '02', title: 'Search & Local Visibility', body: 'Improve how your business shows up in search results and local listings when customers are actively looking.' },
      { icon: img('brand.svg'), meta: '03', title: 'Content & Social Support', body: 'Consistent, on-brand messaging and creative assets tailored to your audience and offers.' },
      { icon: img('pie-chart.svg'), meta: '04', title: 'Campaign Tracking', body: 'Clear monthly summaries showing reach, clicks, enquiries and practical next adjustments.' }
    ],
    outcomesTitle: 'How this helps your business',
    outcomes: [
      'Increase visibility among local and target-market buyers',
      'Keep messaging consistent across search, web and social channels',
      'Focus budget on campaigns with measurable enquiry potential',
      'Receive plain-English reporting on what is working each month'
    ],
    sidebarTitle: 'Want to reach more customers?',
    sidebarBody: 'Tell us who you serve and what you want to promote. We’ll map out realistic next steps.',
    sidebarCtaLabel: 'Plan your marketing',
    processEyebrow: 'How we work',
    processTitle: 'A disciplined marketing rhythm',
    processSteps: [
      { meta: '01', title: 'Audit & Positioning', body: 'We review your current presence, competitors and core customer value proposition.' },
      { meta: '02', title: 'Channel Strategy', body: 'We select the right mix of search, content and campaigns for your goals and budget.' },
      { meta: '03', title: 'Launch & Creative', body: 'We prepare copy, visuals and tracking links, then roll out campaigns cleanly.' },
      { meta: '04', title: 'Measure & Refine', body: 'We review performance data regularly and adjust targeting and messaging based on results.' }
    ],
    faqEyebrow: 'Marketing FAQs',
    faqTitle: 'Common questions about digital marketing',
    faqs: [
      { title: 'Which marketing channels do you recommend?', body: 'It depends on your business model and audience. We recommend only the channels—such as local SEO, search ads or social media—that match your goals.' },
      { title: 'Do I need a large ad budget to start?', body: 'No. We help small businesses start with focused, manageable budgets and scale once results are proven.' },
      { title: 'Can you work alongside my existing website?', body: 'Yes, and if landing pages need clearer calls to action or tracking before campaigns start, we can help improve those too.' },
      { title: 'How will I know if campaigns are working?', body: 'We track clear metrics like enquiries, traffic quality and conversions and walk you through them in plain language.' }
    ],
    bottomCtaEyebrow: 'Grow your reach',
    bottomCtaTitle: 'Let’s put your business in front of the right people',
    bottomCtaBody: 'Share your goals and we’ll discuss a practical marketing plan.',
    bottomCtaLabel: 'Request a consultation'
  },
  {
    slug: 'data-analysis',
    order: 3,
    featuredOnHome: true,
    icon: img('pie-chart.svg'),
    title: 'Data Analysis',
    shortDescription: 'Turn business information into clear reports and useful insights to support better decisions.',
    body: 'Turn business information into clear reports and useful insights to support better decisions.',
    image: img('service_7-768x432.jpg'),
    detailImage: img('service_5-768x502.jpg'),
    href: '/our-services/data-analysis',
    seoTitle: 'Data Analysis | Efritin Digital',
    seoDescription: 'Turn spreadsheets, sales logs and web analytics into clear dashboards and actionable business insight.',
    heroSubtitle: 'Turn scattered business data into clear reports and practical insights that support smarter decisions.',
    overviewEyebrow: 'Service overview',
    overviewTitle: 'Clear reporting without spreadsheet guesswork',
    overviewBody: 'Most businesses already collect valuable information across sales records, website analytics, customer enquiries and operations—but lack the time to turn it into clear answers. We clean, structure and analyse your data so you can spot trends early and act with confidence.',
    extendedBody: 'From one-off performance reviews to recurring visual dashboards, we focus on the numbers that actually matter to your revenue, costs and customer retention.',
    deliverablesTitle: 'What is included',
    deliverables: [
      { icon: img('system.svg'), meta: '01', title: 'Data Cleaning & Setup', body: 'Bring together messy spreadsheets, exports and tracking tools into one reliable structure.' },
      { icon: img('pie-chart.svg'), meta: '02', title: 'KPI Dashboards', body: 'Visual, easy-to-scan summaries of sales, enquiries, marketing ROI and operational trends.' },
      { icon: img('strategy.svg'), meta: '03', title: 'Customer & Trend Insight', body: 'Identify your highest-performing services, seasonal patterns and drop-off points.' },
      { icon: img('digital.svg'), meta: '04', title: 'Actionable Recommendations', body: 'Plain-language findings highlighting what the numbers mean and what to do next.' }
    ],
    outcomesTitle: 'How this helps your business',
    outcomes: [
      'Save hours spent manually combining spreadsheets every week',
      'Understand which products, services and channels drive profit',
      'Spot dips or opportunities early with clear KPI tracking',
      'Make confident pricing, stock and marketing decisions backed by facts'
    ],
    sidebarTitle: 'Need clearer visibility of your numbers?',
    sidebarBody: 'Tell us what data you currently have and the questions you want answered.',
    sidebarCtaLabel: 'Book a data review',
    processEyebrow: 'Our process',
    processTitle: 'From raw records to clear answers',
    processSteps: [
      { meta: '01', title: 'Define Key Questions', body: 'We start with the business decisions you need to make rather than drowning you in charts.' },
      { meta: '02', title: 'Audit & Clean Data', body: 'We check your sources, fix inconsistencies and align definitions across platforms.' },
      { meta: '03', title: 'Analyse & Visualise', body: 'We uncover patterns and build clean reports or dashboards tailored to your team.' },
      { meta: '04', title: 'Review & Apply', body: 'We walk through the findings together and help turn insights into practical actions.' }
    ],
    faqEyebrow: 'Data analysis FAQs',
    faqTitle: 'Common questions about data projects',
    faqs: [
      { title: 'What kind of data can you work with?', body: 'We work with spreadsheets, CSV exports, website and marketing analytics, booking logs and CRM or e-commerce data.' },
      { title: 'Do we need expensive BI software?', body: 'Not necessarily. We match the reporting format to your team—whether that is a clean dashboard, automated spreadsheet or executive summary.' },
      { title: 'Can you help if our data is currently disorganised?', body: 'Yes. Cleaning and structuring inconsistent records is one of the first steps we handle.' },
      { title: 'Is our business data kept confidential?', body: 'Yes. We treat all client records strictly confidentially and work only with the data needed for your project.' }
    ],
    bottomCtaEyebrow: 'Make smarter decisions',
    bottomCtaTitle: 'Turn your business data into clarity',
    bottomCtaBody: 'Share the questions you want to answer and we’ll propose a practical way forward.',
    bottomCtaLabel: 'Request a consultation'
  }
];

export const PROJECTS = [
  {
    slug: 'man-with-a-van-manchester',
    order: 1,
    featuredOnHome: true,
    title: 'Man with a Van Manchester',
    category: 'Web Design',
    client: 'Man with a Van Manchester',
    year: '2025',
    image: img('project_15-1024x768.jpg'),
    href: '/case-studies/man-with-a-van-manchester',
    summary: 'A conversion-focused local service website built to make booking enquiries fast on mobile.',
    challenge: 'Customers looking for local removals often browse from a mobile phone and want quick pricing clarity and an immediate way to request a quote.',
    solution: 'We restructured the site around clear service options, trust signals, local coverage details, and streamlined quote enquiry calls to action.',
    results: [
      'Clearer service breakdown for residential and commercial moves',
      'Mobile-first layout designed for fast quote enquiries',
      'Clean local SEO structure across Greater Manchester service areas'
    ],
    servicesUsed: ['Web Design & Development', 'Local SEO']
  },
  {
    slug: 'hairniluxe',
    order: 2,
    featuredOnHome: true,
    title: 'Hairniluxe',
    category: 'Digital Marketing',
    client: 'Hairniluxe',
    year: '2025',
    image: img('project_14-1024x768.jpg'),
    href: '/case-studies/hairniluxe',
    summary: 'Targeted digital marketing and social positioning to grow brand awareness and product demand.',
    challenge: 'Standing out in a crowded beauty market required consistent creative messaging and clearer campaign tracking across social channels.',
    solution: 'We aligned content pillars, refined audience targeting, and introduced structured reporting around reach, clicks and customer enquiries.',
    results: [
      'Consistent campaign messaging across core social channels',
      'Clearer visibility of top-performing product promotions',
      'Actionable monthly reporting to guide ad spend'
    ],
    servicesUsed: ['Digital Marketing', 'Campaign Analytics']
  },
  {
    slug: 'seis-collection',
    order: 3,
    featuredOnHome: true,
    title: 'Seis Collection',
    category: 'Web Design',
    client: 'Seis Collection',
    year: '2025',
    image: img('project_13-1024x736.jpg'),
    href: '/case-studies/seis-collection',
    summary: 'A clean, modern storefront experience showcasing products with effortless navigation.',
    challenge: 'Visitors needed a fast, distraction-free browsing flow that reflected the brand aesthetic and worked smoothly on mobile devices.',
    solution: 'We designed an editorial product showcase with intuitive category navigation, fast-loading imagery and clear purchase pathways.',
    results: [
      'Refined visual presentation aligned with brand identity',
      'Simplified product discovery across desktop and mobile',
      'Optimised page performance and metadata structure'
    ],
    servicesUsed: ['Web Design & Development', 'UX Planning']
  },
  {
    slug: 'merryhub360',
    order: 4,
    featuredOnHome: true,
    title: 'Merryhub360',
    category: 'Data Analysis',
    client: 'Merryhub360',
    year: '2025',
    image: img('project_12-1024x731.jpg'),
    href: '/case-studies/merryhub360',
    summary: 'Structured performance reporting turning operational and customer logs into clear KPIs.',
    challenge: 'Tracking activity across multiple exports and spreadsheets made weekly performance reviews slow and inconsistent.',
    solution: 'We consolidated raw data sources, standardised metrics, and built clear visual summaries highlighting trends and actionable next steps.',
    results: [
      'Single source of truth replacing manual weekly spreadsheet merges',
      'Clear visibility of customer trends and operational bottlenecks',
      'Faster leadership review with plain-English KPI summaries'
    ],
    servicesUsed: ['Data Analysis', 'KPI Reporting']
  }
];

export const POSTS = [
  {
    slug: 'what-small-business-websites-need-above-the-fold',
    title: 'What Small Business Websites Actually Need Above the Fold',
    category: 'Web Design',
    date: '12 Dec 2026',
    readTime: '4 min read',
    authorName: 'Efritin Digital Team',
    authorRole: 'Web & UX Practice',
    featured: true,
    image: img('blog_12-1024x683.jpg'),
    href: '/news/what-small-business-websites-need-above-the-fold',
    excerpt: 'Visitors decide in seconds whether your business can help them. Here is how to structure your opening headline, proof and call to action.',
    tags: ['Web Design', 'UX', 'Conversion'],
    body: [
      'When a potential customer lands on your homepage, they are usually trying to answer three quick questions: what do you do, who is it for, and what should I do next?',
      'Many small business websites bury those answers under vague slogans or oversized carousels. A clear, specific headline paired with a plain-English summary immediately builds confidence.',
      'Just as important is giving visitors one obvious next step—whether that is booking a consultation, requesting a quote, or exploring your core services—without competing buttons pulling attention in five directions.',
      'Before worrying about complex animations or extra pages, verify that your opening screen reads cleanly on a mobile phone and loads quickly over everyday connections.'
    ]
  },
  {
    slug: 'practical-digital-marketing-for-local-businesses',
    title: 'Practical Digital Marketing for Local Businesses on a Focused Budget',
    category: 'Digital Marketing',
    date: '04 Dec 2026',
    readTime: '5 min read',
    authorName: 'Efritin Digital Team',
    authorRole: 'Growth & Search',
    featured: false,
    image: img('blog_11-1024x683.jpg'),
    href: '/news/practical-digital-marketing-for-local-businesses',
    excerpt: 'You do not need to be on every social platform at once. Focus on the channels where high-intent customers are already searching.',
    tags: ['Digital Marketing', 'Local SEO', 'Small Business'],
    body: [
      'Small businesses often feel pressured to post daily on every social network, run paid ads, and publish long newsletters simultaneously. Usually, spreading effort too thin leads to burnout without clear results.',
      'A steadier approach starts with intent: make sure people actively searching for your service in your area can find accurate information, reviews, and an easy contact path.',
      'Once your search profile and core service pages are solid, layer on one or two focused campaigns—measuring actual enquiries rather than vanity impressions.'
    ]
  },
  {
    slug: 'turning-messy-spreadsheets-into-useful-weekly-decisions',
    title: 'Turning Messy Spreadsheets Into Useful Weekly Decisions',
    category: 'Data Analysis',
    date: '25 Nov 2026',
    readTime: '4 min read',
    authorName: 'Efritin Digital Team',
    authorRole: 'Data & Insights',
    featured: false,
    image: img('blog_10-1024x683.jpg'),
    href: '/news/turning-messy-spreadsheets-into-useful-weekly-decisions',
    excerpt: 'Good reporting does not require enterprise software. Start by cleaning key records and tracking five numbers that matter.',
    tags: ['Data Analysis', 'KPIs', 'Operations'],
    body: [
      'Most growing businesses already sit on useful data inside booking logs, invoices, CRM exports, and website analytics—but inconsistent naming and duplicate rows get in the way.',
      'Before building any chart, standardise dates, service categories, and lead sources. Even a modest cleanup immediately reveals which services carry your margin and where enquiries drop off.',
      'Aim for a concise weekly or monthly view that prompts a concrete decision—adjusting ad spend, following up stalled quotes, or refining pricing.'
    ]
  },
  {
    slug: 'preparing-your-website-before-running-paid-ads',
    title: '5 Checks to Run on Your Website Before Spending on Ads',
    category: 'Digital Marketing',
    date: '14 Nov 2026',
    readTime: '3 min read',
    authorName: 'Efritin Digital Team',
    authorRole: 'Web & Growth',
    featured: false,
    image: img('blog_9-1024x683.jpg'),
    href: '/news/preparing-your-website-before-running-paid-ads',
    excerpt: 'Paid clicks only convert when the destination page matches the promise of the ad and makes getting in touch effortless.',
    tags: ['Landing Pages', 'Digital Marketing', 'Conversion'],
    body: [
      'Sending paid traffic to a generic homepage or slow mobile page is one of the fastest ways to waste marketing budget.',
      'Match each campaign to a focused service page, test every form submission on mobile, and verify that analytics events record enquiries accurately before launching.'
    ]
  }
];

export const FAQS = [
  { title: 'What services does Efritin Digital offer?', body: 'We offer web design, digital marketing and data analysis.', showOnHome: true },
  { title: 'Do you work with startups or only established businesses?', body: 'We work with individuals, startups, small and medium sized businesses, and established organisations.', showOnHome: true },
  { title: 'Do you manage social media accounts?', body: 'We can discuss the platforms, content and level of support that would suit your business.', showOnHome: true },
  { title: 'Do I need technical knowledge to work with you?', body: 'No. We’ll explain the process clearly and guide you through each step.', showOnHome: true },
  { title: 'Can I request more than one service?', body: 'Yes. Tell us about your goals and we can discuss the combination of services that makes sense.', showOnHome: true },
  { title: 'How much do your services cost?', body: 'Costs depend on the scope and requirements of each project. Get in touch for a tailored proposal.', showOnHome: true },
  { title: 'How do I get started?', body: 'Contact us with a brief description of your project and what you would like to achieve.', showOnHome: true },
  { title: 'Can I contact you directly?', body: 'Yes. Email us at info@efritindigital.co.uk or call +44 (0)7366683331.', showOnHome: true }
];

export const TESTIMONIALS = [
  { quote: 'Your staff is very courteous and quick to respond to any service call we might have. Highly recommended.', name: 'Jane Cooper', role: 'Google Co-Founder' },
  { quote: 'Their fresh perspective and innovative strategies have given our business a much-needed revamp.', name: 'Anna Perry', role: 'Director of Recon' },
  { quote: 'They have not only met our expectations but exceeded them in every project. We give a big thumbs up!', name: 'Andrew Doe', role: 'CEO of Rondu' }
];

export const CALCULATOR = {
  eyebrow: 'Project Cost Calculator',
  title: 'Configure your service & see an instant estimate',
  body: 'Start by choosing the service you need, select the project type, and toggle any add-on features. Your total updates live in pounds (£).',
  currency: 'GBP',
  services: [
    {
      id: 'website',
      title: 'Website Development',
      subtitle: 'Business websites, e-commerce stores, LMS portals & SaaS apps',
      icon: img('programming.svg'),
      typesLabel: 'What kind of website do you need?',
      types: [
        {
          id: 'business-website',
          title: 'Business Website',
          price: 755,
          badge: 'Most Popular',
          description: 'Professional multi-page company website built for clarity, trust, and enquiries.',
          includes: ['Up to 5 custom pages', 'Mobile-responsive build', 'Enquiry form & SEO basics']
        },
        {
          id: 'ecommerce',
          title: 'Ecommerce',
          price: 1350,
          description: 'Online storefront with product catalogue, shopping cart, and secure checkout.',
          includes: ['Product catalogue & filters', 'Cart & checkout flow', 'Order & stock management']
        },
        {
          id: 'lms',
          title: 'Learning Management System',
          price: 1850,
          description: 'Structured e-learning platform with courses, student logins, quizzes, and tracking.',
          includes: ['Course & lesson builder', 'Student accounts & progress', 'Quizzes & certificates']
        },
        {
          id: 'saas',
          title: 'SAAS',
          price: 2950,
          description: 'Custom web application with user dashboards, authentication, and subscription billing.',
          includes: ['Auth & role permissions', 'Custom user dashboard', 'API & subscription setup']
        }
      ],
      addons: [
        { id: 'extra-pages', title: 'Extra Pages Pack (+5 pages)', price: 120, description: 'Additional custom-designed service, landing, or team pages.' },
        { id: 'booking-system', title: 'Online Booking & Calendar', price: 180, description: 'Appointment scheduling with automated email confirmations.' },
        { id: 'payment-gateway', title: 'Payment Gateway (Stripe / PayPal)', price: 210, description: 'Accept one-off payments, deposits, or recurring plans.' },
        { id: 'cms-blog', title: 'CMS & Blog Publishing (Sanity)', price: 160, description: 'Edit pages, services, and blog posts anytime without code.' },
        { id: 'multi-language', title: 'Multi-Language Support', price: 240, description: 'Localised language switcher for international customers.' },
        { id: 'seo-analytics', title: 'On-Page SEO & GA4 Analytics', price: 140, description: 'Metadata, XML sitemap, Search Console, and conversion tracking.' },
        { id: 'live-chat', title: 'Live Chat / WhatsApp Integration', price: 75, description: 'Instant messaging widget connected directly to your team.' },
        { id: 'speed-security', title: 'Speed & Security Hardening', price: 110, description: 'Asset optimisation, caching headers, and form spam protection.' },
        { id: 'copywriting', title: 'Conversion Copywriting', price: 195, description: 'Clear, persuasive copy written for your core pages.' },
        { id: 'priority-delivery', title: 'Priority Express Delivery', price: 250, description: 'Accelerated build sprint with dedicated priority turnaround.' }
      ]
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      subtitle: 'Local SEO, social growth & conversion-focused ad campaigns',
      icon: img('digital.svg'),
      typesLabel: 'Which marketing focus fits your goal?',
      types: [
        {
          id: 'local-seo',
          title: 'Local SEO & Visibility Starter',
          price: 450,
          badge: 'Best Value',
          description: 'Strengthen local search rankings, Google Business Profile, and key service pages.',
          includes: ['Google Business optimisation', 'Local keyword map', 'On-page SEO fixes']
        },
        {
          id: 'social-growth',
          title: 'Social & Content Growth',
          price: 690,
          description: 'Consistent branded messaging, content calendar, and targeted audience outreach.',
          includes: ['Monthly content calendar', 'Custom post graphics', 'Performance summary']
        },
        {
          id: 'paid-campaigns',
          title: 'Full-Funnel Paid Campaigns',
          price: 980,
          description: 'Targeted Google & social ad campaigns engineered for qualified customer enquiries.',
          includes: ['Campaign & ad-set build', 'Conversion tracking setup', 'Ongoing bid & copy tuning']
        }
      ],
      addons: [
        { id: 'landing-page', title: 'Dedicated Campaign Landing Page', price: 220, description: 'Focused offer page built to convert paid clicks.' },
        { id: 'competitor-audit', title: 'Competitor & Keyword Deep-Dive', price: 130, description: 'Detailed benchmark report against local competitors.' },
        { id: 'email-automation', title: 'Email Lead Nurturing Sequence', price: 175, description: 'Automated welcome and follow-up email templates.' },
        { id: 'creative-pack', title: 'Ad Creative & Short Video Pack', price: 210, description: 'Custom static and short-form reel assets for campaigns.' }
      ]
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis',
      subtitle: 'Clean spreadsheets, KPI dashboards & actionable business insight',
      icon: img('pie-chart.svg'),
      typesLabel: 'What kind of data support do you need?',
      types: [
        {
          id: 'data-audit',
          title: 'Data Cleanup & Audit',
          price: 490,
          badge: 'Quick Start',
          description: 'Consolidate messy spreadsheets and exports into a single clean, reliable dataset.',
          includes: ['Deduplication & formatting', 'Unified metric definitions', 'Plain-English findings brief']
        },
        {
          id: 'kpi-dashboard',
          title: 'KPI Dashboard & Reporting',
          price: 850,
          description: 'Visual dashboard tracking sales, enquiries, marketing ROI, and operational trends.',
          includes: ['Interactive KPI views', 'Refreshable data pipeline', 'Team walkthrough session']
        },
        {
          id: 'forecasting-pack',
          title: 'Full Analytics & Forecasting',
          price: 1450,
          description: 'Multi-source analytics model covering retention, seasonality, and revenue projections.',
          includes: ['Cross-platform data model', 'Trend & revenue forecast', 'Executive action roadmap']
        }
      ],
      addons: [
        { id: 'ga4-gtm', title: 'GA4 & Tag Manager Setup', price: 150, description: 'Accurate event and form-submission tracking on your site.' },
        { id: 'crm-connector', title: 'CRM / E-Commerce Data Sync', price: 230, description: 'Connect Stripe, Shopify, or booking logs into your reports.' },
        { id: 'monthly-review', title: 'Monthly Executive Review Call', price: 140, description: 'Guided walkthrough of numbers and next-step actions.' }
      ]
    }
  ]
};

export const SITE = {
  brand: 'Efritin Digital',
  tagline: 'Your Digital Partner for Business Growth',
  logo: img('efritin-logo.png'),
  defaultTitle: 'Efritin Digital | Your Digital Partner for Business Growth',
  defaultDescription: 'Web design, digital marketing and data analysis for small businesses ready to grow.',
  headerCta: { label: 'Get In Touch', href: '/contact' },
  nav: [
    { label: 'Home', href: '/' },
    {
      label: 'Services',
      href: '/our-services',
      children: [
        ...SERVICES.map(({ title, href }) => ({ label: title, href })),
        { label: 'Project Cost Calculator', href: '/calculator' }
      ]
    },
    { label: 'About', href: '/about-us' },
    { label: 'Our Work', href: '/case-studies' },
    { label: 'Blog', href: '/news' },
    { label: 'Contact', href: '/contact' }
  ],
  footerLinks: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/our-services' },
    { label: 'Cost calculator', href: '/calculator' },
    { label: 'About us', href: '/about-us' },
    { label: 'Our work', href: '/case-studies' },
    { label: 'Blog', href: '/news' },
    { label: 'Contact', href: '/contact' }
  ],
  footerCtaEyebrow: 'YOUR DIGITAL PARTNER FOR BUSINESS GROWTH',
  footerCtaTitle: 'Let’s talk',
  footerCtaButton: { label: 'Tell us about your project', href: '/contact' },
  address: '13 Latham Road, Coventry CV5 6HR',
  email: 'info@efritindigital.co.uk',
  phone: '+44 (0)7366683331',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/efritindigitaluk/' },
    { label: 'X', href: 'https://x.com/efritindigital' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/efritin-digital/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597606508615' }
  ],
  copyright: `© ${new Date().getFullYear()} Efritin Digital. All Rights Reserved.`
};

export const PAGES = {
  home: {
    slug: 'home',
    title: 'Efritin Digital | Your Digital Partner for Business Growth',
    description: 'Web design, digital marketing and data analysis for small businesses ready to grow.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'WEB DESIGN · DIGITAL MARKETING · DATA ANALYSIS',
        title: 'Your digital partner|for business growth',
        body: 'We help small businesses build a stronger digital presence, connect with the right customers, and make smarter decisions through data.',
        heroImage: img('service_7-768x432.jpg'),
        cta: { label: 'Let’s discuss your project', href: '/contact' }
      },
      {
        type: 'split',
        eyebrow: 'Who we are',
        title: 'Digital support shaped around your business',
        body: 'At Efritin Digital, we believe digital tools should be practical, accessible, and aligned with real business needs. We start by understanding your goals, then work with you to find the right way forward.',
        image: img('h4_linkshowcase_img1.jpg'),
        features: SERVICES.map(({ icon, title, body, href }) => ({ icon, title, body, href }))
      },
      {
        type: 'services',
        eyebrow: 'Our services',
        title: 'Digital services for your next stage of growth',
        items: SERVICES,
        cta: { label: 'Explore our services', href: '/our-services' }
      },
      {
        type: 'cards',
        eyebrow: 'Why work with Efritin Digital?',
        title: 'A digital partner who keeps it practical',
        columns: 3,
        items: [
          { title: 'Built around your goals', body: 'Solutions shaped around what your business needs now and where you want to go next.' },
          { title: 'Clear communication', body: 'You’ll know what we’re doing, why we’re doing it, and what comes next.' },
          { title: 'Useful by design', body: 'A practical approach to creativity, technology and data that focuses on real value.' }
        ]
      },
      {
        type: 'projects',
        eyebrow: 'Recent jobs',
        title: 'A few businesses we’ve supported',
        body: 'A selection of recent work across websites, marketing and data.',
        items: PROJECTS,
        cta: { label: 'See our work', href: '/case-studies' }
      },
      {
        type: 'cards',
        eyebrow: 'How we work',
        title: 'A straightforward process',
        columns: 4,
        items: [
          { meta: '01', title: 'Understand your goals', body: 'We listen and learn about your business and priorities.' },
          { meta: '02', title: 'Agree the right solution', body: 'We recommend a clear approach that fits your needs.' },
          { meta: '03', title: 'Create and refine', body: 'We work together to develop and improve the solution.' },
          { meta: '04', title: 'Launch and review', body: 'We help you move forward and learn from the results.' }
        ]
      },
      {
        type: 'faq',
        eyebrow: 'FAQs',
        title: 'A few things you may be wondering',
        items: FAQS
      },
      { type: 'cta', eyebrow: 'Ready to move your business forward?', title: 'Let’s talk about your next step', body: 'Tell us what you want to achieve. We’ll discuss the next steps together.', href: '/contact', label: 'Request a consultation', newsletter: false }
    ]
  },

  about: {
    slug: 'about-us',
    title: 'About Efritin Digital',
    description: 'Learn how Efritin Digital helps small businesses use digital tools in practical, useful ways.',
    sections: [
      {
        type: 'pageHero', eyebrow: 'Home / About Us', title: 'Digital solutions with your goals at heart',
        body: 'A practical, collaborative digital partner for small businesses.', heroImage: img('h4_linkshowcase_img1.jpg')
      },
      {
        type: 'split', eyebrow: 'About Efritin Digital', title: 'Digital tools should work for real business needs',
        body: 'We help small businesses strengthen their online presence through web design, reach their audiences through digital marketing, and make more informed decisions through data analysis. Our approach starts by understanding your business, agreeing clear objectives and building a solution suited to your needs.',
        image: img('h4_linkshowcase_img2.jpg'),
        features: [
          { title: 'Our mission', body: 'To help small businesses make better use of digital technology through practical, creative and data informed solutions.' },
          { title: 'Our vision', body: 'To become a trusted digital partner for businesses building their online presence, understanding performance and pursuing sustainable growth.' }
        ]
      },
      {
        type: 'cards', eyebrow: 'Our values', title: 'How we work with you', columns: 3,
        items: [
          { title: 'Integrity', body: 'Clear communication and honest expectations.' },
          { title: 'Collaboration', body: 'Understanding your goals and working alongside you throughout the project.' },
          { title: 'Practical value', body: 'Focusing on solutions that address genuine business needs.' },
          { title: 'Innovation', body: 'Finding useful and appropriate ways to apply digital tools.' },
          { title: 'Continuous improvement', body: 'Learning from feedback and performance.' }
        ]
      },
      { type: 'cta', eyebrow: 'Let’s work together', title: 'Tell us about your project', body: 'Whether you’re starting from scratch or improving what you already have, we’d welcome the chance to learn about your business.', href: '/contact', label: 'Tell us about your project', newsletter: false }
    ]
  },

  services: {
    slug: 'our-services',
    title: 'Digital Services for Small Businesses | Efritin Digital',
    description: 'Web design, digital marketing and data analysis shaped around your business goals.',
    sections: [
      { type: 'pageHero', variant: 'services', eyebrow: 'Home / Services', title: 'Digital services to move your business forward', body: 'Practical support for your online presence, marketing and business insight.', heroImage: img('service_3-768x512.jpg') },
      { type: 'services', variant: 'grid', eyebrow: 'What we do', title: 'The right digital support for your next stage of growth', body: 'Every business has different needs. Our services are designed around your goals and the stage you’re at.', items: SERVICES },
      {
        type: 'features',
        variant: 'services',
        eyebrow: 'Why Efritin Digital',
        title: 'Clear, practical support from start to finish',
        image: img('h4_linkshowcase_img1.jpg'),
        items: [
          { title: 'Solutions shaped around your goals', body: 'We learn about your business and build an approach around what you want to achieve.' },
          { title: 'Clear communication at every stage', body: 'You’ll understand the plan, the progress and what we need from you.' },
          { title: 'A practical approach', body: 'We bring creativity, technology and data together to solve real business needs.' }
        ],
        images: [img('h4_linkshowcase_img1.jpg'), img('h4_linkshowcase_img2.jpg'), img('h4_linkshowcase_img3.jpg')]
      },
      { type: 'cta', eyebrow: 'Ready to move forward?', title: 'Let’s find the right next step', body: 'Want a quick estimate in pounds first? Configure your project in our multi-step calculator.', href: '/calculator', label: 'Open Cost Calculator', newsletter: false }
    ]
  },

  calculator: {
    slug: 'calculator',
    title: 'Website & Service Cost Calculator | Efritin Digital',
    description: 'Estimate your Business Website, E-Commerce, LMS, SaaS, Digital Marketing, or Data Analysis project cost in GBP (£).',
    sections: [
      { type: 'pageHero', eyebrow: 'Home / Cost Calculator', title: 'Project cost calculator', body: 'Choose your service, select your website or project type, and add the features you need for an instant estimate in pounds (£).' },
      { type: 'calculator' },
      { type: 'faq', eyebrow: 'Pricing FAQs', title: 'Questions about project quotes', items: FAQS.slice(0, 5) }
    ]
  },

  cases: {
    slug: 'case-studies-01',
    title: 'Our Work | Efritin Digital',
    description: 'A selection of recent projects across web design, digital marketing and data analysis.',
    sections: [
      { type: 'pageHero', eyebrow: 'Home / Our Work', title: 'Recent work', body: 'A selection of businesses we’ve supported with practical digital solutions.' },
      { type: 'projects', eyebrow: 'Recent jobs', title: 'Good work starts with understanding the business', body: 'Explore recent projects across websites, marketing and data.', items: PROJECTS },
      { type: 'cta', eyebrow: 'Have a project in mind?', title: 'Let’s talk about what you need', href: '/contact', label: 'Get in touch', newsletter: false }
    ]
  },

  news: {
    slug: 'blog',
    title: 'Blog & Insights | Efritin Digital',
    description: 'Practical guides on web design, digital marketing and data analysis for small businesses.',
    sections: [
      { type: 'pageHero', eyebrow: 'Home / Blog', title: 'Practical digital insights', body: 'Guides and ideas on websites, marketing and making better use of business data.' },
      {
        type: 'posts',
        eyebrow: 'Latest articles',
        title: 'Notes for growing businesses',
        items: POSTS,
        sidebar: {
          popular: POSTS.slice(0, 3),
          categories: ['All', 'Web Design', 'Digital Marketing', 'Data Analysis'],
          tags: ['Web Design', 'UX', 'Local SEO', 'Digital Marketing', 'Data Analysis', 'KPIs']
        }
      },
      { type: 'cta', eyebrow: 'Need tailored advice?', title: 'Let’s talk about your business', body: 'Tell us what you’re working on and we’ll share practical next steps.', href: '/contact', label: 'Get in touch', newsletter: false }
    ]
  },

  contact: {
    slug: 'contact',
    title: 'Contact Efritin Digital',
    description: 'Tell Efritin Digital about your project and the next steps you have in mind.',
    sections: [
      { type: 'pageHero', eyebrow: 'Home / Contact', title: 'Let’s talk about your project', body: 'Configure your service and add-ons below for an instant GBP (£) estimate, or reach us directly.' },
      { type: 'calculator' },
      {
        type: 'offices',
        eyebrow: 'Get in touch', title: 'We look forward to hearing about your project',
        items: [{ city: 'Address', address: '13 Latham Road, Coventry CV5 6HR' }]
      },
      { type: 'cta', eyebrow: 'Prefer email?', title: 'Contact us directly', body: 'info@efritindigital.co.uk · +44 (0)7366683331', href: 'mailto:info@efritindigital.co.uk', label: 'Email Efritin Digital', newsletter: false }
    ]
  }
};
