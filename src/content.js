  const img = (name) => '/assets/images/' + name;

  const services = [
    { icon: img('pie-chart.svg'), title: 'Advanced Analytics', body: 'Our strategic solutions unlock opportunities and solve business problems.', tags: ['Banner Design', 'Graphic Design', 'Logo Design'], image: img('service_7-768x432.jpg'), href: '/our-services' },
    { icon: img('strategy.svg'), title: 'Marketing Strategy', body: 'We combine audience insights with our strategic expertise.', tags: ['Art Direction', 'Banner Design', 'Motion'], image: img('service_6-768x512.jpg'), href: '/our-services' },
    { icon: img('system.svg'), title: 'System and Software', body: 'We prototype interaction, animation and experiences to bring UI to life.', tags: ['Art Direction', 'Motion'], image: img('service_5-768x502.jpg'), href: '/our-services' },
    { icon: img('digital.svg'), title: 'Digital Strategy', body: 'Design is at the heart of everything we do, with every solution tailored to the needs of each client.', tags: ['Banner Design', 'Logo Design'], image: img('service_4-768x512.jpg'), href: '/our-services' },
    { icon: img('programming.svg'), title: 'Web Development', body: 'Creative yet functional, we develop comprehensive Design Systems.', tags: ['Graphic Design', 'Logo Design', 'Motion'], image: img('service_3-768x512.jpg'), href: '/our-services' },
    { icon: img('brand.svg'), title: 'Brand Identity', body: 'Visuals and aesthetics are the best tools to communicate effectively.', tags: ['Branding', 'Art Direction'], image: img('service_2-768x384.jpg'), href: '/our-services' },
    { icon: img('uxui.svg'), title: 'UX/UI Design', body: 'We elevate user experiences through meticulous research and creative design.', tags: ['UI Design', 'Research'], image: img('service_1-768x432.jpg'), href: '/our-services' }
  ];

  const projects = [
    { title: 'UI/UX Design Platform', category: 'Advanced Analytics', image: img('project_15-1024x768.jpg'), logo: img('project_logo_2.svg'), href: '/case-studies' },
    { title: 'Social Media Campaigns', category: 'Design', image: img('project_14-1024x768.jpg'), logo: img('project_logo_1.svg'), href: '/case-studies' },
    { title: 'Content Marketing Suite', category: 'Development', image: img('project_13-1024x736.jpg'), logo: img('project_logo_3.svg'), href: '/case-studies' },
    { title: 'SEO & Marketing Tools', category: 'Advanced Analytics', image: img('project_12-1024x731.jpg'), logo: img('project_logo_4.svg'), href: '/case-studies' },
    { title: 'Creative Branding Agency', category: 'Marketing Strategy', image: img('project_11-1024x683.jpg'), logo: img('project_logo_6.svg'), href: '/case-studies' },
    { title: 'Video Production Hub', category: 'Technology', image: img('project_10-1024x680.jpg'), logo: img('project_logo_5.svg'), href: '/case-studies' },
    { title: 'Mobile Coin View', category: 'Technology', image: img('project_9-1024x683.jpg'), logo: img('project_logo_7.svg'), href: '/case-studies' },
    { title: 'Corporate Website', category: 'Design', image: img('project_8-1024x576.jpg'), logo: img('project_logo_8.svg'), href: '/case-studies' },
    { title: 'Responsive Design', category: 'Development', image: img('project_7-1024x768.jpg'), logo: img('project_logo_9.svg'), href: '/case-studies' }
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
    brand: 'Diteck',
    tagline: 'Digital Agency',
    logo: img('logo.svg'),
    nav: [
      { label: 'Demos', href: '/' },
      { label: 'Company', href: '/about-us' },
      { label: 'Services', href: '/our-services' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'News', href: '/news' },
      { label: 'All Pages', href: '/contact' }
    ],
    footerLinks: [
      { label: 'Works', href: '/case-studies' },
      { label: 'Expertise', href: '/our-services' },
      { label: 'About', href: '/about-us' },
      { label: 'Team', href: '/about-us' },
      { label: 'Awards', href: '/about-us' },
      { label: 'Blog', href: '/news' },
      { label: 'Careers', href: '/about-us' },
      { label: 'Partnerships', href: '/contact' },
      { label: 'Contact', href: '/contact' }
    ],
    address: '2972 Westheimer Rd. Santa Ana, Illinois 85486',
    email: 'support@example.com',
    phone: '+ (406) 555-0120',
    copyright: '© 2025 Diteck. All Rights Reserved.'
  };

  export const PAGES = {
    home: {
      slug: 'home',
      title: 'Diteck – Digital Agency',
      description: 'Finest solutions for all challenges. Digital design, development and marketing by Diteck.',
      sections: [
        {
          type: 'hero',
          title: 'Finest solution|For All|Challenges',
          decor: img('h1_deco-2.png'),
          heroImage: img('service_7-768x432.jpg'),
          cta: { label: 'Get in touch', href: '/contact' },
          avatars: [img('h1_customer-1.jpg'), img('h1_customer-2.jpg'), img('h1_customer-3.jpg')],
          stat: '17M+',
          statLabel: 'satisfied customers',
          shapes: [img('h1_deco-2.png')]
        },
        {
          type: 'split',
          eyebrow: 'Who we are',
          title: 'Your partners for digital success',
          body: 'We’re a team of expert designers, web developers and marketers who’ve been delivering digital success for more than a decade. We excel at marketing websites, innovative web apps and mobile applications.',
          image: img('h1_img-1.png'),
          sideTitle: 'Free advice. Book a callback',
          sideBody: 'Tell us what you are working on and we will get back to you with ideas.',
          features: [
            { icon: img('brand.svg'), title: 'Web Design Agency', body: 'As a leading web design and digital agency, our specialists ensure your website works like no other.' },
            { icon: img('programming.svg'), title: 'Mobile App Development', body: 'We guide you through the whole process of delivering first class apps from start to finish.' },
            { icon: img('digital.svg'), title: 'Digital Marketing', body: 'Wherever your customers can find you, we help you make an impact.' }
          ]
        },
        {
          type: 'services',
          eyebrow: 'Our services',
          title: 'Digital services to grow your business',
          image: img('service_7-768x432.jpg'),
          items: services.slice(0, 5),
          cta: { label: 'view all services', href: '/our-services' }
        },
        {
          type: 'stats',
          eyebrow: 'Why choose us',
          title: 'Results that we successfully deliver',
          image: img('h1_img-2.jpg'),
          images: [img('h1_img-deco.jpg')],
          items: [
            { value: '475+', label: 'projects completed', body: 'Over 400 successful projects delivered to our clients worldwide.' },
            { value: '98%', label: 'satisfied customers', body: 'A 98% satisfaction rate across all our consulting services.' },
            { value: '843K+', label: 'hours saved', body: 'Our efficiency strategies have saved clients over 800,000 hours collectively.' }
          ]
        },
        {
          type: 'projects',
          eyebrow: 'Selected works',
          title: 'Our finished projects',
          body: 'Read how we’ve helped some of the biggest brands transform their business.',
          items: projects.slice(0, 6),
          cta: { label: 'view all works', href: '/case-studies' }
        },
        {
          type: 'testimonials',
          eyebrow: 'testimonials',
          title: 'Hear from customer',
          items: testimonials,
          decor: img('h1_deco-4.png')
        },
        {
          type: 'posts',
          eyebrow: 'Recent post',
          title: 'Latest news and industry insights',
          items: posts.slice(0, 4),
          cta: { label: 'view all news', href: '/news' }
        }
      ]
    },

    about: {
      slug: 'about-us',
      title: 'About Us – Diteck',
      description: 'We are Diteck. A team of expert designers, developers and marketers delivering digital success.',
      sections: [
        { type: 'pageHero', eyebrow: 'Home / About Us', title: 'We are Diteck', body: 'We’re a team of expert designers, web developers and marketers who’ve been delivering digital success for more than a decade.', heroImage: img('h4_linkshowcase_img1.jpg') },
        {
          type: 'aboutOverview',
          eyebrow: 'Company overview',
          title: 'Bring new digital ideas to life',
          body: 'We are a global technology provider who assists businesses to accelerate their digital transformation journey while achieving efficiency, scalability, and lower cost of ownership. Whatever your ambition may be, we can help you set a new standard of excellence.',
          image: img('about-img1.jpg'),
          extendedBody: 'Whatever your ambition may be, from embracing new digital capabilities to reimagining how your business operates, we can help you set a new standard of excellence and achieve unprecedented levels of value.',
          brochure: {
            eyebrow: 'Just starting out?',
            title: 'Download a company brochure',
            image: img('about-img2.png'),
            cta: { label: 'Get a copy', href: '#' }
          },
          stats: [
            { value: '25+', label: 'years experience working' },
            { value: '97+', label: 'qualified staff' },
            { value: '18+', label: 'awards won' },
            { value: '475+', label: 'projects completed' }
          ]
        },
        {
          type: 'cards',
          variant: 'values',
          eyebrow: 'Explore company',
          title: 'Business partner you can trust',
          columns: 3,
          items: [
            { meta: '01.', title: 'Our Vision', body: 'Process faster and better so that you can maintain your market advantage and leadership.', cta: { label: 'Contact us', href: '/contact' } },
            { meta: '02.', title: 'What We Do', body: 'Humanizing tech for the competitive landscape for meaning-driven technology innovations.', cta: { label: 'Our solutions', href: '/our-services' } },
            { meta: '03.', title: 'Core Values', body: 'Redefining business solutions with reliable systems and dedicated services, serving holistic solutions.', cta: { label: 'Discover more', href: '/about-us' } }
          ]
        },
        {
          type: 'highlight',
          eyebrow: 'Highlight features',
          title: 'We are leader in digital solutions',
          body: 'We’re a team of expert designers, web developers and marketers who’ve been delivering digital success for more than a decade. We excel at marketing websites, innovative web apps and mobile applications.',
          images: [img('h4_linkshowcase_img2.jpg'), img('h4_linkshowcase_img3.jpg')],
          quote: '“We are committed to providing supportive and positive work”',
          quoteBy: 'Founder of Diteck',
          signature: img('h3_signature.png'),
          features: [
            { title: 'Focus on driving results', body: 'Our quick time and proactive approach assist our clients to rehearse the future and outperform the competition.' },
            { title: 'Help your business grow', body: 'Our dynamic resourcing calibration can replicate any solution for a much larger playing ground.' },
            { title: 'Best quality customer service', body: 'Cognitive capabilities and data analytics bring efficiency and competitive edge.' }
          ]
        },
        { type: 'testimonials', eyebrow: 'testimonials', title: 'Hear from customer', items: testimonials },
        {
          type: 'awards',
          eyebrow: 'Our achievements',
          title: 'Awards & recognition',
          items: [
            { title: 'CyberCode Agency Awards', body: 'Finalist of UK design agency awards', year: '2020' },
            { title: 'CyperTech Mobile App Development', body: 'Honourable mention award 2022', year: '2021' },
            { title: 'Techgroup Awards', body: 'UX UI Design Leader Companies', year: '2022' },
            { title: 'Smartronic Featured', body: 'Interface Design Europe Award Winner', year: '2023' }
          ]
        },
        { type: 'cta', ...cta, title: 'We are committed to delivering only the best', eyebrow: 'Connect with us', href: '/about-us', label: 'get started', backgroundImage: img('h4_linkshowcase_img1.jpg') }
      ]
    },

    services: {
      slug: 'our-services',
      title: 'Our Services – Diteck',
      description: 'Innovative digital solution services from strategy and design to development and marketing.',
      sections: [
        { type: 'pageHero', variant: 'services', eyebrow: 'Home / Our Services', title: 'Our Services', heroImage: img('service_3-768x512.jpg') },
        { type: 'services', variant: 'grid', eyebrow: 'What we do', title: 'Innovative digital solution services', items: services },
        {
          type: 'features',
          variant: 'services',
          eyebrow: 'why choose us',
          title: 'Reimagined user experiences',
          image: img('h4_linkshowcase_img1.jpg'),
          items: [
            { title: 'Customized Solutions', body: 'Building strong media connections to elevate your brand’s visibility and credibility.' },
            { title: 'Expert Teams', body: 'We’re a team of strategic working globally with largest brands, We believe that progress only happens.' },
            { title: 'Improved Performance', body: 'Crafting brand strategies to establish a strong and lasting market presence.' }
          ],
          images: [img('h4_linkshowcase_img1.jpg'), img('h4_linkshowcase_img2.jpg'), img('h4_linkshowcase_img3.jpg')]
        },
        cta
      ]
    },

    cases: {
      slug: 'case-studies-01',
      title: 'Case Studies – Diteck',
      description: 'Selected work from Diteck: branding, web design, marketing and product projects.',
      sections: [
        { type: 'pageHero', eyebrow: 'Home / Case Studies', title: 'Case Studies 01' },
        { type: 'projects', eyebrow: 'Selected works', title: 'Our finished projects', body: 'Read how we’ve helped some of the biggest brands transform their business.', items: projects },
        cta
      ]
    },

    news: {
      slug: 'blog',
      title: 'News – Diteck',
      description: 'Latest news and industry insights from the Diteck team.',
      sections: [
        { type: 'pageHero', eyebrow: 'Home / News', title: 'Blog' },
        {
          type: 'posts',
          title: 'Archives',
          items: posts,
          sidebar: {
            popular: posts.slice(0, 4),
            categories: ['Company', 'Lifestyle', 'Social Media', 'Uncategorized'],
            tags: ['hotel', 'lifestyle', 'luxury', 'resort']
          }
        },
        cta
      ]
    },

    contact: {
      slug: 'contact',
      title: 'Contact – Diteck',
      description: 'Get in touch with Diteck. We are ready to help you with your next project.',
      sections: [
        { type: 'pageHero', eyebrow: 'Home / Contact', title: 'Contact' },
        {
          type: 'offices',
          eyebrow: 'Get in touch',
          title: 'We’re ready to help you!',
          items: [
            { city: 'Las Vegas, United States', address: '82 W. Wild Horse Drive Warren, MI 48089' },
            { city: 'Buenos Aires Argentina', address: '8605 Sugar Ave. Sugar Land, TX 77478' },
            { city: 'Montevideo, Uruguay', address: '7757 El Dorado Ave. Libertyville, IL 60048' }
          ]
        },
        { type: 'contactForm' },
        cta
      ]
    }
  };
