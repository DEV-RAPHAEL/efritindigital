import { SANITY } from './config.js';

export function compact(object = {}) {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value != null));
}

export function normalizeCta(cta) {
  if (!cta || typeof cta !== 'object') return null;
  return { label: cta.label || '', href: cta.href || '#' };
}

export function normalizeItem(item = {}) {
  const clean = compact(item);
  const imageKeys = { imageUrl: 'image', iconUrl: 'icon', logoUrl: 'logo' };
  Object.entries(imageKeys).forEach(([from, to]) => {
    if (clean[from]) clean[to] = clean[from];
  });
  const cta = normalizeCta(clean.cta);
  if (cta) clean.cta = cta;
  return clean;
}

export function normalizeSection(section = {}) {
  const clean = compact(section);
  const imageKeys = {
    imageUrl: 'image',
    heroImageUrl: 'heroImage',
    decorUrl: 'decor',
    signatureUrl: 'signature'
  };
  Object.entries(imageKeys).forEach(([from, to]) => {
    if (clean[from]) clean[to] = clean[from];
  });
  if (clean.imageUrls?.length) clean.images = clean.imageUrls;
  if (clean.items) clean.items = clean.items.map(normalizeItem);
  if (clean.features) clean.features = clean.features.map(normalizeItem);
  if (clean.sidebar?.popular) {
    clean.sidebar = { ...clean.sidebar, popular: clean.sidebar.popular.map(normalizeItem) };
  }
  const cta = normalizeCta(clean.cta);
  if (cta) clean.cta = cta;
  return clean;
}

export function normalizePage(result, fallback = {}) {
  const clean = compact(result);
  const sections = (clean.sections?.length ? clean.sections : fallback.sections || []).map((section, index) => {
    const base = fallback.sections?.[index] || {};
    return { ...base, ...normalizeSection(section) };
  });
  return { ...fallback, ...clean, sections };
}

function formatDate(isoOrLabel) {
  if (!isoOrLabel) return '';
  const parsed = new Date(isoOrLabel);
  if (Number.isNaN(parsed.getTime())) return String(isoOrLabel);
  return parsed.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function normalizeService(raw = {}) {
  const clean = compact(raw);
  const slug = clean.slug?.current || clean.slug || '';
  const image = clean.imageUrl || clean.image || '';
  const icon = clean.iconUrl || clean.icon || '';
  const detailImage = clean.detailImageUrl || clean.detailImage || image;
  const deliverables = (clean.deliverables || []).map(normalizeItem);
  const processSteps = (clean.processSteps || []).map(normalizeItem);
  const faqs = (clean.faqs || []).map(normalizeItem);

  return {
    ...clean,
    slug,
    icon,
    image,
    detailImage,
    body: clean.shortDescription || clean.body || '',
    href: slug ? `/our-services/${slug}` : (clean.href || '/our-services'),
    deliverables,
    processSteps,
    faqs
  };
}

export function buildServicePageData(serviceDoc, allServices = []) {
  const serviceLinks = allServices.map(({ title, href }) => ({ title, href }));
  return {
    slug: serviceDoc.slug,
    title: serviceDoc.seoTitle || `${serviceDoc.title} | Efritin Digital`,
    description: serviceDoc.seoDescription || serviceDoc.heroSubtitle || serviceDoc.body,
    sections: [
      {
        type: 'pageHero',
        variant: 'services',
        eyebrow: `Home / Services / ${serviceDoc.title}`,
        title: serviceDoc.title,
        body: serviceDoc.heroSubtitle || serviceDoc.body,
        heroImage: serviceDoc.image
      },
      {
        type: 'serviceDetail',
        eyebrow: serviceDoc.overviewEyebrow || 'Service overview',
        title: serviceDoc.overviewTitle || serviceDoc.title,
        body: serviceDoc.overviewBody || serviceDoc.body,
        extendedBody: serviceDoc.extendedBody,
        image: serviceDoc.detailImage || serviceDoc.image,
        imageAlt: serviceDoc.title,
        deliverablesTitle: serviceDoc.deliverablesTitle || 'What is included',
        features: serviceDoc.deliverables || [],
        outcomesTitle: serviceDoc.outcomesTitle || 'How this helps your business',
        tags: serviceDoc.outcomes || [],
        items: serviceLinks,
        sideTitle: serviceDoc.sidebarTitle || 'Tell us about your project',
        sideBody: serviceDoc.sidebarBody || 'Share what you want to achieve and we will recommend a practical next step.',
        cta: { label: serviceDoc.sidebarCtaLabel || 'Request a consultation', href: '/contact' }
      },
      ...(serviceDoc.processSteps?.length
        ? [{
            type: 'cards',
            eyebrow: serviceDoc.processEyebrow || 'How we work',
            title: serviceDoc.processTitle || 'Our process',
            columns: 4,
            items: serviceDoc.processSteps
          }]
        : []),
      ...(serviceDoc.faqs?.length
        ? [{
            type: 'faq',
            eyebrow: serviceDoc.faqEyebrow || 'FAQs',
            title: serviceDoc.faqTitle || `Common questions about ${serviceDoc.title}`,
            items: serviceDoc.faqs
          }]
        : []),
      {
        type: 'cta',
        eyebrow: serviceDoc.bottomCtaEyebrow || 'Ready to move forward?',
        title: serviceDoc.bottomCtaTitle || 'Let’s talk about your next step',
        body: serviceDoc.bottomCtaBody || 'Tell us what your business needs and we will discuss the options together.',
        href: '/contact',
        label: serviceDoc.bottomCtaLabel || 'Request a consultation',
        newsletter: false
      }
    ]
  };
}

export function normalizePost(raw = {}) {
  const clean = compact(raw);
  const slug = clean.slug?.current || clean.slug || '';
  const image = clean.imageUrl || clean.image || '';
  const date = clean.dateLabel || formatDate(clean.publishedAt) || clean.date || '';
  return {
    ...clean,
    slug,
    image,
    date,
    body: clean.body || [],
    excerpt: clean.excerpt || (typeof clean.body === 'string' ? clean.body : ''),
    href: slug ? `/news/${slug}` : (clean.href || '/news')
  };
}

export function normalizeProject(raw = {}) {
  const clean = compact(raw);
  const slug = clean.slug?.current || clean.slug || '';
  const image = clean.imageUrl || clean.image || '';
  const logo = clean.logoUrl || clean.logo || '';
  const previewDesktop = clean.previewDesktopUrl || clean.previewDesktop || '';
  const previewMobile = clean.previewMobileUrl || clean.previewMobile || '';
  const gallery = clean.galleryUrls?.length ? clean.galleryUrls : (clean.gallery || []);
  return {
    ...clean,
    slug,
    image,
    logo,
    previewDesktop,
    previewMobile,
    gallery,
    href: slug ? `/case-studies/${slug}` : (clean.href || '/case-studies')
  };
}

export function normalizeCalculator(raw, fallback) {
  if (!raw) return fallback;
  const clean = compact(raw);
  const services = clean.services?.length
    ? clean.services.map((svc, index) => {
        const baseSvc = fallback.services?.[index] || {};
        return {
          ...baseSvc,
          ...compact(svc),
          icon: svc.iconUrl || svc.icon || baseSvc.icon || ''
        };
      })
    : fallback.services;
  return { ...fallback, ...clean, services };
}

export function normalizeSiteSettings(raw, fallbackSite, liveServices = []) {
  const clean = compact(raw || {});
  const merged = {
    ...fallbackSite,
    ...clean,
    logo: clean.logoUrl || fallbackSite.logo,
    ogImage: clean.ogImageUrl || fallbackSite.ogImage,
    ...(fallbackSite.festiveOffer || clean.festiveOffer
      ? { festiveOffer: { ...(fallbackSite.festiveOffer || {}), ...(clean.festiveOffer || {}) } }
      : {})
  };

  const serviceSubmenu = liveServices
    .filter((item) => item.featuredOnHome !== false)
    .map((item) => ({ label: item.title, href: item.href }));

  if (!clean.nav?.length && serviceSubmenu.length) {
    merged.nav = merged.nav.map((navItem) =>
      navItem.href === '/our-services' ? { ...navItem, children: serviceSubmenu } : navItem
    );
  }

  return merged;
}

export async function fetchSanityQuery(query) {
  if (!SANITY.projectId) return null;
  const url = `https://${SANITY.projectId}.api.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}?query=${encodeURIComponent(query)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Sanity request failed');
  const data = await response.json();
  return data.result ?? null;
}

export const SITE_DATA_QUERY = `{
  "settings": *[_type == "siteSettings"][0]{
    ...,
    "logoUrl": logo.asset->url,
    "ogImageUrl": ogImage.asset->url
  },
  "services": *[_type == "service"] | order(order asc, _createdAt asc){
    ...,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    "iconUrl": icon.asset->url,
    "detailImageUrl": detailImage.asset->url,
    deliverables[]{ ..., "imageUrl": image.asset->url, "iconUrl": icon.asset->url }
  },
  "posts": *[_type == "post"] | order(publishedAt desc, _createdAt desc){
    ...,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    body[]{
      ...,
      _type == "image" => { ..., "assetUrl": asset->url }
    }
  },
  "projects": *[_type == "project"] | order(order asc, _createdAt asc){
    ...,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    "logoUrl": logo.asset->url,
    "previewDesktopUrl": previewDesktop.asset->url,
    "previewMobileUrl": previewMobile.asset->url,
    "galleryUrls": gallery[].asset->url
  },
  "faqs": *[_type == "faqItem"] | order(order asc, _createdAt asc){
    "title": question,
    "body": answer,
    showOnHome
  },
  "testimonials": *[_type == "testimonial"] | order(order asc, _createdAt asc){
    name,
    role,
    quote
  },
  "calculator": *[_type == "calculatorConfig"][0]{
    ...,
    services[]{
      ...,
      "iconUrl": icon.asset->url
    }
  }
}`;

export function buildRoutePageQuery(slug) {
  return `*[_type == "routePage" && slug.current == "${slug}"][0]{
    title,
    "slug": slug.current,
    description,
    sections[]{
      ...,
      "imageUrl": image.asset->url,
      "heroImageUrl": heroImage.asset->url,
      "decorUrl": decor.asset->url,
      "signatureUrl": signature.asset->url,
      "logoUrl": logo.asset->url,
      "imageUrls": images[].asset->url,
      "avatars": avatars[].asset->url,
      features[]{ ..., "imageUrl": image.asset->url, "iconUrl": icon.asset->url, "logoUrl": logo.asset->url },
      items[]{ ..., "imageUrl": image.asset->url, "logoUrl": logo.asset->url, "iconUrl": icon.asset->url },
      "sidebar": sidebar{ ..., "popular": popular[]{ ..., "imageUrl": image.asset->url } }
    }
  }`;
}
