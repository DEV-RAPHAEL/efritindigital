// Drop this file into a Sanity Studio's schemaTypes folder and import `schemaTypes` in sanity.config.ts.
const imageField = { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } };
const ctaField = {
  name: 'cta',
  title: 'Link / Button',
  type: 'object',
  fields: [
    { name: 'label', title: 'Label', type: 'string' },
    { name: 'href', title: 'URL', type: 'string' }
  ]
};

const navSubItem = {
  name: 'navSubItem',
  title: 'Submenu item',
  type: 'object',
  fields: [
    { name: 'label', title: 'Label', type: 'string' },
    { name: 'href', title: 'URL', type: 'string' }
  ]
};

const navItem = {
  name: 'navItem',
  title: 'Navigation item',
  type: 'object',
  fields: [
    { name: 'label', title: 'Label', type: 'string' },
    { name: 'href', title: 'URL', type: 'string' },
    { name: 'children', title: 'Dropdown links (optional)', type: 'array', of: [navSubItem] }
  ]
};

const contentItem = {
  name: 'contentItem',
  title: 'Item',
  type: 'object',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'body', title: 'Body', type: 'text' },
    { name: 'meta', title: 'Meta (e.g. 01)', type: 'string' },
    { name: 'value', title: 'Stat value', type: 'string' },
    { name: 'label', title: 'Stat label', type: 'string' },
    { name: 'name', title: 'Person name', type: 'string' },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'phone', title: 'Phone', type: 'string' },
    { name: 'quote', title: 'Quote', type: 'text' },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'date', title: 'Date', type: 'string' },
    { name: 'href', title: 'URL', type: 'string' },
    imageField,
    { name: 'icon', title: 'Icon', type: 'image' },
    { name: 'logo', title: 'Logo', type: 'image' },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    ctaField
  ],
  preview: { select: { title: 'title', subtitle: 'body' } }
};

const sidebarField = {
  name: 'sidebar',
  title: 'Blog sidebar',
  type: 'object',
  fields: [
    { name: 'popular', title: 'Popular posts', type: 'array', of: [contentItem] },
    { name: 'categories', title: 'Categories', type: 'array', of: [{ type: 'string' }] },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }
  ]
};

const contentSection = {
  name: 'contentSection',
  title: 'Section',
  type: 'object',
  fields: [
    {
      name: 'type',
      title: 'Section type',
      type: 'string',
      options: {
        list: [
          { title: 'Hero', value: 'hero' },
          { title: 'Page hero', value: 'pageHero' },
          { title: 'About overview', value: 'aboutOverview' },
          { title: 'Split text + image', value: 'split' },
          { title: 'Services', value: 'services' },
          { title: 'Service detail', value: 'serviceDetail' },
          { title: 'Stats', value: 'stats' },
          { title: 'Projects / Case studies', value: 'projects' },
          { title: 'Team', value: 'team' },
          { title: 'Testimonials', value: 'testimonials' },
          { title: 'Blog posts', value: 'posts' },
          { title: 'Cards', value: 'cards' },
          { title: 'Highlight', value: 'highlight' },
          { title: 'Features', value: 'features' },
          { title: 'FAQ', value: 'faq' },
          { title: 'Callout', value: 'callout' },
          { title: 'Awards', value: 'awards' },
          { title: 'Offices', value: 'offices' },
          { title: 'Contact form', value: 'contactForm' },
          { title: 'Project cost calculator', value: 'calculator' },
          { title: 'CTA', value: 'cta' }
        ]
      }
    },
    { name: 'variant', title: 'Layout variant (e.g. grid, services, values)', type: 'string' },
    { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
    { name: 'title', title: 'Title (use | for line breaks)', type: 'string' },
    { name: 'body', title: 'Body', type: 'text' },
    { name: 'extendedBody', title: 'Extended body', type: 'text' },
    imageField,
    { name: 'heroImage', title: 'Hero background image (optional override)', type: 'image', options: { hotspot: true } },
    { name: 'decor', title: 'Decorative image', type: 'image' },
    { name: 'signature', title: 'Signature image', type: 'image' },
    { name: 'images', title: 'Extra images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
    { name: 'avatars', title: 'Avatars', type: 'array', of: [{ type: 'image' }] },
    { name: 'stat', title: 'Hero stat', type: 'string' },
    { name: 'statLabel', title: 'Hero stat label', type: 'string' },
    { name: 'sideTitle', title: 'Side card title', type: 'string' },
    { name: 'sideBody', title: 'Side card body', type: 'text' },
    { name: 'quote', title: 'Quote', type: 'text' },
    { name: 'quoteBy', title: 'Quote by', type: 'string' },
    { name: 'newsletter', title: 'Newsletter heading', type: 'string' },
    { name: 'reverse', title: 'Reverse layout', type: 'boolean' },
    { name: 'columns', title: 'Columns', type: 'number' },
    { name: 'deliverablesTitle', title: 'Deliverables heading', type: 'string' },
    { name: 'outcomesTitle', title: 'Outcomes heading', type: 'string' },
    { name: 'tags', title: 'Highlights / outcomes', type: 'array', of: [{ type: 'string' }] },
    { name: 'features', title: 'Features', type: 'array', of: [contentItem] },
    { name: 'items', title: 'Items', type: 'array', of: [contentItem] },
    sidebarField,
    ctaField
  ],
  preview: { select: { title: 'title', subtitle: 'type' } }
};

export const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'brand', title: 'Brand name', type: 'string' },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'logo', title: 'Logo', type: 'image' },
    { name: 'defaultTitle', title: 'Default SEO title', type: 'string' },
    { name: 'defaultDescription', title: 'Default SEO description', type: 'text' },
    { name: 'ogImage', title: 'Default social share image (OG image)', type: 'image', options: { hotspot: true } },
    { name: 'headerCta', title: 'Header CTA button', type: 'object', fields: ctaField.fields },
    { name: 'nav', title: 'Header navigation', type: 'array', of: [navItem] },
    { name: 'footerLinks', title: 'Footer links', type: 'array', of: [navSubItem] },
    { name: 'footerCtaEyebrow', title: 'Footer CTA eyebrow', type: 'string' },
    { name: 'footerCtaTitle', title: 'Footer CTA title', type: 'string' },
    { name: 'footerCtaButton', title: 'Footer CTA button', type: 'object', fields: ctaField.fields },
    { name: 'address', title: 'Business address', type: 'string' },
    { name: 'email', title: 'Contact email', type: 'string' },
    { name: 'phone', title: 'Contact phone', type: 'string' },
    { name: 'contactFormEndpoint', title: 'Contact form webhook / Google Apps Script / Formspree URL (optional)', type: 'url' },
    { name: 'newsletterEndpoint', title: 'Newsletter webhook URL (optional)', type: 'url' },
    { name: 'socials', title: 'Social links', type: 'array', of: [navSubItem] },
    {
      name: 'festiveOffer',
      title: 'Festive Season Offer & Popup',
      type: 'object',
      fields: [
        { name: 'enabled', title: 'Enable festive discount & popup', type: 'boolean', initialValue: true },
        { name: 'badge', title: 'Popup badge', type: 'string' },
        { name: 'title', title: 'Popup heading', type: 'string' },
        { name: 'body', title: 'Popup message', type: 'text' },
        { name: 'highlight', title: 'Offer highlight pill', type: 'string' },
        { name: 'ctaLabel', title: 'Button label', type: 'string' },
        { name: 'ctaHref', title: 'Button destination URL', type: 'string' },
        { name: 'baseDiscountPercent', title: 'Base package discount (%)', type: 'number' },
        { name: 'bundleDiscountPercent', title: 'Bundle discount (%) with add-ons', type: 'number' },
        { name: 'bundleMinAddons', title: 'Minimum add-ons for bundle discount', type: 'number' }
      ]
    },
    { name: 'copyright', title: 'Copyright text', type: 'string' }
  ],
  preview: { select: { title: 'brand', subtitle: 'email' } }
};

export const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    { name: 'title', title: 'Service title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'URL slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() },
    { name: 'order', title: 'Display order', type: 'number' },
    { name: 'featuredOnHome', title: 'Show in Home & header menu', type: 'boolean', initialValue: true },
    { name: 'icon', title: 'Service icon (SVG / PNG)', type: 'image' },
    { name: 'image', title: 'Card & hero image', type: 'image', options: { hotspot: true } },
    { name: 'shortDescription', title: 'Card summary (Home & Services grid)', type: 'text' },
    { name: 'seoTitle', title: 'SEO browser title', type: 'string' },
    { name: 'seoDescription', title: 'SEO meta description', type: 'text' },
    { name: 'heroSubtitle', title: 'Hero subtitle', type: 'text' },
    { name: 'overviewEyebrow', title: 'Overview eyebrow', type: 'string' },
    { name: 'overviewTitle', title: 'Overview heading', type: 'string' },
    { name: 'overviewBody', title: 'Overview lead paragraph', type: 'text' },
    { name: 'extendedBody', title: 'Overview supporting paragraph', type: 'text' },
    { name: 'detailImage', title: 'Detail showcase image', type: 'image', options: { hotspot: true } },
    { name: 'deliverablesTitle', title: 'Deliverables heading', type: 'string' },
    { name: 'deliverables', title: 'Deliverables ("What is included")', type: 'array', of: [contentItem] },
    { name: 'outcomesTitle', title: 'Outcomes heading', type: 'string' },
    { name: 'outcomes', title: 'Outcomes checklist', type: 'array', of: [{ type: 'string' }] },
    { name: 'sidebarTitle', title: 'Sidebar CTA title', type: 'string' },
    { name: 'sidebarBody', title: 'Sidebar CTA text', type: 'text' },
    { name: 'sidebarCtaLabel', title: 'Sidebar CTA button label', type: 'string' },
    { name: 'processEyebrow', title: 'Process eyebrow', type: 'string' },
    { name: 'processTitle', title: 'Process heading', type: 'string' },
    { name: 'processSteps', title: 'Process steps', type: 'array', of: [contentItem] },
    { name: 'faqEyebrow', title: 'FAQ eyebrow', type: 'string' },
    { name: 'faqTitle', title: 'FAQ heading', type: 'string' },
    { name: 'faqs', title: 'Service FAQs', type: 'array', of: [contentItem] },
    { name: 'bottomCtaEyebrow', title: 'Bottom CTA eyebrow', type: 'string' },
    { name: 'bottomCtaTitle', title: 'Bottom CTA title', type: 'string' },
    { name: 'bottomCtaBody', title: 'Bottom CTA body', type: 'text' },
    { name: 'bottomCtaLabel', title: 'Bottom CTA button label', type: 'string' }
  ],
  orderings: [{ title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'shortDescription', media: 'image' } }
};

export const post = {
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    { name: 'title', title: 'Post title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'URL slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'publishedAt', title: 'Published date', type: 'datetime' },
    { name: 'dateLabel', title: 'Display date (optional, e.g. 12 Dec 2026)', type: 'string' },
    { name: 'readTime', title: 'Read time (e.g. 4 min read)', type: 'string' },
    { name: 'authorName', title: 'Author name', type: 'string' },
    { name: 'authorRole', title: 'Author role', type: 'string' },
    { name: 'featured', title: 'Featured post', type: 'boolean', initialValue: false },
    { name: 'image', title: 'Cover image', type: 'image', options: { hotspot: true } },
    { name: 'excerpt', title: 'Short excerpt', type: 'text' },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'body',
      title: 'Article body',
      type: 'array',
      of: [
        { type: 'block' },
        { type: 'image', options: { hotspot: true } }
      ]
    },
    { name: 'seoDescription', title: 'SEO meta description', type: 'text' }
  ],
  orderings: [{ title: 'Newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } }
};

export const project = {
  name: 'project',
  title: 'Case Study / Project',
  type: 'document',
  fields: [
    { name: 'title', title: 'Project / Client name', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'URL slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() },
    { name: 'order', title: 'Display order', type: 'number' },
    { name: 'category', title: 'Category (e.g. Web Design)', type: 'string' },
    { name: 'client', title: 'Client', type: 'string' },
    { name: 'year', title: 'Year', type: 'string' },
    { name: 'featuredOnHome', title: 'Show on Home', type: 'boolean', initialValue: true },
    { name: 'image', title: 'Cover image', type: 'image', options: { hotspot: true } },
    { name: 'logo', title: 'Client logo (optional)', type: 'image' },
    { name: 'gallery', title: 'Results / proof gallery', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
    { name: 'summary', title: 'Short summary', type: 'text' },
    { name: 'challenge', title: 'The challenge', type: 'text' },
    { name: 'solution', title: 'What we delivered', type: 'text' },
    { name: 'results', title: 'Key outcomes / results', type: 'array', of: [{ type: 'string' }] },
    { name: 'servicesUsed', title: 'Services provided', type: 'array', of: [{ type: 'string' }] },
    { name: 'liveUrl', title: 'Live website URL (optional)', type: 'url' },
    { name: 'previewDesktop', title: 'Scrollable website preview — Desktop (optional)', type: 'image', options: { hotspot: true } },
    { name: 'previewMobile', title: 'Scrollable website preview — Mobile (optional)', type: 'image', options: { hotspot: true } },
    { name: 'embedUrl', title: 'Live iframe embed URL (only if target site allows framing)', type: 'url' }
  ],
  orderings: [{ title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } }
};

export const faqItem = {
  name: 'faqItem',
  title: 'FAQ',
  type: 'document',
  fields: [
    { name: 'question', title: 'Question', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'answer', title: 'Answer', type: 'text', validation: (Rule) => Rule.required() },
    { name: 'order', title: 'Display order', type: 'number' },
    { name: 'showOnHome', title: 'Show on Home FAQs', type: 'boolean', initialValue: true }
  ],
  orderings: [{ title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'question', subtitle: 'answer' } }
};

export const testimonial = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'name', title: 'Client name', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'role', title: 'Role / Company', type: 'string' },
    { name: 'quote', title: 'Testimonial quote', type: 'text', validation: (Rule) => Rule.required() },
    { name: 'order', title: 'Display order', type: 'number' }
  ],
  orderings: [{ title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'role' } }
};

export const routePage = {
  name: 'routePage',
  title: 'Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Browser title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'description', title: 'Meta description', type: 'text' },
    { name: 'sections', title: 'Sections', type: 'array', of: [contentSection] }
  ],
  preview: { select: { title: 'title', subtitle: 'slug.current' } }
};

const calculatorOption = {
  name: 'calculatorOption',
  title: 'Calculator project type',
  type: 'object',
  fields: [
    { name: 'id', title: 'Option ID', type: 'string' },
    { name: 'title', title: 'Type title', type: 'string' },
    { name: 'price', title: 'Base price (GBP)', type: 'number' },
    { name: 'badge', title: 'Badge (optional)', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'includes', title: 'Included highlights', type: 'array', of: [{ type: 'string' }] }
  ],
  preview: { select: { title: 'title', subtitle: 'price' } }
};

const calculatorAddon = {
  name: 'calculatorAddon',
  title: 'Calculator add-on feature',
  type: 'object',
  fields: [
    { name: 'id', title: 'Add-on ID', type: 'string' },
    { name: 'title', title: 'Feature title', type: 'string' },
    { name: 'price', title: 'Add-on price (GBP)', type: 'number' },
    { name: 'description', title: 'Description', type: 'text' }
  ],
  preview: { select: { title: 'title', subtitle: 'price' } }
};

const calculatorService = {
  name: 'calculatorService',
  title: 'Calculator service',
  type: 'object',
  fields: [
    { name: 'id', title: 'Service ID', type: 'string' },
    { name: 'title', title: 'Service title', type: 'string' },
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'icon', title: 'Icon', type: 'image' },
    { name: 'typesLabel', title: 'Step 2 question heading', type: 'string' },
    { name: 'types', title: 'Project types', type: 'array', of: [calculatorOption] },
    { name: 'addons', title: 'Add-on features', type: 'array', of: [calculatorAddon] }
  ],
  preview: { select: { title: 'title', subtitle: 'subtitle' } }
};

export const calculatorConfig = {
  name: 'calculatorConfig',
  title: 'Pricing Calculator',
  type: 'document',
  fields: [
    { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
    { name: 'title', title: 'Heading', type: 'string' },
    { name: 'body', title: 'Intro copy', type: 'text' },
    { name: 'currency', title: 'Currency code (e.g. GBP)', type: 'string', initialValue: 'GBP' },
    { name: 'services', title: 'Services & pricing', type: 'array', of: [calculatorService] }
  ],
  preview: { select: { title: 'title', subtitle: 'currency' } }
};

export const sectionTypes = [
  contentSection,
  contentItem,
  navItem,
  navSubItem,
  calculatorService,
  calculatorOption,
  calculatorAddon
];
export const schemaTypes = [
  siteSettings,
  calculatorConfig,
  routePage,
  service,
  post,
  project,
  faqItem,
  testimonial,
  ...sectionTypes
];
