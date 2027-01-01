import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCliClient } from 'sanity/cli';
import { CALCULATOR, FAQS, PAGES, POSTS, PROJECTS, SERVICES, SITE, TESTIMONIALS } from '../src/content.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '..', 'public');
const client = getCliClient({ apiVersion: '2024-10-01' });

const assetCache = new Map();

function key(prefix, index) {
  return `${prefix}-${index}-${Math.random().toString(36).slice(2, 7)}`;
}

async function toImageField(assetPath) {
  if (!assetPath || typeof assetPath !== 'string' || !assetPath.startsWith('/')) return undefined;
  if (assetCache.has(assetPath)) return assetCache.get(assetPath);

  const filePath = path.join(publicDir, assetPath.replace(/^\/+/, ''));
  if (!fs.existsSync(filePath)) return undefined;

  const ext = path.extname(filePath).toLowerCase();
  const contentType = ext === '.svg' ? 'image/svg+xml' : ext === '.png' ? 'image/png' : 'image/jpeg';
  const uploaded = await client.assets.upload('image', fs.createReadStream(filePath), {
    filename: path.basename(filePath),
    contentType
  });

  const ref = {
    _type: 'image',
    asset: { _type: 'reference', _ref: uploaded._id }
  };
  assetCache.set(assetPath, ref);
  return ref;
}

async function mapContentItem(item, prefix, index) {
  const mapped = {
    _type: 'contentItem',
    _key: key(prefix, index)
  };
  const normalized = {
    ...item,
    ...(item.title === undefined && item.city !== undefined ? { title: item.city } : {}),
    ...(item.body === undefined && item.address !== undefined ? { body: item.address } : {})
  };
  const copyFields = ['title', 'body', 'meta', 'value', 'label', 'name', 'role', 'phone', 'quote', 'category', 'date', 'href', 'tags'];
  for (const field of copyFields) {
    if (normalized[field] !== undefined) mapped[field] = normalized[field];
  }
  if (item.cta) mapped.cta = { _type: 'object', label: item.cta.label, href: item.cta.href };
  const img = await toImageField(item.image);
  if (img) mapped.image = img;
  const icon = await toImageField(item.icon);
  if (icon) mapped.icon = icon;
  const logo = await toImageField(item.logo);
  if (logo) mapped.logo = logo;
  return mapped;
}

async function mapSection(section, index) {
  const mapped = {
    _type: 'contentSection',
    _key: key('sec', index)
  };
  const scalarFields = [
    'type', 'variant', 'eyebrow', 'title', 'body', 'extendedBody', 'stat', 'statLabel',
    'sideTitle', 'sideBody', 'quote', 'quoteBy', 'newsletter', 'reverse', 'columns',
    'deliverablesTitle', 'outcomesTitle', 'tags'
  ];
  for (const field of scalarFields) {
    if (section[field] !== undefined) mapped[field] = section[field];
  }
  if (section.cta) mapped.cta = { _type: 'object', label: section.cta.label, href: section.cta.href };
  if (section.image) mapped.image = await toImageField(section.image);
  if (section.heroImage) mapped.heroImage = await toImageField(section.heroImage);
  if (section.decor) mapped.decor = await toImageField(section.decor);
  if (section.signature) mapped.signature = await toImageField(section.signature);
  if (section.images?.length) {
    const imgs = await Promise.all(section.images.map((src) => toImageField(src)));
    mapped.images = imgs.filter(Boolean).map((img, i) => ({ ...img, _key: key('img', i) }));
  }
  if (section.features?.length) {
    mapped.features = await Promise.all(section.features.map((f, i) => mapContentItem(f, 'feat', i)));
  }
  if (section.items?.length) {
    mapped.items = await Promise.all(section.items.map((item, i) => mapContentItem(item, 'item', i)));
  }
  if (section.sidebar) {
    mapped.sidebar = {
      _type: 'object',
      categories: section.sidebar.categories || [],
      tags: section.sidebar.tags || [],
      popular: section.sidebar.popular?.length
        ? await Promise.all(section.sidebar.popular.map((p, i) => mapContentItem(p, 'pop', i)))
        : []
    };
  }
  return mapped;
}

function toPortableText(paragraphs = []) {
  return paragraphs.map((text, index) => ({
    _type: 'block',
    _key: key('blk', index),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: key('spn', index), text, marks: [] }]
  }));
}

async function run() {
  console.log('Uploading assets and seeding Sanity dataset...');

  // 1. Site Settings singleton
  const logoRef = await toImageField(SITE.logo);
  const ogImageRef = await toImageField(SITE.ogImage);
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    brand: SITE.brand,
    tagline: SITE.tagline,
    logo: logoRef,
    ...(ogImageRef ? { ogImage: ogImageRef } : {}),
    defaultTitle: SITE.defaultTitle,
    defaultDescription: SITE.defaultDescription,
    headerCta: SITE.headerCta,
    nav: SITE.nav.map((item, i) => ({
      _type: 'navItem',
      _key: key('nav', i),
      label: item.label,
      href: item.href,
      ...(item.children?.length
        ? {
            children: item.children.map((sub, j) => ({
              _type: 'navSubItem',
              _key: key('sub', j),
              label: sub.label,
              href: sub.href
            }))
          }
        : {})
    })),
    footerLinks: SITE.footerLinks.map((link, i) => ({
      _type: 'navSubItem',
      _key: key('flink', i),
      label: link.label,
      href: link.href
    })),
    footerCtaEyebrow: SITE.footerCtaEyebrow,
    footerCtaTitle: SITE.footerCtaTitle,
    footerCtaButton: SITE.footerCtaButton,
    address: SITE.address,
    email: SITE.email,
    phone: SITE.phone,
    ...(SITE.contactFormEndpoint ? { contactFormEndpoint: SITE.contactFormEndpoint } : {}),
    socials: SITE.socials.map((s, i) => ({
      _type: 'navSubItem',
      _key: key('soc', i),
      label: s.label,
      href: s.href
    })),
    ...(SITE.festiveOffer ? { festiveOffer: { _type: 'object', ...SITE.festiveOffer } } : {}),
    copyright: SITE.copyright
  });
  console.log('✓ siteSettings');

  // 2. Services
  for (const svc of SERVICES) {
    await client.createOrReplace({
      _id: `service-${svc.slug}`,
      _type: 'service',
      title: svc.title,
      slug: { _type: 'slug', current: svc.slug },
      order: svc.order,
      featuredOnHome: svc.featuredOnHome,
      icon: await toImageField(svc.icon),
      image: await toImageField(svc.image),
      shortDescription: svc.shortDescription,
      seoTitle: svc.seoTitle,
      seoDescription: svc.seoDescription,
      heroSubtitle: svc.heroSubtitle,
      overviewEyebrow: svc.overviewEyebrow,
      overviewTitle: svc.overviewTitle,
      overviewBody: svc.overviewBody,
      extendedBody: svc.extendedBody,
      detailImage: await toImageField(svc.detailImage),
      deliverablesTitle: svc.deliverablesTitle,
      deliverables: await Promise.all((svc.deliverables || []).map((d, i) => mapContentItem(d, 'deliv', i))),
      outcomesTitle: svc.outcomesTitle,
      outcomes: svc.outcomes || [],
      sidebarTitle: svc.sidebarTitle,
      sidebarBody: svc.sidebarBody,
      sidebarCtaLabel: svc.sidebarCtaLabel,
      processEyebrow: svc.processEyebrow,
      processTitle: svc.processTitle,
      processSteps: await Promise.all((svc.processSteps || []).map((s, i) => mapContentItem(s, 'proc', i))),
      faqEyebrow: svc.faqEyebrow,
      faqTitle: svc.faqTitle,
      faqs: await Promise.all((svc.faqs || []).map((f, i) => mapContentItem(f, 'sfaq', i))),
      bottomCtaEyebrow: svc.bottomCtaEyebrow,
      bottomCtaTitle: svc.bottomCtaTitle,
      bottomCtaBody: svc.bottomCtaBody,
      bottomCtaLabel: svc.bottomCtaLabel
    });
    console.log(`✓ service: ${svc.slug}`);
  }

  // 3. Blog posts (keep synced to POSTS)
  const keepPostIds = new Set(POSTS.map((p) => `post-${p.slug}`));
  const existingPosts = await client.fetch('*[_type == "post"]._id');
  for (const id of existingPosts) {
    if (!keepPostIds.has(id)) {
      await client.delete(id);
      console.log(`- deleted stale post: ${id}`);
    }
  }
  for (const post of POSTS) {
    const parsed = new Date(post.date);
    await client.createOrReplace({
      _id: `post-${post.slug}`,
      _type: 'post',
      title: post.title,
      slug: { _type: 'slug', current: post.slug },
      category: post.category,
      publishedAt: Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString(),
      dateLabel: post.date,
      readTime: post.readTime,
      authorName: post.authorName,
      authorRole: post.authorRole,
      featured: Boolean(post.featured),
      image: await toImageField(post.image),
      excerpt: post.excerpt,
      tags: post.tags || [],
      body: toPortableText(Array.isArray(post.body) ? post.body : [String(post.body || '')]),
      seoDescription: post.excerpt
    });
    console.log(`✓ post: ${post.slug}`);
  }

  // 4. Case studies / projects (keep synced to PROJECTS)
  const keepProjectIds = new Set(PROJECTS.map((p) => `project-${p.slug}`));
  const existingProjects = await client.fetch('*[_type == "project"]._id');
  for (const id of existingProjects) {
    if (!keepProjectIds.has(id)) {
      await client.delete(id);
      console.log(`- deleted stale project: ${id}`);
    }
  }
  for (const proj of PROJECTS) {
    const gallery = proj.gallery?.length
      ? (await Promise.all(proj.gallery.map((src) => toImageField(src))))
          .filter(Boolean)
          .map((item, idx) => ({ ...item, _key: key('pgal', idx) }))
      : [];
    await client.createOrReplace({
      _id: `project-${proj.slug}`,
      _type: 'project',
      title: proj.title,
      slug: { _type: 'slug', current: proj.slug },
      order: proj.order,
      category: proj.category,
      client: proj.client,
      year: proj.year,
      featuredOnHome: proj.featuredOnHome,
      image: await toImageField(proj.image),
      ...(proj.previewDesktop ? { previewDesktop: await toImageField(proj.previewDesktop) } : {}),
      ...(proj.previewMobile ? { previewMobile: await toImageField(proj.previewMobile) } : {}),
      ...(gallery.length ? { gallery } : {}),
      summary: proj.summary,
      challenge: proj.challenge,
      solution: proj.solution,
      results: proj.results || [],
      servicesUsed: proj.servicesUsed || [],
      ...(proj.liveUrl ? { liveUrl: proj.liveUrl } : {}),
      ...(proj.embedUrl ? { embedUrl: proj.embedUrl } : {})
    });
    console.log(`✓ project: ${proj.slug}`);
  }

  // 5. FAQs
  for (let i = 0; i < FAQS.length; i += 1) {
    const faq = FAQS[i];
    await client.createOrReplace({
      _id: `faq-${i + 1}`,
      _type: 'faqItem',
      question: faq.title,
      answer: faq.body,
      order: i + 1,
      showOnHome: faq.showOnHome !== false
    });
  }
  console.log(`✓ ${FAQS.length} faqItems`);

  // 6. Testimonials
  for (let i = 0; i < TESTIMONIALS.length; i += 1) {
    const t = TESTIMONIALS[i];
    await client.createOrReplace({
      _id: `testimonial-${i + 1}`,
      _type: 'testimonial',
      name: t.name,
      role: t.role,
      quote: t.quote,
      order: i + 1
    });
  }
  console.log(`✓ ${TESTIMONIALS.length} testimonials`);

  // 7. Calculator configuration singleton
  const calcServices = [];
  for (let i = 0; i < CALCULATOR.services.length; i += 1) {
    const svc = CALCULATOR.services[i];
    calcServices.push({
      _type: 'calculatorService',
      _key: key('csvc', i),
      id: svc.id,
      title: svc.title,
      subtitle: svc.subtitle,
      icon: await toImageField(svc.icon),
      typesLabel: svc.typesLabel,
      types: (svc.types || []).map((t, j) => ({
        _type: 'calculatorOption',
        _key: key('ctype', j),
        id: t.id,
        title: t.title,
        price: t.price,
        ...(t.badge ? { badge: t.badge } : {}),
        description: t.description,
        includes: t.includes || []
      })),
      addons: (svc.addons || []).map((a, j) => ({
        _type: 'calculatorAddon',
        _key: key('cadd', j),
        id: a.id,
        title: a.title,
        price: a.price,
        description: a.description
      }))
    });
  }
  await client.createOrReplace({
    _id: 'calculatorConfig',
    _type: 'calculatorConfig',
    eyebrow: CALCULATOR.eyebrow,
    title: CALCULATOR.title,
    body: CALCULATOR.body,
    currency: CALCULATOR.currency,
    services: calcServices
  });
  console.log('✓ calculatorConfig');

  // 8. Route pages
  for (const page of Object.values(PAGES)) {
    const sections = await Promise.all((page.sections || []).map((sec, i) => mapSection(sec, i)));
    await client.createOrReplace({
      _id: `page-${page.slug}`,
      _type: 'routePage',
      title: page.title,
      slug: { _type: 'slug', current: page.slug },
      description: page.description,
      sections
    });
    console.log(`✓ routePage: ${page.slug}`);
  }

  console.log(`Done! Uploaded ${assetCache.size} unique assets.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
