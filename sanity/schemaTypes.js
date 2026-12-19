// Drop this file into a Sanity Studio's schemaTypes folder and add both exports to schema.types.
const imageField = { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } };
const ctaField = {
  name: 'cta', title: 'Link', type: 'object',
  fields: [
    { name: 'label', title: 'Label', type: 'string' },
    { name: 'href', title: 'URL', type: 'string' }
  ]
};

const contentItem = {
  name: 'contentItem', title: 'Item', type: 'object',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'body', title: 'Body', type: 'text' },
    { name: 'meta', title: 'Meta (e.g. 01.)', type: 'string' },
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
  name: 'sidebar', title: 'Blog sidebar', type: 'object',
  fields: [
    { name: 'popular', title: 'Popular posts', type: 'array', of: [contentItem] },
    { name: 'categories', title: 'Categories', type: 'array', of: [{ type: 'string' }] },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }
  ]
};

const contentSection = {
  name: 'contentSection', title: 'Section', type: 'object',
  fields: [
    {
      name: 'type', title: 'Section type', type: 'string',
      options: {
        list: [
          { title: 'Hero', value: 'hero' },
          { title: 'Page hero', value: 'pageHero' },
          { title: 'Split text + image', value: 'split' },
          { title: 'Services', value: 'services' },
          { title: 'Service detail', value: 'serviceDetail' },
          { title: 'Stats', value: 'stats' },
          { title: 'Projects', value: 'projects' },
          { title: 'Team', value: 'team' },
          { title: 'Testimonials', value: 'testimonials' },
          { title: 'Posts', value: 'posts' },
          { title: 'Cards', value: 'cards' },
          { title: 'Features', value: 'features' },
          { title: 'FAQ', value: 'faq' },
          { title: 'Callout', value: 'callout' },
          { title: 'Awards', value: 'awards' },
          { title: 'Offices', value: 'offices' },
          { title: 'Contact form', value: 'contactForm' },
          { title: 'CTA', value: 'cta' }
        ]
      }
    },
    { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
    { name: 'title', title: 'Title (use | for line breaks)', type: 'string' },
    { name: 'body', title: 'Body', type: 'text' },
    { name: 'extendedBody', title: 'Extended body', type: 'text' },
    imageField,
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

export const routePage = {
  name: 'routePage', title: 'Page', type: 'document',
  fields: [
    { name: 'title', title: 'Browser title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'description', title: 'Meta description', type: 'text' },
    { name: 'sections', title: 'Sections', type: 'array', of: [contentSection] }
  ],
  preview: { select: { title: 'title', subtitle: 'slug.current' } }
};

export const sectionTypes = [contentSection, contentItem];
