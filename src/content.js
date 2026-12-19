  const img = (name) => '/assets/images/' + name;

  const services = [
    { icon: img('programming.svg'), title: 'Web Design & Development', body: 'Create a professional website that communicates your value and helps potential customers take the next step.', image: img('service_3-768x512.jpg'), href: '/our-services/web-design-development' },
    { icon: img('digital.svg'), title: 'Digital Marketing', body: 'Strengthen your online visibility and connect your business with the people you want to reach.', image: img('service_6-768x512.jpg'), href: '/our-services/digital-marketing' },
    { icon: img('pie-chart.svg'), title: 'Data Analysis', body: 'Turn business information into clear reports and useful insights to support better decisions.', image: img('service_7-768x432.jpg'), href: '/our-services/data-analysis' }
  ];

  const serviceLinks = services.map(({ title, href }) => ({ title, href }));

  const projects = [
    { title: 'Man with a Van Manchester', category: 'Web Design', image: img('project_15-1024x768.jpg'), href: '/case-studies' },
    { title: 'Hairniluxe', category: 'Digital Marketing', image: img('project_14-1024x768.jpg'), href: '/case-studies' },
    { title: 'Seis Collection', category: 'Web Design', image: img('project_13-1024x736.jpg'), href: '/case-studies' },
    { title: 'Merryhub360', category: 'Data Analysis', image: img('project_12-1024x731.jpg'), href: '/case-studies' }
  ];

  const posts = [
    { title: 'Top Digital Agency Case Studies in Web3 Marketing', category: 'Company', date: '20 Nov 2024', image: img('blog_12-1024x683.jpg'), href: '/news' },
    { title: 'Why Personalization is the Future of Digital Advertising', category: 'Lifestyle', date: '20 Nov 2024', image: img('blog_11-1024x683.jpg'), href: '/news' },
    { title: 'Top Crypto Exchange Influencers in Hong Kong', category: 'Social Media', date: '20 Nov 2024', image: img('blog_10-1024x683.jpg'), href: '/news' },
    { title: 'Top UI/UX Design Trends for 2024', category: 'Lifestyle', date: '20 Nov 2024', image: img('blog_9-1024x683.jpg'), href: '/news' },
    { title: 'LinkedIn Marketing Insights in Southeast Asia', category: 'Company', date: '20 Nov 2024', image: img('blog_8-1024x680.jpg'), href: '/news' },
    { title: 'Top Insider Tips to Master Twitch Marketing', category: 'Lifestyle', date: '20 Nov 2024', image: img('blog_7-1024x683.jpg'), href: '/news' },
    { title: 'Top Digital Agencies Transforming E-Commerce in Southeast Asia', category: 'Social Media', date: '20 Nov 2024', image: img('blog_6-1024x680.jpg'), href: '/news' },
    { title: '10 Must-Know SEO Strategies for 2024 from Leading Agencies', category: 'Lifestyle', date: '20 Nov 2024', image: img('blog_5-1024x684.jpg'), href: '/news' },
    { title: 'Top TikTok Campaigns That Dominated Social Media in 2024', category: 'Company', date: '20 Nov 2024', image: img('blog_4-1024x680.jpg'), href: '/news' }
  ];

  const team = [
    { name: 'Marvin Jones', role: 'CEO - Founder', phone: '(308) 555-0121', image: img('team-1.jpg'), bio: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.' },
    { name: 'Arlene Bell', role: 'Chief Marketing', phone: '(308) 555-0121', image: img('team-2.jpg'), bio: 'Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt.' },
    { name: 'Guy Hawkins', role: 'Executive Admin', phone: '(308) 555-0121', image: img('team-3.jpg'), bio: 'Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit.' },
    { name: 'Cody Fisher', role: 'Office Manager', phone: '(308) 555-0121', image: img('team-4.jpg'), bio: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit.' }
  ];

  const testimonials = [
    { quote: 'Your staff is very courteous and quick to respond to any service call we might have. Highly recommended.', name: 'Jane Cooper', role: 'Google Co-Founder' },
    { quote: 'Their fresh perspective and innovative strategies have given our business a much-needed revamp.', name: 'Anna Perry', role: 'Director of Recon' },
    { quote: 'They have not only met our expectations but exceeded them in every project. We give a big thumbs up!', name: 'Andrew Doe', role: 'CEO of Rondu' }
  ];

  const cta = {
    type: 'cta',
    eyebrow: 'Tell us about your project',
    title: 'Let’s talk',
    href: '/contact',
    label: 'Get in touch',
    newsletter: 'Get the latest inspiration & insights'
  };

  export const SITE = {
    brand: 'Efritin Digital',
    tagline: 'Your Digital Partner for Business Growth',
    logo: img('efritin-logo.png'),
    nav: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/our-services', children: serviceLinks.map(({ title, href }) => ({ label: title, href })) },
      { label: 'About', href: '/about-us' },
      { label: 'Our Work', href: '/case-studies' },
      { label: 'Contact', href: '/contact' }
    ],
    footerLinks: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/our-services' },
      { label: 'About us', href: '/about-us' },
      { label: 'Our work', href: '/case-studies' },
      { label: 'Contact', href: '/contact' }
    ],
    address: '13 Latham Road, Coventry CV5 6HR',
    email: 'info@efritindigital.co.uk',
    phone: '+44 (0)7366683331',
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/efritindigitaluk/' },
      { label: 'X', href: 'https://x.com/efritindigital' }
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
          features: [
            { icon: img('programming.svg'), title: 'Web Design & Development', body: 'A professional online home that helps customers take the next step.', href: '/our-services/web-design-development' },
            { icon: img('digital.svg'), title: 'Digital Marketing', body: 'Practical ways to reach and connect with the right audience.', href: '/our-services/digital-marketing' },
            { icon: img('pie-chart.svg'), title: 'Data Analysis', body: 'Clear reporting that makes business performance easier to understand.', href: '/our-services/data-analysis' }
          ]
        },
        {
          type: 'services',
          eyebrow: 'Our services',
          title: 'Digital services for your next stage of growth',
          items: services,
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
          items: projects,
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
          items: [
            { title: 'What services does Efritin Digital offer?', body: 'We offer web design, digital marketing and data analysis.' },
            { title: 'Do you work with startups or only established businesses?', body: 'We work with individuals, startups, small and medium sized businesses, and established organisations.' },
            { title: 'Do you manage social media accounts?', body: 'We can discuss the platforms, content and level of support that would suit your business.' },
            { title: 'Do I need technical knowledge to work with you?', body: 'No. We’ll explain the process clearly and guide you through each step.' },
            { title: 'Can I request more than one service?', body: 'Yes. Tell us about your goals and we can discuss the combination of services that makes sense.' },
            { title: 'How much do your services cost?', body: 'Costs depend on the scope and requirements of each project. Get in touch for a tailored proposal.' },
            { title: 'How do I get started?', body: 'Contact us with a brief description of your project and what you would like to achieve.' },
            { title: 'Can I contact you directly?', body: 'Yes. Email us at info@efritindigital.co.uk or call +44 (0)7366683331.' }
          ]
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
        { type: 'services', variant: 'grid', eyebrow: 'What we do', title: 'The right digital support for your next stage of growth', body: 'Every business has different needs. Our services are designed around your goals and the stage you’re at.', items: services },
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
        { type: 'cta', eyebrow: 'Ready to move forward?', title: 'Let’s find the right next step', body: 'Tell us what your business needs. We’ll discuss the options together.', href: '/contact', label: 'Request a consultation', newsletter: false }
      ]
    },

    serviceWebDesign: {
      slug: 'web-design-development',
      title: 'Web Design & Development | Efritin Digital',
      description: 'Custom, responsive websites built around your business goals to turn visitors into enquiries.',
      sections: [
        {
          type: 'pageHero',
          variant: 'services',
          eyebrow: 'Home / Services / Web Design & Development',
          title: 'Web Design & Development',
          body: 'Create a fast, credible website that clearly communicates your value and guides visitors to take action.',
          heroImage: img('service_3-768x512.jpg')
        },
        {
          type: 'serviceDetail',
          eyebrow: 'Service overview',
          title: 'Websites built around clarity, trust and conversion',
          body: 'Your website is often the first impression a customer has of your business. We design and build websites that look polished on every screen, explain what you offer clearly, and make it effortless for people to get in touch or buy.',
          extendedBody: 'Whether you are launching a new business or replacing an outdated site, we focus on clean structure, responsive layouts, solid technical foundations, and straightforward content updates.',
          image: img('service_1-768x432.jpg'),
          imageAlt: 'Web design and development workspace',
          deliverablesTitle: 'What is included',
          features: [
            { icon: img('uxui.svg'), meta: '01', title: 'Structure & UX Planning', body: 'Clear page hierarchy, intuitive navigation and user journeys shaped around what your customers look for first.' },
            { icon: img('programming.svg'), meta: '02', title: 'Responsive Build', body: 'Clean front-end development that adapts smoothly across desktop, tablet and mobile devices.' },
            { icon: img('system.svg'), meta: '03', title: 'Speed & On-Page SEO', body: 'Optimised page structure, metadata, accessible markup and fast load times from day one.' },
            { icon: img('brand.svg'), meta: '04', title: 'Easy Content Handover', body: 'Flexible page sections and clear guidance so you can update copy, services and offers without hassle.' }
          ],
          outcomesTitle: 'How this helps your business',
          tags: [
            'Present a trustworthy, professional brand online',
            'Guide visitors naturally toward enquiries, bookings or sales',
            'Deliver a smooth experience on mobile and desktop screens',
            'Launch with clean technical SEO and analytics tracking in place'
          ],
          items: serviceLinks,
          sideTitle: 'Planning a new website or refresh?',
          sideBody: 'Share your goals and current site if you have one. We’ll recommend a clear scope and timeline.',
          cta: { label: 'Discuss your website', href: '/contact' }
        },
        {
          type: 'cards',
          eyebrow: 'How we build',
          title: 'From first conversation to launch',
          columns: 4,
          items: [
            { meta: '01', title: 'Discovery & Scope', body: 'We learn about your customers, key services and what success looks like for your website.' },
            { meta: '02', title: 'Wireframes & Copy', body: 'We map out the pages, messaging hierarchy and calls to action before visual build begins.' },
            { meta: '03', title: 'Design & Development', body: 'We craft the visual system and build responsive pages with speed and accessibility in mind.' },
            { meta: '04', title: 'Testing & Launch', body: 'We check forms, links, mobile layout and search basics before taking your site live.' }
          ]
        },
        {
          type: 'faq',
          eyebrow: 'Web design FAQs',
          title: 'Common questions about website projects',
          items: [
            { title: 'How long does a typical website take?', body: 'Most small-business websites take between 3 and 6 weeks depending on the number of pages and how quickly content is ready.' },
            { title: 'Can you redesign my existing website?', body: 'Yes. We can review what is working, refresh the structure and design, and preserve important links and search visibility.' },
            { title: 'Will my website work properly on mobile phones?', body: 'Every website we build is responsive from the ground up and tested across mobile, tablet and desktop viewports.' },
            { title: 'Can you help with website copy and images?', body: 'Yes. We help refine page messaging for clarity and guide you on photography, graphics and layout.' }
          ]
        },
        {
          type: 'cta',
          eyebrow: 'Start your website project',
          title: 'Ready for a website that works harder?',
          body: 'Tell us about your business and what you want your site to achieve.',
          href: '/contact',
          label: 'Request a consultation',
          newsletter: false
        }
      ]
    },

    serviceDigitalMarketing: {
      slug: 'digital-marketing',
      title: 'Digital Marketing | Efritin Digital',
      description: 'Practical digital marketing to improve visibility, attract qualified leads and grow consistently.',
      sections: [
        {
          type: 'pageHero',
          variant: 'services',
          eyebrow: 'Home / Services / Digital Marketing',
          title: 'Digital Marketing',
          body: 'Strengthen your online visibility and connect your business with the customers most likely to need you.',
          heroImage: img('service_6-768x512.jpg')
        },
        {
          type: 'serviceDetail',
          eyebrow: 'Service overview',
          title: 'Focused marketing built for real customer enquiries',
          body: 'Being online is only useful if the right people can find and trust you. We build practical marketing plans combining search visibility, social presence and targeted campaigns without wasted spend or unnecessary jargon.',
          extendedBody: 'Every campaign is aligned with your budget, audience and capacity so you know which channels are driving attention, enquiries and repeat business.',
          image: img('service_4-768x512.jpg'),
          imageAlt: 'Digital marketing strategy and campaign review',
          deliverablesTitle: 'What is included',
          features: [
            { icon: img('strategy.svg'), meta: '01', title: 'Channel & Audience Plan', body: 'Identify where your customers spend time and prioritise the channels with the strongest return.' },
            { icon: img('digital.svg'), meta: '02', title: 'Search & Local Visibility', body: 'Improve how your business shows up in search results and local listings when customers are actively looking.' },
            { icon: img('brand.svg'), meta: '03', title: 'Content & Social Support', body: 'Consistent, on-brand messaging and creative assets tailored to your audience and offers.' },
            { icon: img('pie-chart.svg'), meta: '04', title: 'Campaign Tracking', body: 'Clear monthly summaries showing reach, clicks, enquiries and practical next adjustments.' }
          ],
          outcomesTitle: 'How this helps your business',
          tags: [
            'Increase visibility among local and target-market buyers',
            'Keep messaging consistent across search, web and social channels',
            'Focus budget on campaigns with measurable enquiry potential',
            'Receive plain-English reporting on what is working each month'
          ],
          items: serviceLinks,
          sideTitle: 'Want to reach more customers?',
          sideBody: 'Tell us who you serve and what you want to promote. We’ll map out realistic next steps.',
          cta: { label: 'Plan your marketing', href: '/contact' }
        },
        {
          type: 'cards',
          eyebrow: 'How we work',
          title: 'A disciplined marketing rhythm',
          columns: 4,
          items: [
            { meta: '01', title: 'Audit & Positioning', body: 'We review your current presence, competitors and core customer value proposition.' },
            { meta: '02', title: 'Channel Strategy', body: 'We select the right mix of search, content and campaigns for your goals and budget.' },
            { meta: '03', title: 'Launch & Creative', body: 'We prepare copy, visuals and tracking links, then roll out campaigns cleanly.' },
            { meta: '04', title: 'Measure & Refine', body: 'We review performance data regularly and adjust targeting and messaging based on results.' }
          ]
        },
        {
          type: 'faq',
          eyebrow: 'Marketing FAQs',
          title: 'Common questions about digital marketing',
          items: [
            { title: 'Which marketing channels do you recommend?', body: 'It depends on your business model and audience. We recommend only the channels—such as local SEO, search ads or social media—that match your goals.' },
            { title: 'Do I need a large ad budget to start?', body: 'No. We help small businesses start with focused, manageable budgets and scale once results are proven.' },
            { title: 'Can you work alongside my existing website?', body: 'Yes, and if landing pages need clearer calls to action or tracking before campaigns start, we can help improve those too.' },
            { title: 'How will I know if campaigns are working?', body: 'We track clear metrics like enquiries, traffic quality and conversions and walk you through them in plain language.' }
          ]
        },
        {
          type: 'cta',
          eyebrow: 'Grow your reach',
          title: 'Let’s put your business in front of the right people',
          body: 'Share your goals and we’ll discuss a practical marketing plan.',
          href: '/contact',
          label: 'Request a consultation',
          newsletter: false
        }
      ]
    },

    serviceDataAnalysis: {
      slug: 'data-analysis',
      title: 'Data Analysis | Efritin Digital',
      description: 'Turn spreadsheets, sales logs and web analytics into clear dashboards and actionable business insight.',
      sections: [
        {
          type: 'pageHero',
          variant: 'services',
          eyebrow: 'Home / Services / Data Analysis',
          title: 'Data Analysis',
          body: 'Turn scattered business data into clear reports and practical insights that support smarter decisions.',
          heroImage: img('service_7-768x432.jpg')
        },
        {
          type: 'serviceDetail',
          eyebrow: 'Service overview',
          title: 'Clear reporting without spreadsheet guesswork',
          body: 'Most businesses already collect valuable information across sales records, website analytics, customer enquiries and operations—but lack the time to turn it into clear answers. We clean, structure and analyse your data so you can spot trends early and act with confidence.',
          extendedBody: 'From one-off performance reviews to recurring visual dashboards, we focus on the numbers that actually matter to your revenue, costs and customer retention.',
          image: img('service_5-768x502.jpg'),
          imageAlt: 'Data analysis and reporting review',
          deliverablesTitle: 'What is included',
          features: [
            { icon: img('system.svg'), meta: '01', title: 'Data Cleaning & Setup', body: 'Bring together messy spreadsheets, exports and tracking tools into one reliable structure.' },
            { icon: img('pie-chart.svg'), meta: '02', title: 'KPI Dashboards', body: 'Visual, easy-to-scan summaries of sales, enquiries, marketing ROI and operational trends.' },
            { icon: img('strategy.svg'), meta: '03', title: 'Customer & Trend Insight', body: 'Identify your highest-performing services, seasonal patterns and drop-off points.' },
            { icon: img('digital.svg'), meta: '04', title: 'Actionable Recommendations', body: 'Plain-language findings highlighting what the numbers mean and what to do next.' }
          ],
          outcomesTitle: 'How this helps your business',
          tags: [
            'Save hours spent manually combining spreadsheets every week',
            'Understand which products, services and channels drive profit',
            'Spot dips or opportunities early with clear KPI tracking',
            'Make confident pricing, stock and marketing decisions backed by facts'
          ],
          items: serviceLinks,
          sideTitle: 'Need clearer visibility of your numbers?',
          sideBody: 'Tell us what data you currently have and the questions you want answered.',
          cta: { label: 'Book a data review', href: '/contact' }
        },
        {
          type: 'cards',
          eyebrow: 'Our process',
          title: 'From raw records to clear answers',
          columns: 4,
          items: [
            { meta: '01', title: 'Define Key Questions', body: 'We start with the business decisions you need to make rather than drowning you in charts.' },
            { meta: '02', title: 'Audit & Clean Data', body: 'We check your sources, fix inconsistencies and align definitions across platforms.' },
            { meta: '03', title: 'Analyse & Visualise', body: 'We uncover patterns and build clean reports or dashboards tailored to your team.' },
            { meta: '04', title: 'Review & Apply', body: 'We walk through the findings together and help turn insights into practical actions.' }
          ]
        },
        {
          type: 'faq',
          eyebrow: 'Data analysis FAQs',
          title: 'Common questions about data projects',
          items: [
            { title: 'What kind of data can you work with?', body: 'We work with spreadsheets, CSV exports, website and marketing analytics, booking logs and CRM or e-commerce data.' },
            { title: 'Do we need expensive BI software?', body: 'Not necessarily. We match the reporting format to your team—whether that is a clean dashboard, automated spreadsheet or executive summary.' },
            { title: 'Can you help if our data is currently disorganised?', body: 'Yes. Cleaning and structuring inconsistent records is one of the first steps we handle.' },
            { title: 'Is our business data kept confidential?', body: 'Yes. We treat all client records strictly confidentially and work only with the data needed for your project.' }
          ]
        },
        {
          type: 'cta',
          eyebrow: 'Make smarter decisions',
          title: 'Turn your business data into clarity',
          body: 'Share the questions you want to answer and we’ll propose a practical way forward.',
          href: '/contact',
          label: 'Request a consultation',
          newsletter: false
        }
      ]
    },

    cases: {
      slug: 'case-studies-01',
      title: 'Our Work | Efritin Digital',
      description: 'A selection of recent projects across web design, digital marketing and data analysis.',
      sections: [
        { type: 'pageHero', eyebrow: 'Home / Our Work', title: 'Recent work', body: 'A selection of businesses we’ve supported with practical digital solutions.' },
        { type: 'projects', eyebrow: 'Recent jobs', title: 'Good work starts with understanding the business', body: 'Explore recent projects across websites, marketing and data.', items: projects },
        { type: 'cta', eyebrow: 'Have a project in mind?', title: 'Let’s talk about what you need', href: '/contact', label: 'Get in touch', newsletter: false }
      ]
    },

    news: {
      slug: 'blog',
      title: 'Efritin Digital',
      description: 'Digital services and practical support for small businesses.',
      sections: [
        { type: 'pageHero', eyebrow: 'Home', title: 'Efritin Digital', body: 'Your digital partner for business growth.' },
        { type: 'services', eyebrow: 'What we do', title: 'Digital services for your business', items: services, cta: { label: 'Contact us', href: '/contact' } }
      ]
    },

    contact: {
      slug: 'contact',
      title: 'Contact Efritin Digital',
      description: 'Tell Efritin Digital about your project and the next steps you have in mind.',
      sections: [
        { type: 'pageHero', eyebrow: 'Home / Contact', title: 'Let’s talk about your project', body: 'Tell us what you’re looking to achieve. We’d be glad to discuss the next steps.' },
        {
          type: 'offices',
          eyebrow: 'Get in touch', title: 'We look forward to hearing about your project',
          items: [{ city: 'Efritin Digital', address: '13 Latham Road, Coventry CV5 6HR' }]
        },
        { type: 'contactForm' },
        { type: 'cta', eyebrow: 'Prefer email?', title: 'Contact us directly', body: 'info@efritindigital.co.uk · +44 (0)7366683331', href: 'mailto:info@efritindigital.co.uk', label: 'Email Efritin Digital', newsletter: false }
      ]
    }
  };
