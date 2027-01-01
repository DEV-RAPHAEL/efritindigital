import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { SANITY } from './config.js';
import { CALCULATOR, FAQS, PAGES, POSTS, PROJECTS, SERVICES, SITE, TESTIMONIALS } from './content.js';
import {
  SITE_DATA_QUERY,
  buildRoutePageQuery,
  buildServicePageData,
  fetchSanityQuery,
  normalizeCalculator,
  normalizePage,
  normalizePost,
  normalizeProject,
  normalizeService,
  normalizeSiteSettings
} from './sanity.js';

const ROUTES = [
  { path: '/', key: 'home', slug: 'home' },
  { path: '/about-us', key: 'about', slug: 'about-us' },
  { path: '/our-services', key: 'services', slug: 'our-services' },
  { path: '/calculator', key: 'calculator', slug: 'calculator' },
  { path: '/case-studies', key: 'cases', slug: 'case-studies-01' },
  { path: '/news', key: 'news', slug: 'blog' },
  { path: '/contact', key: 'contact', slug: 'contact' }
];

const INITIAL_SERVICES = SERVICES.map(normalizeService);
const INITIAL_POSTS = POSTS.map(normalizePost);
const INITIAL_PROJECTS = PROJECTS.map(normalizeProject);
const INITIAL_SITE = normalizeSiteSettings(null, SITE, INITIAL_SERVICES);

const SiteContext = createContext({
  site: INITIAL_SITE,
  services: INITIAL_SERVICES,
  posts: INITIAL_POSTS,
  projects: INITIAL_PROJECTS,
  faqs: FAQS,
  testimonials: TESTIMONIALS,
  calculator: CALCULATOR
});

function useSiteData() {
  return useContext(SiteContext);
}

function SmartLink({ href = '#', children, ...rest }) {
  if (href.startsWith('/')) {
    return <Link to={href} {...rest}>{children}</Link>;
  }
  return <a href={href} {...rest}>{children}</a>;
}

function Heading({ as: Tag = 'h2', text = '', className = '' }) {
  const lines = String(text).split('|');
  return (
    <Tag className={className}>
      {lines.map((line, index) => <span key={index}>{line}</span>)}
    </Tag>
  );
}

function Eyebrow({ children }) {
  if (!children) return null;
  return <div className="eyebrow">{children}</div>;
}

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.16.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

function whatsappHref(phone = '', text = 'Hi Efritin Digital, I would like to discuss a project.') {
  const digits = String(phone).replace(/\(0\)/g, '').replace(/\D/g, '');
  if (!digits) return '#';
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

async function submitLeadForm({ site, payload, mailtoSubject, mailtoBody }) {
  if (site.contactFormEndpoint) {
    const isGoogleScript = /script\.google(usercontent)?\.com/i.test(site.contactFormEndpoint);
    const res = await fetch(site.contactFormEndpoint, {
      method: 'POST',
      headers: isGoogleScript
        ? { 'Content-Type': 'text/plain;charset=utf-8' }
        : { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Endpoint submission failed');
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const json = await res.json().catch(() => null);
      if (json && json.ok === false) throw new Error(json.error || 'Endpoint submission failed');
    }
    return 'endpoint';
  }

  try {
    const phpRes = await fetch('/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const contentType = phpRes.headers.get('content-type') || '';
    if (phpRes.ok && contentType.includes('application/json')) {
      const json = await phpRes.json();
      if (json?.ok) return 'php';
    }
  } catch {
    // PHP mail handler unavailable (static host / local dev); try Netlify Forms next.
  }

  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  if (!isLocal) {
    try {
      const encoded = new URLSearchParams({
        'form-name': 'quote-request',
        ...Object.fromEntries(
          Object.entries(payload).map(([k, v]) => [k, Array.isArray(v) ? v.join(', ') : String(v ?? '')])
        )
      });
      const nfRes = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded.toString()
      });
      if (nfRes.ok) return 'netlify';
    } catch {
      // Fall through to mailto.
    }
  }

  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;
  return 'mailto';
}

function revealDelay(index) {
  return { transitionDelay: `${Math.min(index, 8) * 60}ms` };
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  });
}

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setRouteJsonLd(schemas) {
  const existing = document.getElementById('route-jsonld');
  const list = (Array.isArray(schemas) ? schemas : [schemas]).filter(Boolean);
  if (!list.length) {
    if (existing) existing.remove();
    return;
  }
  let script = existing;
  if (!script) {
    script = document.createElement('script');
    script.id = 'route-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(list.length === 1 ? list[0] : list);
}

function toAbsoluteUrl(baseUrl, pathOrUrl) {
  const base = (baseUrl || 'https://efritindigital.co.uk').replace(/\/+$/, '');
  if (!pathOrUrl) return base;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${base}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function buildBreadcrumbSchema(baseUrl, items = []) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(baseUrl, item.path)
    }))
  };
}

function usePageMeta(title, description, options = {}) {
  const { site } = useSiteData();
  const { pathname } = useLocation();
  const serializedSchema = options.jsonLd ? JSON.stringify(options.jsonLd) : '';

  useEffect(() => {
    const baseUrl = (site.siteUrl || 'https://efritindigital.co.uk').replace(/\/+$/, '');
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = toAbsoluteUrl(baseUrl, cleanPath);
    const resolvedTitle = title || site.defaultTitle || site.brand || 'Efritin Digital';
    const resolvedDesc = description || site.defaultDescription || '';
    const resolvedImage = toAbsoluteUrl(baseUrl, options.image || site.ogImage || site.logo);
    const ogType = options.type || 'website';
    const robotsValue = options.noindex ? 'noindex, nofollow' : 'index, follow';

    document.title = resolvedTitle;
    setCanonicalLink(canonicalUrl);
    setMetaTag('meta[name="description"]', 'name', 'description', resolvedDesc);
    setMetaTag('meta[name="robots"]', 'name', 'robots', robotsValue);

    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', site.brand || 'Efritin Digital');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', resolvedTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', resolvedDesc);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedImage);

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', resolvedTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', resolvedDesc);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

    const parsedSchemas = serializedSchema ? JSON.parse(serializedSchema) : [];
    setRouteJsonLd(parsedSchemas);
  }, [
    title,
    description,
    options.image,
    options.type,
    options.noindex,
    serializedSchema,
    pathname,
    site.siteUrl,
    site.defaultTitle,
    site.defaultDescription,
    site.brand,
    site.ogImage,
    site.logo
  ]);
}

function AnimatedNumber({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = String(value).match(/^([\d.]+)(.*)$/);
    const node = ref.current;
    if (!match || !node || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const target = parseFloat(match[1]);
    const suffix = match[2];
    const duration = 1200;
    let frame;

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        setDisplay(`${Number.isInteger(target) ? Math.round(current) : current.toFixed(1)}${suffix}`);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{display}</span>;
}

function useReveal(dependency) {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('in'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [dependency]);
}

function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        ref.current?.style.setProperty('--scroll-progress', String(Math.min(1, Math.max(0, progress))));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}

function Header() {
  const { site } = useSiteData();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [submenuLockedClosed, setSubmenuLockedClosed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (document.activeElement instanceof HTMLElement && document.activeElement.closest('.main-nav')) {
      document.activeElement.blur();
    }
  }, [location.pathname]);

  const headerCta = site.headerCta || { label: 'Get In Touch', href: '/contact' };

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-wrap">
        <Link to="/" className="brand" aria-label={`${site.brand} home`}>
          <img src={site.logo} alt={site.brand} />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span /><span />
        </button>
        <nav className={`main-nav${open ? ' open' : ''}`} aria-label="Main navigation">
          <ul>
            {(site.nav || []).map((item, index) => (
              <li
                key={item.label}
                className={`nav-item${item.children?.length ? ' has-submenu' : ''}${submenuLockedClosed && item.children?.length ? ' submenu-closed' : ''}${index ? ' with-dot' : ''}`}
                onMouseLeave={item.children?.length ? () => setSubmenuLockedClosed(false) : undefined}
              >
                {index > 0 && <span className="nav-dot" aria-hidden="true">•</span>}
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                  onClick={(event) => {
                    setOpen(false);
                    if (item.children?.length) setSubmenuLockedClosed(true);
                    event.currentTarget.blur();
                  }}
                >
                  {item.label}
                </NavLink>
                {item.children?.length > 0 && (
                  <ul className="submenu">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <NavLink
                          to={child.href}
                          className={({ isActive }) => (isActive ? 'active' : undefined)}
                          onClick={(event) => {
                            setOpen(false);
                            setSubmenuLockedClosed(true);
                            event.currentTarget.blur();
                          }}
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <SmartLink href={headerCta.href || '/contact'} className="btn btn-small header-cta">
          {headerCta.label || 'Get In Touch'} <Arrow />
        </SmartLink>
      </div>
    </header>
  );
}

function HeroSection({ section }) {
  const [firstLine = '', secondLine = '', thirdLine = ''] = String(section.title).split('|');
  const [secondLead = '', ...secondRest] = secondLine.split(' ');
  const secondText = secondRest.join(' ');
  const heroMedia = section.heroImage || section.image;

  return (
    <section className="hero" data-reveal="up">
      <div className="hero-shapes" aria-hidden="true">
        {(section.shapes || []).map((shape, index) => (
          <img key={index} className={`hero-shape shape-${index + 1}`} src={shape} alt="" />
        ))}
      </div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h1>
            <span>{firstLine}</span>
            <span className="hero-line-two">
              {secondLead}{secondText ? ` ${secondText}` : ''}
              <span className="hero-inline-avatars">
                {(section.avatars || []).map((avatar, index) => (
                  <img key={index} src={avatar} alt="" />
                ))}
              </span>
            </span>
            {thirdLine && <span className="hero-line-three">{thirdLine}</span>}
          </h1>
          {section.body && <p className="hero-description">{section.body}</p>}
          {section.cta && (
            <SmartLink className="btn btn-outline" href={section.cta.href}>
              {section.cta.label} <Arrow />
            </SmartLink>
          )}
          {heroMedia && (
            <div className="hero-feature" data-reveal="up">
              <img src={heroMedia} alt="" />
              {(section.stat || section.avatars?.length) && (
                <div className="hero-proof hero-proof-overlay" data-reveal="right">
                  <div className="hero-proof-avatars">
                    {(section.avatars || []).map((avatar, index) => (
                      <img key={index} src={avatar} alt="" />
                    ))}
                  </div>
                  <strong><AnimatedNumber value={section.stat} /></strong>
                  <small>{section.statLabel}</small>
                </div>
              )}
            </div>
          )}
          {!heroMedia && section.stat && (
            <div className="hero-proof" data-reveal="right">
              <strong><AnimatedNumber value={section.stat} /></strong>
              <small>{section.statLabel}</small>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function PageHeroSection({ section }) {
  const heroBg = section.heroImage || section.image;
  return (
    <section
      className={`page-hero${heroBg ? ' page-hero-image' : ''}${section.variant === 'services' ? ' service-page-hero' : ''}`}
      style={heroBg ? { backgroundImage: `linear-gradient(90deg, rgba(15, 17, 24, .78), rgba(15, 17, 24, .42)), url("${heroBg}")` } : undefined}
      data-reveal="up"
    >
      <div className="container">
        {section.eyebrow && <div className="breadcrumb">{section.eyebrow}</div>}
        <Heading as="h1" text={section.title} />
        {section.body && <p className="section-lead">{section.body}</p>}
      </div>
    </section>
  );
}

function AboutOverviewSection({ section }) {
  return (
    <section className="section about-overview">
      <div className="container">
        <div className="about-overview-grid">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <div className="about-overview-copy">
            <Heading as="h2" text={section.title} className="section-title" />
            <p>{section.body}</p>
            <p className="about-overview-extra">{section.extendedBody}</p>
          </div>
          <div className="about-brochure">
            <Eyebrow>{section.brochure.eyebrow}</Eyebrow>
            <h3>{section.brochure.title}</h3>
            <img src={section.brochure.image} alt="" />
            <SmartLink className="about-brochure-link" href={section.brochure.cta.href}>
              <span><Arrow /></span>{section.brochure.cta.label}
            </SmartLink>
          </div>
          <img className="about-overview-image" src={section.image} alt="" />
          <div className="about-overview-stats">
            {section.stats.map((item) => (
              <div className="about-overview-stat" key={item.label}>
                <span>{item.label}</span>
                <strong><AnimatedNumber value={item.value} /></strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SplitSection({ section }) {
  const isPanel = Boolean(section.sideTitle && section.image);
  const features = (section.features || []).map((feature, index) => (
    <div className="feature feature-card" key={index} style={revealDelay(index)}>
      {feature.icon && <img className="feature-icon" src={feature.icon} alt="" />}
      <h3>{feature.title}</h3>
      <p>{feature.body}</p>
      {feature.href && (
        <SmartLink className="feature-card-link" href={feature.href}>
          Learn more <Arrow />
        </SmartLink>
      )}
    </div>
  ));

  return (
    <section className={`section split-section${isPanel ? ' with-panel' : ''}`}>
      <div className={`container split-grid${section.reverse ? ' reverse' : ''}`}>
        {isPanel ? (
          <>
            <div className="who-header" data-reveal="up">
              <Eyebrow>{section.eyebrow}</Eyebrow>
              <div>
                <Heading as="h2" text={section.title} className="section-title" />
                {section.body && <p className="section-lead">{section.body}</p>}
              </div>
            </div>
            {features}
            <div className="side-card" data-reveal="right">
              <span className="side-card-label">Need help</span>
              <img src={section.image} alt="" />
              <h3>{section.sideTitle}</h3>
              <p>{section.sideBody}</p>
              <SmartLink className="side-card-link" href="/contact">Book a callback <Arrow /></SmartLink>
              <SmartLink className="side-card-arrow" href="/contact" aria-label="Book a callback"><Arrow /></SmartLink>
            </div>
          </>
        ) : section.image ? (
          <div className="split-media" data-reveal={section.reverse ? 'left' : 'right'}>
            <img src={section.image} alt="" />
          </div>
        ) : null}
        {!isPanel && (
          <div className="split-copy" data-reveal={section.reverse ? 'right' : 'left'}>
            <Eyebrow>{section.eyebrow}</Eyebrow>
            <Heading as="h2" text={section.title} className="section-title" />
            {section.body && <p className="section-lead">{section.body}</p>}
            {features}
            {section.quote && (
              <blockquote>
                {section.quote}
                {section.quoteBy && <cite>{section.quoteBy}</cite>}
              </blockquote>
            )}
            {section.signature && <img className="signature" src={section.signature} alt="" />}
          </div>
        )}
      </div>
    </section>
  );
}

function ServicesSection({ section }) {
  const { services } = useSiteData();
  const [open, setOpen] = useState(0);
  const items = section.items?.length ? section.items : services;

  if (section.variant === 'grid') {
    return (
      <section className="section services-showcase">
        <div className="container">
          <div className="services-showcase-heading">
            <Eyebrow>{section.eyebrow}</Eyebrow>
            <Heading as="h2" text={section.title} className="section-title" />
            {section.body && <p className="section-lead">{section.body}</p>}
          </div>
          <div className="services-card-grid">
            {items.map((item, index) => (
              <article className={`service-card${index === 2 ? ' service-card-wide' : ''}`} key={item.title} data-reveal="up" style={revealDelay(index)}>
                <div className="service-card-copy">
                  {item.icon && <img className="service-card-icon" src={item.icon} alt="" />}
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <SmartLink className="service-card-link" href={item.href || '/contact'} aria-label={`Learn more about ${item.title}`}>
                    <span><Arrow /></span><small>Learn More</small>
                  </SmartLink>
                </div>
                <img className="service-card-image" src={item.image} alt="" />
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const image = section.image || items[0]?.image;

  return (
    <section className="section services-dark">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        {section.body && <p className="section-lead">{section.body}</p>}
        <div className="services-layout">
          {image && <img className="services-image" src={image} alt="" data-reveal="left" />}
          <div className="service-accordion" data-reveal="right">
            {items.map((item, index) => (
              <div className={`service-row${open === index ? ' open' : ''}`} key={index} style={revealDelay(index)}>
                <button
                  type="button"
                  className="service-row-head"
                  aria-expanded={open === index}
                  onClick={() => setOpen(open === index ? -1 : index)}
                >
                  <span>{item.title}</span>
                  <span className="service-toggle" aria-hidden="true">{open === index ? '−' : '+'}</span>
                </button>
                {open === index && (
                  <div className="service-row-body">
                    <p>{item.body}</p>
                    {item.tags?.length > 0 && (
                      <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    )}
                    {item.href && (
                      <SmartLink className="service-row-link" href={item.href}>
                        Explore {item.title} <Arrow />
                      </SmartLink>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        {section.cta && (
          <SmartLink className="btn services-cta" href={section.cta.href}>
            {section.cta.label} <Arrow />
          </SmartLink>
        )}
      </div>
    </section>
  );
}

function ServiceDetailSection({ section }) {
  const { site, services } = useSiteData();
  const deliverables = section.features || [];
  const outcomes = section.tags || [];
  const serviceLinks = section.items?.length ? section.items : services.map(({ title, href }) => ({ title, href }));

  return (
    <section className="section service-detail">
      <div className="container service-detail-layout">
        <div className="service-detail-main" data-reveal="up">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <Heading as="h2" text={section.title} className="section-title" />
          {section.body && <p className="service-detail-lead">{section.body}</p>}
          {section.extendedBody && <p className="service-detail-body">{section.extendedBody}</p>}

          {section.image && (
            <div className="service-detail-media">
              <img src={section.image} alt={section.imageAlt || section.title} />
            </div>
          )}

          {deliverables.length > 0 && (
            <div className="service-detail-block">
              <h3>{section.deliverablesTitle || 'What is included'}</h3>
              <div className="service-deliverables-grid">
                {deliverables.map((item, index) => (
                  <article className="service-deliverable-card" key={item.title || index} style={revealDelay(index)}>
                    <div className="service-deliverable-head">
                      {item.icon && <img className="service-deliverable-icon" src={item.icon} alt="" />}
                      <span className="service-deliverable-num">{item.meta || String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {outcomes.length > 0 && (
            <div className="service-detail-block">
              <h3>{section.outcomesTitle || 'How this helps your business'}</h3>
              <ul className="service-outcomes-list">
                {outcomes.map((outcome) => (
                  <li key={outcome}>
                    <span className="service-outcome-check" aria-hidden="true">✓</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="service-detail-sidebar" data-reveal="right">
          {serviceLinks.length > 0 && (
            <div className="service-sidebar-card">
              <h3>Our services</h3>
              <nav className="service-sidebar-nav" aria-label="Services navigation">
                {serviceLinks.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    className={({ isActive }) => `service-sidebar-link${isActive ? ' active' : ''}`}
                  >
                    <span>{item.title}</span>
                    <Arrow />
                  </NavLink>
                ))}
              </nav>
            </div>
          )}

          <div className="service-sidebar-cta">
            <span className="service-sidebar-badge">Need help?</span>
            <h3>{section.sideTitle || 'Let’s discuss your project'}</h3>
            <p>{section.sideBody || 'Tell us about your goals and we will recommend a clear, practical way forward.'}</p>
            <SmartLink className="btn" href={section.cta?.href || '/contact'}>
              {section.cta?.label || 'Request a consultation'} <Arrow />
            </SmartLink>
            <div className="service-sidebar-contact">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={whatsappHref(site.phone)} target="_blank" rel="noreferrer">
                WhatsApp: {site.phone}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function StatsSection({ section }) {
  const featureImage = section.images?.[0] || section.image;

  return (
    <section className="section stats">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        {section.body && <p className="section-lead">{section.body}</p>}
        <div className="stats-layout">
          <div className="stats-main" data-reveal="left">
            <div className="stats-list">
              {section.image && <img className="stats-small" src={section.image} alt="" />}
              {(section.items || []).map((item, index) => (
                <div className="stat" key={index} data-reveal="up" style={revealDelay(index)}>
                  <strong><AnimatedNumber value={item.value} /></strong>
                  <span>{item.label}</span>
                  {item.body && <p>{item.body}</p>}
                </div>
              ))}
            </div>
          </div>
          {featureImage && (
            <div className="stats-feature" data-reveal="right">
              <img src={featureImage} alt="" />
              <span className="stats-badge">Development<br />Agency</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ section }) {
  const { projects } = useSiteData();
  const items = section.items?.length ? section.items : projects;

  return (
    <section className="section">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        {section.body && <p className="section-lead">{section.body}</p>}
        <div className="project-grid">
          {items.map((project, index) => (
            <article className={`project-card tone-${index % 4}`} key={project.slug || index} data-reveal="scale" style={revealDelay(index)}>
              <SmartLink href={project.href || '/case-studies'}>
                <img src={project.image} alt={project.title} />
              </SmartLink>
              {project.logo && <img className="project-logo" src={project.logo} alt="" />}
              <div className="project-meta">
                <span>{project.category}</span>
                <h3><SmartLink href={project.href || '/case-studies'}>{project.title}</SmartLink></h3>
              </div>
            </article>
          ))}
        </div>
        {section.cta && (
          <SmartLink className="text-link center" href={section.cta.href}>
            {section.cta.label} <Arrow />
          </SmartLink>
        )}
      </div>
    </section>
  );
}

function TeamSection({ section }) {
  return (
    <section className="section team-section">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        {section.body && <p className="section-lead">{section.body}</p>}
        <div className="team-grid">
          {(section.items || []).map((member, index) => (
            <article className="team-card" key={index} data-reveal="up" style={revealDelay(index)}>
              <div className="team-photo"><img src={member.image} alt="" /></div>
              <div className="team-body">
                <h3>{member.name}</h3>
                <span>{member.role}</span>
                <p>{member.bio || member.body}</p>
                {member.phone && <a href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}>{member.phone}</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection({ section }) {
  const { testimonials } = useSiteData();
  const items = section.items?.length ? section.items : testimonials;
  return (
    <section className="section testimonials">
      <TestimonialsContent section={{ ...section, items }} />
    </section>
  );
}

function TestimonialsContent({ section }) {
  const [active, setActive] = useState(0);
  const items = section.items || [];
  const item = items[active] || items[0] || {};
  if (!items.length) return null;

  return (
    <div className="container testimonial-wrap">
      <div className="testimonial-head">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
      </div>
      <figure className="quote-card" data-reveal="scale">
        <p>{item.quote || item.body}</p>
        <figcaption>
          <cite>{item.name || item.title}<span> • {item.role || item.category}</span></cite>
        </figcaption>
      </figure>
      <div className="quote-dots" aria-label="Testimonials">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            className={active === index ? 'active' : undefined}
            aria-label={`Show testimonial ${index + 1}`}
            aria-current={active === index}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}

function PostsSection({ section }) {
  const { posts } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const allItems = section.items?.length ? section.items : posts;

  const categories = useMemo(() => {
    if (section.sidebar?.categories?.length) return section.sidebar.categories;
    const unique = Array.from(new Set(allItems.map((post) => post.category).filter(Boolean)));
    return ['All', ...unique];
  }, [allItems, section.sidebar]);

  const filteredItems = selectedCategory === 'All'
    ? allItems
    : allItems.filter((post) => post.category === selectedCategory);

  const [featured, ...rest] = filteredItems;
  const href = (post) => post.href || '/news';
  const meta = (post) => (
    <div className="post-meta">
      <span>{post.category}</span>
      <span>{post.date}</span>
      {post.readTime && <span>{post.readTime}</span>}
    </div>
  );

  const popular = section.sidebar?.popular?.length ? section.sidebar.popular : allItems.slice(0, 3);
  const tags = section.sidebar?.tags?.length
    ? section.sidebar.tags
    : Array.from(new Set(allItems.flatMap((post) => post.tags || [])));

  const cards = filteredItems.map((post, index) => (
    <article className="post-card" key={post.slug || index} data-reveal="up" style={revealDelay(index)}>
      <SmartLink href={href(post)}><img src={post.image} alt={post.title} /></SmartLink>
      <div className="post-body">
        {meta(post)}
        <h3><SmartLink href={href(post)}>{post.title}</SmartLink></h3>
        {(post.excerpt || typeof post.body === 'string') && <p>{post.excerpt || post.body}</p>}
      </div>
    </article>
  ));

  return (
    <section className="section posts-section">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        {section.body && <p className="section-lead">{section.body}</p>}
        {categories.length > 1 && (
          <div className="post-filters" role="tablist" aria-label="Filter articles by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`post-filter-btn${selectedCategory === category ? ' active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}
        {!section.sidebar && featured && (
          <article className="post-featured" data-reveal="up">
            <SmartLink href={href(featured)}><img src={featured.image} alt={featured.title} /></SmartLink>
            <div className="post-featured-body">
              {meta(featured)}
              <h2><SmartLink href={href(featured)}>{featured.title}</SmartLink></h2>
              {(featured.excerpt || typeof featured.body === 'string') && <p>{featured.excerpt || featured.body}</p>}
            </div>
          </article>
        )}
        <div className={`post-grid${section.sidebar ? ' with-sidebar' : ' post-list-modern'}`}>
          {section.sidebar ? (
            <>
              <div className="post-list">{cards}</div>
              <aside className="blog-sidebar">
                <h3>Popular posts</h3>
                <ul>
                  {popular.map((post, index) => (
                    <li key={post.slug || index}>
                      <img src={post.image} alt="" />
                      <div>
                        <SmartLink href={href(post)}>{post.title}</SmartLink>
                        <span>{post.date}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                {categories.length > 0 && (
                  <>
                    <h3>Categories</h3>
                    <ul className="blog-category-list">
                      {categories.map((category) => (
                        <li key={category}>
                          <button
                            type="button"
                            className={`blog-category-btn${selectedCategory === category ? ' active' : ''}`}
                            onClick={() => setSelectedCategory(category)}
                          >
                            {category}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {tags.length > 0 && (
                  <>
                    <h3>Topics</h3>
                    <div className="tags">
                      {tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </>
                )}
              </aside>
            </>
          ) : rest.map((post, index) => (
            <article className="post-row" key={post.slug || index} data-reveal="up" style={revealDelay(index)}>
              <SmartLink href={href(post)}><img src={post.image} alt={post.title} /></SmartLink>
              <div className="post-row-body">
                {meta(post)}
                <h3><SmartLink href={href(post)}>{post.title}</SmartLink></h3>
              </div>
              <span className="post-row-date">{post.date}</span>
            </article>
          ))}
        </div>
        {section.cta && (
          <SmartLink className="text-link center" href={section.cta.href}>
            {section.cta.label} <Arrow />
          </SmartLink>
        )}
      </div>
    </section>
  );
}

function CardsSection({ section }) {
  return (
    <section className={`section cards-section${section.variant ? ` cards-${section.variant}` : ''}`}>
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        <div className={`card-grid cols-${section.columns || 3}`}>
          {(section.items || []).map((card, index) => (
            <article className={`info-card${section.variant ? ` info-card-${section.variant}` : ''}`} key={index} data-reveal="scale" style={revealDelay(index)}>
              {card.meta && <span className="card-index">{card.meta}</span>}
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              {card.cta && (
                <SmartLink className="text-link" href={card.cta.href}>
                  {card.cta.label} <Arrow />
                </SmartLink>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightSection({ section }) {
  return (
    <section className="section about-highlight">
      <div className="container highlight-layout">
        <div className="highlight-gallery" data-reveal="left">
          <img className="highlight-main-image" src={section.images[0]} alt="" />
          <div className="highlight-gallery-bottom">
            <img src={section.images[1]} alt="" />
            <blockquote className="highlight-quote">
              {section.quote}
              <img src={section.signature} alt="" />
              <cite>{section.quoteBy}</cite>
            </blockquote>
          </div>
        </div>
        <div className="highlight-copy" data-reveal="right">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <Heading as="h2" text={section.title} className="section-title" />
          <p className="highlight-intro">{section.body}</p>
          {(section.features || []).map((feature, index) => (
            <div className="highlight-feature" key={index}>
              <span className="highlight-feature-icon" aria-hidden="true">{['▦', '↗', '✿'][index % 3]}</span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection({ section }) {
  const [active, setActive] = useState(0);
  if (section.variant === 'services') {
    return (
      <section className="section service-why">
        <div className="container service-why-wrap">
          <div className="service-why-watermark" aria-hidden="true">why choose us</div>
          <div className="service-why-panel">
            <div className="service-why-heading">
              <Eyebrow>{section.eyebrow}</Eyebrow>
              <Heading as="h2" text={section.title} className="section-title" />
            </div>
            <div className="service-why-content">
              <img className="service-why-image" src={section.image || section.images?.[0]} alt="Team collaborating around a workspace" />
              <div className="service-why-list">
                {(section.items || []).map((item, index) => (
                  <div className={`service-why-item${active === index ? ' active' : ''}`} key={item.title}>
                    <button type="button" aria-expanded={active === index} onClick={() => setActive(active === index ? -1 : index)}>
                      <span className="service-why-index">{String(index + 1).padStart(2, '0')}.</span>
                      <span>{item.title}</span>
                      <span className="service-why-indicator" aria-hidden="true">{active === index ? '−' : '+'}</span>
                    </button>
                    {active === index && <p>{item.body}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="section">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        <div className="feature-layout">
          <div data-reveal="left">
            {(section.items || []).map((feature, index) => (
              <div className="feature" key={index} data-reveal="up" style={revealDelay(index)}>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            ))}
          </div>
          <div className="feature-gallery" data-reveal="right">
            {(section.images || []).map((image, index) => <img src={image} alt="" key={index} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection({ section }) {
  const { faqs } = useSiteData();
  const [active, setActive] = useState(0);
  const items = section.items?.length ? section.items : faqs;

  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div className="faq-heading">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <Heading as="h2" text={section.title} className="section-title" />
        </div>
        <div className="faq-list">
          {items.map((item, index) => (
            <article className={`faq-item${active === index ? ' active' : ''}`} key={item.title}>
              <button type="button" aria-expanded={active === index} onClick={() => setActive(active === index ? -1 : index)}>
                <span>{item.title}</span><span className="faq-toggle" aria-hidden="true">{active === index ? '−' : '+'}</span>
              </button>
              {active === index && <p>{item.body}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CalloutSection({ section }) {
  return (
    <section className="section">
      <div className="container">
        <div className="callout" data-reveal="scale">
          <div>
            <Eyebrow>{section.eyebrow}</Eyebrow>
            <Heading as="h2" text={section.title} className="section-title" />
            {section.body && <p className="section-lead">{section.body}</p>}
            {section.cta && (
              <SmartLink className="btn" href={section.cta.href}>
                {section.cta.label} <Arrow />
              </SmartLink>
            )}
          </div>
          {section.image && <img src={section.image} alt="" />}
        </div>
      </div>
    </section>
  );
}

function AwardsSection({ section }) {
  return (
    <section className="section">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        <div className="award-list">
          {(section.items || []).map((award, index) => (
            <div className="award" key={index} data-reveal="left" style={revealDelay(index)}>
              <strong>{award.title}</strong>
              <span>{award.body}</span>
              <em>{award.year || award.meta}</em>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OfficesSection({ section }) {
  const { site } = useSiteData();
  return (
    <section className="section">
      <div className="container">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <Heading as="h2" text={section.title} className="section-title" />
        {section.body && <p className="section-lead">{section.body}</p>}
        <div className="office-grid">
          {(section.items || []).map((office, index) => (
            <div className="office" key={index} data-reveal="up" style={revealDelay(index)}>
              <h3>{office.city || office.title}</h3>
              <p>{office.address || office.body}</p>
            </div>
          ))}
          <div className="office" data-reveal="up" style={revealDelay(1)}>
            <h3>WhatsApp</h3>
            <p>
              <a className="office-link" href={whatsappHref(site.phone)} target="_blank" rel="noreferrer">
                {site.phone} — Chat on WhatsApp <Arrow />
              </a>
            </p>
          </div>
          <div className="office" data-reveal="up" style={revealDelay(2)}>
            <h3>Email</h3>
            <p>
              <a className="office-link" href={`mailto:${site.email}`}>
                {site.email} <Arrow />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactFormSection() {
  const { site } = useSiteData();
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  return (
    <section className="section">
      <div className="container contact-form-wrap">
        <form
          className="contact-form"
          data-reveal="left"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const data = new FormData(form);
            const name = String(data.get('name') || '');
            const email = String(data.get('email') || '');
            const message = String(data.get('message') || '');
            setSubmitting(true);
            try {
              const via = await submitLeadForm({
                site,
                payload: { name, email, notes: message },
                mailtoSubject: `Project enquiry from ${name}`,
                mailtoBody: `Name: ${name}\nEmail: ${email}\n\n${message}`
              });
              if (via === 'mailto') {
                setNote('Your email app will open with your project enquiry.');
              } else {
                form.reset();
                setNote('Thank you — your enquiry has been sent.');
              }
            } catch {
              setNote(`Could not submit online. Please email ${site.email} or message us on WhatsApp.`);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <h2>Tell us about your project</h2>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>What would you like to achieve?<textarea name="message" rows="6" required /></label>
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Start a conversation'} <Arrow />
          </button>
          {note && <p className="form-note" role="status">{note}</p>}
        </form>
        <div className="contact-details" data-reveal="right">
          <Eyebrow>Prefer email or WhatsApp?</Eyebrow>
          <h3>We are happy to talk through your plans.</h3>
          <p><strong>Address</strong><br />{site.address}</p>
          <p><strong>Email</strong><br /><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>
            <strong>WhatsApp</strong><br />
            <a href={whatsappHref(site.phone)} target="_blank" rel="noreferrer">
              {site.phone} (Open WhatsApp)
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function CtaSection({ section }) {
  const { site } = useSiteData();
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const isImageCta = Boolean(section.backgroundImage);
  const isDirectContact = section.variant === 'directContact' || section.title === 'Contact us directly';

  return (
    <section className={`section cta-section${isImageCta ? ' about-cta' : ''}`}>
      <div className="container">
        <div
          className={`cta-panel${section.newsletter === false ? ' cta-no-newsletter' : ''}`}
          data-reveal="up"
          style={isImageCta ? { backgroundImage: `linear-gradient(rgba(25, 27, 38, .66), rgba(25, 27, 38, .66)), url("${section.backgroundImage}")` } : undefined}
        >
          {isDirectContact ? (
            <div className="cta-direct-stack">
              <Heading as="h2" text={section.title} />
              <div className="cta-direct-whatsapp">
                <a
                  className="btn btn-whatsapp"
                  href={whatsappHref(site.phone)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </div>
              <div className="cta-direct-email">
                <Eyebrow>{section.eyebrow || 'Prefer email?'}</Eyebrow>
                <SmartLink className="btn" href={section.href || `mailto:${site.email}`}>
                  {section.label || 'Email Efritin Digital'} <Arrow />
                </SmartLink>
              </div>
            </div>
          ) : (
            <div>
              <Eyebrow>{section.eyebrow}</Eyebrow>
              <Heading as="h2" text={section.title} />
              {section.body && <p>{section.body}</p>}
              {section.href && (
                <SmartLink className="btn" href={section.href}>
                  {section.label || 'Get in touch'} <Arrow />
                </SmartLink>
              )}
            </div>
          )}
          {section.newsletter !== false && (
            <div className="cta-newsletter">
              <h3>{section.newsletter || 'Get the latest inspiration & insights'}</h3>
              <form
                className="newsletter-form"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (site.newsletterEndpoint) {
                    try {
                      await fetch(site.newsletterEndpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                        body: JSON.stringify({ email })
                      });
                      setNote('Subscribed — thank you!');
                    } catch {
                      setNote('Could not subscribe right now. Please try again later.');
                    }
                  } else {
                    setNote(`Demo only — ${email} was not submitted.`);
                  }
                  setEmail('');
                }}
              >
                <input
                  type="email"
                  aria-label="Email address"
                  placeholder="Your email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <button type="submit" aria-label="Subscribe"><Arrow /></button>
                {note && <p className="form-note" role="status">{note}</p>}
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function formatCurrency(amount, currency = 'GBP') {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);
}

function QuoteCalculatorSection({ section }) {
  const { site, calculator } = useSiteData();
  const config = section?.services?.length ? section : calculator;
  const serviceList = config.services || [];
  const currency = config.currency || 'GBP';

  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState('');
  const [typeId, setTypeId] = useState('');
  const [addonIds, setAddonIds] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [note, setNote] = useState('');

  const selectedService = serviceList.find((item) => item.id === serviceId) || null;
  const selectedType = selectedService?.types?.find((item) => item.id === typeId) || null;
  const selectedAddons = (selectedService?.addons || []).filter((item) => addonIds.includes(item.id));

  const festive = site.festiveOffer?.enabled ? site.festiveOffer : null;
  const basePct = festive ? (festive.baseDiscountPercent ?? 30) : 0;
  const bundlePct = festive ? (festive.bundleDiscountPercent ?? 35) : 0;
  const minAddons = festive?.bundleMinAddons ?? 2;
  const discountPct = festive ? (selectedAddons.length >= minAddons ? bundlePct : basePct) : 0;

  const basePrice = selectedType?.price || 0;
  const addonsTotal = selectedAddons.reduce((sum, item) => sum + (item.price || 0), 0);
  const subtotal = basePrice + addonsTotal;
  const total = Math.max(0, Math.round(subtotal * (1 - discountPct / 100)));
  const discountAmount = Math.max(0, subtotal - total);
  const discountedOf = (amount, pct = basePct) => Math.max(0, Math.round(amount * (1 - pct / 100)));

  const chooseService = (svc) => {
    if (svc.id !== serviceId) {
      setServiceId(svc.id);
      setTypeId(svc.types?.[0]?.id || '');
      setAddonIds([]);
    }
    setNote('');
    setStep(2);
  };

  const toggleAddon = (id) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const resetCalculator = () => {
    setStep(1);
    setServiceId('');
    setTypeId('');
    setAddonIds([]);
    setNote('');
  };

  const steps = [
    { num: 1, label: 'Service', unlocked: true },
    { num: 2, label: 'Project Type', unlocked: Boolean(selectedService) },
    { num: 3, label: 'Add-on Features', unlocked: Boolean(selectedService && selectedType) },
    { num: 4, label: 'Estimate & Send', unlocked: Boolean(selectedService && selectedType) }
  ];

  return (
    <section className="section calculator-section" id="cost-calculator">
      <div className="container">
        <div className="calculator-header" data-reveal="up">
          <Eyebrow>{section?.eyebrow || config.eyebrow}</Eyebrow>
          <Heading as="h2" text={section?.title || config.title} className="section-title" />
          {(section?.body || config.body) && <p className="section-lead">{section?.body || config.body}</p>}
        </div>

        {festive && (
          <div className="calc-festive-banner" role="note">
            <span className="calc-festive-pill">{festive.badge || 'Festive Offer'}</span>
            <p>
              {selectedAddons.length >= minAddons
                ? `${bundlePct}% Festive Bundle Discount active on your quote!`
                : `${basePct}% off all packages — add ${minAddons}+ features to unlock ${bundlePct}% off your entire quote.`}
            </p>
          </div>
        )}

        <nav className="calc-stepper" aria-label="Calculator steps">
          {steps.map((item) => (
            <button
              key={item.num}
              type="button"
              disabled={!item.unlocked}
              className={`calc-step-btn${step === item.num ? ' active' : ''}${step > item.num ? ' done' : ''}`}
              onClick={() => item.unlocked && setStep(item.num)}
            >
              <span className="calc-step-num">{String(item.num).padStart(2, '0')}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="calc-layout">
          <div className="calc-main" data-reveal="up">
            {step === 1 && (
              <div className="calc-panel">
                <h3>Step 1: Select a service</h3>
                <p className="calc-panel-sub">Click the service you need to configure your options and add-on features.</p>
                <div className="calc-service-grid">
                  {serviceList.map((svc) => {
                    const minPrice = Math.min(...(svc.types || []).map((t) => t.price || 0));
                    const finalMin = festive ? discountedOf(minPrice) : minPrice;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        className={`calc-choice-card${serviceId === svc.id ? ' selected' : ''}`}
                        onClick={() => chooseService(svc)}
                      >
                        {svc.icon && <img className="calc-choice-icon" src={svc.icon} alt="" />}
                        <div className="calc-choice-copy">
                          <strong>{svc.title}</strong>
                          <span>{svc.subtitle}</span>
                          <small className="calc-from-price">
                            From {formatCurrency(finalMin, currency)}
                            {festive && <del className="calc-price-strike">{formatCurrency(minPrice, currency)}</del>}
                          </small>
                        </div>
                        <span className="calc-choice-arrow" aria-hidden="true">→</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && selectedService && (
              <div className="calc-panel">
                <h3>Step 2: {selectedService.typesLabel || `Choose your ${selectedService.title} type`}</h3>
                <p className="calc-panel-sub">Pick the package that matches what you are building. You can add extra features in the next step.</p>
                <div className="calc-type-grid">
                  {(selectedService.types || []).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`calc-type-card${typeId === option.id ? ' selected' : ''}`}
                      onClick={() => setTypeId(option.id)}
                    >
                      <div className="calc-type-top">
                        <div>
                          {option.badge && <span className="calc-badge">{option.badge}</span>}
                          <h4>{option.title}</h4>
                        </div>
                        <div className="calc-price-stack">
                          <strong className="calc-price-tag">
                            {formatCurrency(festive ? discountedOf(option.price) : option.price, currency)}
                          </strong>
                          {festive && (
                            <span className="calc-price-meta">
                              <del className="calc-price-strike">{formatCurrency(option.price, currency)}</del>
                              <em>-{basePct}%</em>
                            </span>
                          )}
                        </div>
                      </div>
                      <p>{option.description}</p>
                      {option.includes?.length > 0 && (
                        <ul className="calc-includes">
                          {option.includes.map((inc) => <li key={inc}>✓ {inc}</li>)}
                        </ul>
                      )}
                    </button>
                  ))}
                </div>
                <div className="calc-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>← Change service</button>
                  <button type="button" className="btn" disabled={!selectedType} onClick={() => setStep(3)}>
                    Continue to Add-ons <Arrow />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && selectedService && (
              <div className="calc-panel">
                <div className="calc-panel-head">
                  <div>
                    <h3>Step 3: Choose add-on features</h3>
                    <p className="calc-panel-sub">Toggle any extra features you want included. Every add-on updates your estimate live.</p>
                  </div>
                  {addonIds.length > 0 && (
                    <button type="button" className="calc-clear-btn" onClick={() => setAddonIds([])}>
                      Clear add-ons ({addonIds.length})
                    </button>
                  )}
                </div>
                <div className="calc-addon-grid">
                  {(selectedService.addons || []).map((addon) => {
                    const active = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={active}
                        className={`calc-addon-card${active ? ' selected' : ''}`}
                        onClick={() => toggleAddon(addon.id)}
                      >
                        <div className="calc-addon-top">
                          <span className="calc-checkbox" aria-hidden="true">{active ? '✓' : '+'}</span>
                          <strong>{addon.title}</strong>
                          <span className="calc-addon-price">+{formatCurrency(addon.price, currency)}</span>
                        </div>
                        <p>{addon.description}</p>
                      </button>
                    );
                  })}
                </div>
                <div className="calc-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>← Back to type</button>
                  <button type="button" className="btn" onClick={() => setStep(4)}>
                    Review Estimate ({formatCurrency(total, currency)}) <Arrow />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && selectedService && selectedType && (
              <div className="calc-panel">
                <h3>Step 4: Request your tailored proposal</h3>
                <p className="calc-panel-sub">Send us your selected configuration and we will follow up with a clear timeline and next steps.</p>
                <form
                  className="contact-form calc-form"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const form = event.currentTarget;
                    const data = new FormData(form);
                    const addonsSummary = selectedAddons.length
                      ? selectedAddons.map((a) => `- ${a.title}: +${formatCurrency(a.price, currency)}`).join('\n')
                      : 'None selected';
                    const breakdown = [
                      `Service: ${selectedService.title}`,
                      `Project Type: ${selectedType.title} (${formatCurrency(basePrice, currency)})`,
                      `Add-ons:\n${addonsSummary}`,
                      ...(festive
                        ? [
                            `Subtotal: ${formatCurrency(subtotal, currency)}`,
                            `Festive Discount (${discountPct}% off): -${formatCurrency(discountAmount, currency)}`
                          ]
                        : []),
                      `Estimated Total: ${formatCurrency(total, currency)}`,
                      `Company / Website: ${data.get('company') || 'N/A'}`,
                      `Notes: ${data.get('notes') || 'N/A'}`
                    ].join('\n\n');

                    setSubmitting(true);
                    try {
                      const via = await submitLeadForm({
                        site,
                        payload: {
                          name: String(data.get('name') || ''),
                          email: String(data.get('email') || ''),
                          phone: String(data.get('phone') || ''),
                          company: String(data.get('company') || ''),
                          notes: String(data.get('notes') || ''),
                          service: selectedService.title,
                          projectType: selectedType.title,
                          addons: selectedAddons.map((a) => `${a.title} (+${formatCurrency(a.price, currency)})`),
                          ...(festive ? { festiveDiscount: `${discountPct}% (-${formatCurrency(discountAmount, currency)})` } : {}),
                          estimatedTotal: formatCurrency(total, currency)
                        },
                        mailtoSubject: `Quote request: ${selectedType.title} (${formatCurrency(total, currency)})`,
                        mailtoBody: `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\n\n${breakdown}`
                      });

                      if (via === 'mailto') {
                        setNote('Your email app will open with your itemized estimate.');
                      } else {
                        form.reset();
                        setNote(`Quote request sent for ${selectedType.title} (${formatCurrency(total, currency)}) — we will reply soon!`);
                      }
                    } catch {
                      setNote(`Could not submit online. Please email ${site.email} or message us on WhatsApp.`);
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  <div className="calc-form-row">
                    <label>Your name<input name="name" autoComplete="name" required /></label>
                    <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
                  </div>
                  <div className="calc-form-row">
                    <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="e.g. +44 7..." required /></label>
                    <label>Business name or current website (optional)<input name="company" placeholder="e.g. Acme Ltd / https://..." /></label>
                  </div>
                  <label>Project details or preferred timeline (optional)<textarea name="notes" rows="4" placeholder="Tell us about your goals, target launch date, or any specific features..." /></label>
                  <div className="calc-actions">
                    <button type="button" className="btn btn-ghost" onClick={() => setStep(3)}>← Edit add-ons</button>
                    <button className="btn" type="submit" disabled={submitting}>
                      {submitting ? 'Sending...' : `Send Quote Request (${formatCurrency(total, currency)})`} <Arrow />
                    </button>
                  </div>
                  {note && <p className="form-note" role="status">{note}</p>}
                </form>
              </div>
            )}
          </div>

          <aside className="calc-summary" aria-label="Estimated quote summary">
            <div className="calc-summary-head">
              <span className="service-sidebar-badge">Live estimate</span>
              {selectedService && (
                <button type="button" className="calc-reset-link" onClick={resetCalculator}>Start over</button>
              )}
            </div>
            <h3>{selectedType ? selectedType.title : (selectedService ? selectedService.title : 'Your Project Quote')}</h3>

            {!selectedService ? (
              <p className="calc-summary-empty">Select a service on the left to choose your project type and add-on features.</p>
            ) : (
              <div className="calc-summary-lines">
                <div className="calc-summary-line">
                  <span>Service</span>
                  <strong>{selectedService.title}</strong>
                </div>
                {selectedType && (
                  <div className="calc-summary-line">
                    <span>{selectedType.title}</span>
                    <strong>{formatCurrency(basePrice, currency)}</strong>
                  </div>
                )}

                {selectedAddons.length > 0 && (
                  <div className="calc-summary-addons">
                    <span className="calc-summary-subtitle">Add-on features ({selectedAddons.length})</span>
                    {selectedAddons.map((addon) => (
                      <div className="calc-summary-addon" key={addon.id}>
                        <span>{addon.title}</span>
                        <div>
                          <strong>+{formatCurrency(addon.price, currency)}</strong>
                          <button
                            type="button"
                            aria-label={`Remove ${addon.title}`}
                            onClick={() => toggleAddon(addon.id)}
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {festive && subtotal > 0 && (
                  <>
                    <div className="calc-summary-line">
                      <span>Standard subtotal</span>
                      <strong>{formatCurrency(subtotal, currency)}</strong>
                    </div>
                    <div className="calc-summary-line calc-summary-discount">
                      <span>Festive discount ({discountPct}% off)</span>
                      <strong>-{formatCurrency(discountAmount, currency)}</strong>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="calc-summary-total">
              <span>Estimated Total</span>
              <strong>{formatCurrency(total, currency)}</strong>
            </div>
            <p className="calc-summary-note">
              Guide estimate in GBP (£). Final scope & fixed quote are confirmed after our kickoff chat.
            </p>
            <a
              className="calc-whatsapp-link"
              href={whatsappHref(
                site.phone,
                selectedType
                  ? `Hi Efritin Digital, I calculated ${selectedType.title} (${formatCurrency(total, currency)}) on your website and would like to discuss it.`
                  : 'Hi Efritin Digital, I would like to discuss a project.'
              )}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp ({site.phone}) <Arrow />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

const SECTION_RENDERERS = {
  hero: HeroSection,
  pageHero: PageHeroSection,
  aboutOverview: AboutOverviewSection,
  split: SplitSection,
  services: ServicesSection,
  serviceDetail: ServiceDetailSection,
  stats: StatsSection,
  projects: ProjectsSection,
  team: TeamSection,
  testimonials: TestimonialsSection,
  posts: PostsSection,
  cards: CardsSection,
  highlight: HighlightSection,
  features: FeaturesSection,
  faq: FAQSection,
  callout: CalloutSection,
  awards: AwardsSection,
  offices: OfficesSection,
  contactForm: ContactFormSection,
  calculator: QuoteCalculatorSection,
  cta: CtaSection
};

function EmptySection() {
  return null;
}

function Section({ section }) {
  const Renderer = SECTION_RENDERERS[section.type] || EmptySection;
  return <Renderer section={section} />;
}

function renderSpanChildren(children = [], markDefs = []) {
  return children.map((child, index) => {
    if (!child || typeof child !== 'object') return child;
    let node = child.text || '';
    (child.marks || []).forEach((mark) => {
      if (mark === 'strong') node = <strong key={`${index}-b`}>{node}</strong>;
      else if (mark === 'em') node = <em key={`${index}-i`}>{node}</em>;
      else if (mark === 'code') node = <code key={`${index}-c`}>{node}</code>;
      else {
        const def = markDefs.find((item) => item._key === mark);
        if (def?.href) {
          node = (
            <a key={`${index}-a`} href={def.href} target="_blank" rel="noreferrer">
              {node}
            </a>
          );
        }
      }
    });
    return <span key={child._key || index}>{node}</span>;
  });
}

function RichArticleBody({ body = [] }) {
  if (typeof body === 'string') {
    return body.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>);
  }
  if (!Array.isArray(body)) return null;

  return body.map((block, index) => {
    if (typeof block === 'string') return <p key={index}>{block}</p>;
    if (block?._type === 'image' && block.assetUrl) {
      return (
        <figure className="article-inline-image" key={block._key || index}>
          <img src={block.assetUrl} alt={block.alt || ''} />
        </figure>
      );
    }
    if (block?._type === 'block') {
      const content = renderSpanChildren(block.children, block.markDefs);
      if (block.style === 'h2') return <h2 key={block._key || index}>{content}</h2>;
      if (block.style === 'h3') return <h3 key={block._key || index}>{content}</h3>;
      if (block.style === 'h4') return <h4 key={block._key || index}>{content}</h4>;
      if (block.style === 'blockquote') return <blockquote key={block._key || index}>{content}</blockquote>;
      return <p key={block._key || index}>{content}</p>;
    }
    return null;
  });
}

function Page({ slug, fallback }) {
  const { site, services, projects, posts, faqs, testimonials } = useSiteData();
  const { pathname } = useLocation();
  const [page, setPage] = useState(fallback);

  useEffect(() => {
    let active = true;
    scrollToTop();
    setPage(fallback);
    if (!SANITY.projectId) return () => { active = false; };

    fetchSanityQuery(buildRoutePageQuery(slug))
      .then((result) => {
        if (active && result) setPage(normalizePage(result, fallback));
      })
      .catch(() => {});

    return () => { active = false; };
  }, [slug, fallback]);

  const hydratedPage = useMemo(() => {
    const sections = (page.sections || []).map((section) => {
      if (section.type === 'services' && !section._customItems) {
        return { ...section, items: services.length ? services : section.items };
      }
      if (section.type === 'split' && slug === 'home' && services.length) {
        return {
          ...section,
          features: services
            .filter((item) => item.featuredOnHome !== false)
            .map(({ icon, title, body, href }) => ({ icon, title, body, href }))
        };
      }
      if (section.type === 'projects' && projects.length) {
        const list = slug === 'home' ? projects.filter((item) => item.featuredOnHome !== false) : projects;
        return { ...section, items: list.length ? list : projects };
      }
      if (section.type === 'posts' && posts.length) {
        return { ...section, items: posts };
      }
      if (section.type === 'faq' && slug === 'home' && faqs.length) {
        const homeFaqs = faqs.filter((item) => item.showOnHome !== false);
        return { ...section, items: homeFaqs.length ? homeFaqs : faqs };
      }
      if (section.type === 'testimonials' && testimonials.length) {
        return { ...section, items: testimonials };
      }
      return section;
    });
    return { ...page, sections };
  }, [page, slug, services, projects, posts, faqs, testimonials]);

  const pageSeoSchemas = useMemo(() => {
    const schemas = [];
    const baseUrl = site.siteUrl || 'https://efritindigital.co.uk';
    const heroSection = (hydratedPage.sections || []).find((s) => s.type === 'pageHero');
    if (slug !== 'home') {
      const label = heroSection?.title || hydratedPage.title || fallback.title || 'Page';
      schemas.push(buildBreadcrumbSchema(baseUrl, [{ name: 'Home', path: '/' }, { name: label, path: pathname }]));
    }
    const faqSection = (hydratedPage.sections || []).find((s) => s.type === 'faq' && s.items?.length);
    if (faqSection) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqSection.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      });
    }
    return schemas;
  }, [hydratedPage, fallback.title, slug, pathname, site.siteUrl]);

  usePageMeta(hydratedPage.title || fallback.title, hydratedPage.description || fallback.description, {
    jsonLd: pageSeoSchemas
  });
  useReveal(hydratedPage);

  return (
    <main className="route-page" key={slug}>
      {(hydratedPage.sections || []).map((section, index) => <Section key={index} section={section} />)}
    </main>
  );
}

function ServiceDetailPage() {
  const { slug } = useParams();
  const { site, services } = useSiteData();

  useEffect(() => {
    scrollToTop();
  }, [slug]);

  const serviceDoc = services.find((item) => item.slug === slug);
  const pageData = useMemo(
    () => (serviceDoc ? buildServicePageData(serviceDoc, services) : null),
    [serviceDoc, services]
  );

  const serviceJsonLd = useMemo(() => {
    if (!serviceDoc) return undefined;
    const baseUrl = site.siteUrl || 'https://efritindigital.co.uk';
    const serviceUrl = toAbsoluteUrl(baseUrl, `/our-services/${serviceDoc.slug}`);
    return [
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: 'Our Services', path: '/our-services' },
        { name: serviceDoc.title, path: `/our-services/${serviceDoc.slug}` }
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceDoc.title,
        description: serviceDoc.seoDescription || serviceDoc.shortDescription,
        serviceType: serviceDoc.title,
        url: serviceUrl,
        image: toAbsoluteUrl(baseUrl, serviceDoc.detailImage || serviceDoc.image || site.ogImage),
        provider: {
          '@type': 'ProfessionalService',
          name: site.brand || 'Efritin Digital',
          url: baseUrl
        },
        areaServed: 'United Kingdom'
      }
    ];
  }, [serviceDoc, site.siteUrl, site.ogImage, site.brand]);

  usePageMeta(pageData?.title, pageData?.description, {
    image: serviceDoc?.detailImage || serviceDoc?.image,
    jsonLd: serviceJsonLd
  });
  useReveal(pageData);

  if (!pageData) {
    return <Navigate to="/our-services" replace />;
  }

  return (
    <main className="route-page" key={`service-${slug}`}>
      {pageData.sections.map((section, index) => <Section key={index} section={section} />)}
    </main>
  );
}

function PostDetailPage() {
  const { slug } = useParams();
  const { site, posts } = useSiteData();

  useEffect(() => {
    scrollToTop();
  }, [slug]);

  const post = posts.find((item) => item.slug === slug);
  const related = posts.filter((item) => item.slug !== slug).slice(0, 3);

  const postJsonLd = useMemo(() => {
    if (!post) return undefined;
    const baseUrl = site.siteUrl || 'https://efritindigital.co.uk';
    const postUrl = toAbsoluteUrl(baseUrl, `/news/${post.slug}`);
    return [
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/news' },
        { name: post.title, path: `/news/${post.slug}` }
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.seoDescription || post.excerpt,
        image: toAbsoluteUrl(baseUrl, post.image || site.ogImage),
        datePublished: post.date || undefined,
        mainEntityOfPage: postUrl,
        author: {
          '@type': 'Person',
          name: post.authorName || site.brand || 'Efritin Digital Team'
        },
        publisher: {
          '@type': 'Organization',
          name: site.brand || 'Efritin Digital',
          logo: {
            '@type': 'ImageObject',
            url: toAbsoluteUrl(baseUrl, site.logo)
          }
        }
      }
    ];
  }, [post, site.siteUrl, site.ogImage, site.brand, site.logo]);

  usePageMeta(post ? `${post.title} | Efritin Digital` : undefined, post?.seoDescription || post?.excerpt, {
    type: 'article',
    image: post?.image,
    jsonLd: postJsonLd
  });
  useReveal(post);

  if (!post) {
    return <Navigate to="/news" replace />;
  }

  return (
    <main className="route-page" key={`post-${slug}`}>
      <section className="page-hero" data-reveal="up">
        <div className="container">
          <div className="breadcrumb">Home / Blog / {post.category || 'Article'}</div>
          <h1>{post.title}</h1>
          <div className="article-meta-bar">
            {post.category && <span>{post.category}</span>}
            {post.date && <span>{post.date}</span>}
            {post.readTime && <span>{post.readTime}</span>}
            {post.authorName && <span>By {post.authorName}{post.authorRole ? ` · ${post.authorRole}` : ''}</span>}
          </div>
        </div>
      </section>

      <section className="section article-detail">
        <div className="container article-detail-wrap">
          {post.image && (
            <div className="article-cover" data-reveal="up">
              <img src={post.image} alt={post.title} />
            </div>
          )}
          <div className="article-body" data-reveal="up">
            {post.excerpt && <p className="article-lead">{post.excerpt}</p>}
            <RichArticleBody body={post.body} />
            {post.tags?.length > 0 && (
              <div className="article-tags">
                {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            )}
            <SmartLink className="text-link" href="/news">
              Back to all articles <Arrow />
            </SmartLink>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section article-related">
          <div className="container">
            <Eyebrow>Keep reading</Eyebrow>
            <h2 className="section-title">More practical insights</h2>
            <div className="article-related-grid">
              {related.map((item, index) => (
                <article className="post-card" key={item.slug || index} data-reveal="up" style={revealDelay(index)}>
                  <SmartLink href={item.href}><img src={item.image} alt={item.title} /></SmartLink>
                  <div className="post-body">
                    <div className="post-meta">
                      <span>{item.category}</span>
                      <span>{item.date}</span>
                    </div>
                    <h3><SmartLink href={item.href}>{item.title}</SmartLink></h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        section={{
          eyebrow: 'Ready to apply this?',
          title: 'Let’s talk about your business',
          body: 'Tell us what you’re working on and we’ll discuss practical next steps.',
          href: '/contact',
          label: 'Request a consultation',
          newsletter: false
        }}
      />
    </main>
  );
}

function CaseStudyDetailPage() {
  const { slug } = useParams();
  const { site, projects } = useSiteData();
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const viewportRef = useRef(null);

  useEffect(() => {
    scrollToTop();
    setPreviewDevice('desktop');
  }, [slug]);

  const switchPreview = (device) => {
    setPreviewDevice(device);
    viewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const project = projects.find((item) => item.slug === slug);
  const others = projects.filter((item) => item.slug !== slug).slice(0, 3);

  const projectJsonLd = useMemo(() => {
    if (!project) return undefined;
    const baseUrl = site.siteUrl || 'https://efritindigital.co.uk';
    return [
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: 'Our Work', path: '/case-studies' },
        { name: project.title, path: `/case-studies/${project.slug}` }
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.summary,
        image: toAbsoluteUrl(baseUrl, project.image || site.ogImage),
        url: toAbsoluteUrl(baseUrl, `/case-studies/${project.slug}`),
        creator: {
          '@type': 'Organization',
          name: site.brand || 'Efritin Digital'
        },
        about: project.category || 'Digital Project'
      }
    ];
  }, [project, site.siteUrl, site.ogImage, site.brand]);

  usePageMeta(project ? `${project.title} | Case Study | Efritin Digital` : undefined, project?.summary, {
    image: project?.image,
    jsonLd: projectJsonLd
  });
  useReveal(project);

  if (!project) {
    return <Navigate to="/case-studies" replace />;
  }

  return (
    <main className="route-page" key={`case-${slug}`}>
      <section className="page-hero" data-reveal="up">
        <div className="container">
          <div className="breadcrumb">Home / Our Work / {project.title}</div>
          <h1>{project.title}</h1>
          {project.summary && <p className="section-lead">{project.summary}</p>}
        </div>
      </section>

      <section className="section case-detail">
        <div className="container">
          <div className="case-meta-strip" data-reveal="up">
            <div><span>Client</span><strong>{project.client || project.title}</strong></div>
            <div><span>Category</span><strong>{project.category || 'Digital Project'}</strong></div>
            {project.year && <div><span>Year</span><strong>{project.year}</strong></div>}
            {project.servicesUsed?.length > 0 && <div><span>Scope</span><strong>{project.servicesUsed.join(', ')}</strong></div>}
          </div>

          {(project.previewDesktop || project.embedUrl) ? (
            <div className="case-embed-wrap" data-reveal="up">
              <div className="case-embed-bar">
                <div className="case-embed-dots" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <span className="case-embed-url">
                  {(project.liveUrl || project.embedUrl || '').replace(/^https?:\/\//, '')}
                </span>
                <div className="case-embed-controls">
                  <button
                    type="button"
                    className={`case-embed-toggle${previewDevice === 'desktop' ? ' active' : ''}`}
                    onClick={() => switchPreview('desktop')}
                  >
                    Desktop
                  </button>
                  <button
                    type="button"
                    className={`case-embed-toggle${previewDevice === 'mobile' ? ' active' : ''}`}
                    onClick={() => switchPreview('mobile')}
                  >
                    Mobile
                  </button>
                  {(project.liveUrl || project.embedUrl) && (
                    <a className="case-embed-open" href={project.liveUrl || project.embedUrl} target="_blank" rel="noreferrer">
                      Open site ↗
                    </a>
                  )}
                </div>
              </div>
              <div
                ref={viewportRef}
                className={`case-embed-viewport${project.previewDesktop ? ' is-scrollable' : ''}${previewDevice === 'mobile' ? ' is-mobile' : ''}`}
                tabIndex={0}
                aria-label={`${project.title} scrollable website preview`}
              >
                {project.previewDesktop ? (
                  <img
                    className="case-embed-scroll-img"
                    src={previewDevice === 'mobile' && project.previewMobile ? project.previewMobile : project.previewDesktop}
                    alt={`${project.title} website (${previewDevice} view)`}
                  />
                ) : (
                  <iframe
                    src={project.embedUrl}
                    title={`${project.title} live website`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                )}
              </div>
              <p className="case-embed-caption">
                Scroll inside the preview window above to browse the {project.title} website, or click Open site to shop live.
              </p>
            </div>
          ) : project.image ? (
            <div className="case-cover" data-reveal="up">
              <img src={project.image} alt={project.title} />
            </div>
          ) : null}

          <div className="case-story-grid">
            {project.challenge && (
              <div className="case-story-card" data-reveal="left">
                <Eyebrow>The challenge</Eyebrow>
                <h2>What the business needed</h2>
                <p>{project.challenge}</p>
              </div>
            )}
            {project.solution && (
              <div className="case-story-card" data-reveal="right">
                <Eyebrow>Our approach</Eyebrow>
                <h2>What we delivered</h2>
                <p>{project.solution}</p>
              </div>
            )}
          </div>

          {project.results?.length > 0 && (
            <div className="service-detail-block" data-reveal="up">
              <h3>Key outcomes</h3>
              <ul className="service-outcomes-list">
                {project.results.map((result) => (
                  <li key={result}>
                    <span className="service-outcome-check" aria-hidden="true">✓</span>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.gallery?.length > 0 && (
            <div className="service-detail-block" data-reveal="up">
              <h3>Performance insights</h3>
              <div className="case-gallery">
                {project.gallery.map((src, index) => (
                  <figure className="case-gallery-item" key={index}>
                    <img src={src} alt={`${project.title} performance insights ${index + 1}`} />
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="case-actions">
            <SmartLink className="text-link" href="/case-studies">
              Back to all work <Arrow />
            </SmartLink>
            {project.liveUrl && (
              <a className="btn" href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit live project <Arrow />
              </a>
            )}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <ProjectsSection
          section={{
            eyebrow: 'More work',
            title: 'Explore other recent projects',
            items: others
          }}
        />
      )}

      <CtaSection
        section={{
          eyebrow: 'Have a similar project?',
          title: 'Let’s talk about your goals',
          href: '/contact',
          label: 'Request a consultation',
          newsletter: false
        }}
      />
    </main>
  );
}

function Footer() {
  const { site } = useSiteData();
  const footerCta = site.footerCtaButton || { label: 'Tell us about your project', href: '/contact' };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <span>{site.footerCtaEyebrow || 'YOUR DIGITAL PARTNER FOR BUSINESS GROWTH'}</span>
            <h2>{site.footerCtaTitle || 'Let’s talk'}</h2>
            <SmartLink className="btn" href={footerCta.href || '/contact'}>
              {footerCta.label || 'Tell us about your project'} <Arrow />
            </SmartLink>
          </div>
          <div className="footer-contact">
            <span>CONTACT</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={whatsappHref(site.phone)} target="_blank" rel="noreferrer">
              WhatsApp: {site.phone}
            </a>
            <p>{site.address}</p>
          </div>
        </div>
        <div className="footer-grid">
          <div className="footer-brand-column">
            <Link to="/" className="footer-brand"><img src={site.logo} alt={site.brand} /></Link>
            <p>{site.tagline}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul className="footer-links">
              {(site.footerLinks || []).map((link) => (
                <li key={link.label}><SmartLink href={link.href}>{link.label}</SmartLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul className="footer-links footer-socials">
              {(site.socials || []).map((social) => (
                <li key={social.label}><a href={social.href} target="_blank" rel="noreferrer">{social.label} <Arrow /></a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{site.copyright}</span>
          <button className="back-to-top" type="button" aria-label="Back to top" onClick={scrollToTop}><Arrow /></button>
        </div>
      </div>
    </footer>
  );
}

function AdminDevNotice() {
  usePageMeta('Sanity Studio | Efritin Digital', 'Editorial content management studio for Efritin Digital.', {
    noindex: true
  });

  return (
    <main className="route-page">
      <section className="page-hero">
        <div className="container">
          <h1>Sanity Studio (/admin)</h1>
          <p className="section-lead">
            In production (and <code>npm run preview</code> after <code>npm run build</code>), Sanity Studio is self-hosted directly at <code>/admin</code>. For local Studio hot-reloading, run <code>cd studio &amp;&amp; npm run dev</code>.
          </p>
        </div>
      </section>
    </main>
  );
}

function FestiveOfferModal() {
  const { site } = useSiteData();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const offer = site.festiveOffer;
  const enabled = Boolean(offer?.enabled);

  useEffect(() => {
    if (!enabled || dismissed || location.pathname !== '/') return undefined;
    const timer = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, [enabled, dismissed, location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const dismiss = () => {
    setOpen(false);
    setDismissed(true);
  };

  const claimOffer = () => {
    dismiss();
    const target = offer?.ctaHref || '/calculator';
    if (target.startsWith('/')) {
      navigate(target);
    } else {
      window.location.href = target;
    }
  };

  if (!enabled || !open) return null;

  return (
    <div
      className="festive-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div
        className="festive-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="festive-modal-title"
      >
        <button type="button" className="festive-close" aria-label="Close festive offer" onClick={dismiss}>
          ×
        </button>
        <span className="festive-badge">{offer.badge || 'Festive Season Offer'}</span>
        <h2 id="festive-modal-title">{offer.title || 'Save 30% – 35% this festive season'}</h2>
        <p>{offer.body}</p>
        {offer.highlight && <div className="festive-highlight">{offer.highlight}</div>}
        <div className="festive-actions">
          <button type="button" className="btn" onClick={claimOffer}>
            {offer.ctaLabel || 'Claim Festive Pricing'} <Arrow />
          </button>
          <button type="button" className="festive-later" onClick={dismiss}>
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [cmsState, setCmsState] = useState({
    site: INITIAL_SITE,
    services: INITIAL_SERVICES,
    posts: INITIAL_POSTS,
    projects: INITIAL_PROJECTS,
    faqs: FAQS,
    testimonials: TESTIMONIALS,
    calculator: CALCULATOR
  });

  useEffect(() => {
    if (!SANITY.projectId) return undefined;
    let active = true;

    fetchSanityQuery(SITE_DATA_QUERY)
      .then((result) => {
        if (!active || !result) return;
        const liveServices = result.services?.length ? result.services.map(normalizeService) : INITIAL_SERVICES;
        const livePosts = result.posts?.length ? result.posts.map(normalizePost) : INITIAL_POSTS;
        const liveProjects = result.projects?.length ? result.projects.map(normalizeProject) : INITIAL_PROJECTS;
        const liveFaqs = result.faqs?.length ? result.faqs : FAQS;
        const liveTestimonials = result.testimonials?.length ? result.testimonials : TESTIMONIALS;
        const liveSite = normalizeSiteSettings(result.settings, SITE, liveServices);
        const liveCalculator = normalizeCalculator(result.calculator, CALCULATOR);

        setCmsState({
          site: liveSite,
          services: liveServices,
          posts: livePosts,
          projects: liveProjects,
          faqs: liveFaqs,
          testimonials: liveTestimonials,
          calculator: liveCalculator
        });
      })
      .catch(() => {});

    return () => { active = false; };
  }, []);

  return (
    <SiteContext.Provider value={cmsState}>
      <Header />
      <ScrollProgress />
      <Routes>
        {ROUTES.map((route) => (
          <Route
            key={route.slug}
            path={route.path}
            element={<Page slug={route.slug} fallback={PAGES[route.key]} />}
          />
        ))}
        <Route path="/our-services/:slug" element={<ServiceDetailPage />} />
        <Route path="/news/:slug" element={<PostDetailPage />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
        <Route path="/admin" element={<AdminDevNotice />} />
        <Route path="/admin/*" element={<AdminDevNotice />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FestiveOfferModal />
      <Footer />
    </SiteContext.Provider>
  );
}
