import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { COMPANY_INFO, SERVICES, INDUSTRIES, PROJECT_SHOWCASE, RESOURCES_ARTICLES } from '../data/siteData';

interface RouterContextValue {
  path: string;
  preselectedService: string;
  navigate: (to: string, options?: { service?: string; hash?: string }) => void;
  setPreselectedService: (service: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  preselectedService: '',
  navigate: () => {},
  setPreselectedService: () => {},
});

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState<string>('');

  const navigate = useCallback((to: string, options?: { service?: string; hash?: string }) => {
    const [rawPath, inlineHash] = to.split('#');
    const targetPath = normalizePath(rawPath || '/');
    const hash = options?.hash || inlineHash;

    if (options?.service) {
      setPreselectedService(options.service);
    }

    if (targetPath !== path) {
      try {
        window.history.pushState({}, '', hash ? `${targetPath}#${hash}` : targetPath);
      } catch {
        // Fallback when running inside restricted iframe origins
      }
      setPath(targetPath);
    }

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path]);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamic SEO title, meta description, OpenGraph, and JSON-LD schema per route
  useEffect(() => {
    let title = `${COMPANY_INFO.name} — Crane Rental & Industrial Lifting Solutions`;
    let description =
      'Specialist crane rental and heavy lifting support for construction, infrastructure development, industrial machinery relocation, and complex equipment installation.';
    let schemaPayload: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: COMPANY_INFO.name,
      description,
      url: window.location.origin + path,
      serviceType: SERVICES.map((s) => s.title),
    };

    if (path === '/company') {
      title = `About ${COMPANY_INFO.name} — Industrial Crane Rental Partner`;
      description =
        'Learn how Kronverk Heavy Lifting supports construction contractors, EPC engineers, and industrial operators with practical lifting coordination.';
    } else if (path === '/services') {
      title = `Crane Rental Services — ${COMPANY_INFO.name}`;
      description =
        'Explore eight specialized crane rental and heavy lifting services for construction materials, industrial machinery, structural installation, and infrastructure.';
    } else if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '');
      const service = SERVICES.find((s) => s.slug === slug);
      if (service) {
        title = service.seoTitle;
        description = service.seoDescription;
        schemaPayload = {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          provider: {
            '@type': 'LocalBusiness',
            name: COMPANY_INFO.name,
          },
          url: window.location.origin + path,
        };
      }
    } else if (path === '/equipment') {
      title = `Equipment & Fleet Capabilities — ${COMPANY_INFO.name}`;
      description =
        'Review crane equipment categories, operational applications, and configurable fleet specification sheets matched to project lifting requirements.';
    } else if (path === '/industries') {
      title = `Industries Served — ${COMPANY_INFO.name}`;
      description =
        'Crane rental support across construction, civil infrastructure, manufacturing, warehousing, heavy machinery operations, and EPC engineering.';
    } else if (path.startsWith('/industries/')) {
      const slug = path.replace('/industries/', '');
      const ind = INDUSTRIES.find((i) => i.slug === slug);
      if (ind) {
        title = ind.seoTitle;
        description = ind.seoDescription;
      }
    } else if (path === '/projects') {
      title = `Industrial Project Gallery — ${COMPANY_INFO.name}`;
      description =
        'Explore lifting categories across construction materials, structural installation, machinery relocation, factory handling, and civil infrastructure.';
    } else if (path.startsWith('/projects/')) {
      const slug = path.replace('/projects/', '');
      const proj = PROJECT_SHOWCASE.find((p) => p.slug === slug);
      if (proj) {
        title = `${proj.title} | Projects — ${COMPANY_INFO.name}`;
        description = proj.scopeSummary;
      }
    } else if (path === '/process') {
      title = `Work Process: From Site to Successful Lift — ${COMPANY_INFO.name}`;
      description =
        'Four structured stages from project discussion and requirement assessment through planning coordination and crane lifting support.';
    } else if (path === '/resources') {
      title = `Engineering Insights & Lifting Guides — ${COMPANY_INFO.name}`;
      description =
        'Practical site preparation guides, machinery relocation checklists, and crane rental planning resources for project managers and engineers.';
    } else if (path.startsWith('/resources/')) {
      const slug = path.replace('/resources/', '');
      const art = RESOURCES_ARTICLES.find((a) => a.slug === slug);
      if (art) {
        title = `${art.title} — ${COMPANY_INFO.name}`;
        description = art.summary;
      }
    } else if (path === '/quote') {
      title = `Plan Your Lift & Request a Quote — ${COMPANY_INFO.name}`;
      description =
        'Configure your crane rental requirement step by step, attach optional site photographs, and send your project details directly to our team.';
    } else if (path === '/contact') {
      title = `Contact Our Lifting Team — ${COMPANY_INFO.name}`;
      description =
        'Discuss your crane rental, heavy machinery movement, or structural lifting requirements with Kronverk Heavy Lifting.';
    } else if (path === '/faq') {
      title = `Crane Rental FAQs — ${COMPANY_INFO.name}`;
      description =
        'Clear answers on crane rental services, machinery movement, quote preparation, construction lifting, and factory material handling.';
    } else if (path === '/privacy-policy') {
      title = `Privacy Policy — ${COMPANY_INFO.name}`;
      description = 'How Kronverk Heavy Lifting handles enquiry details, contact information, and uploaded project files.';
    } else if (path === '/terms-and-conditions') {
      title = `Terms & Conditions — ${COMPANY_INFO.name}`;
      description = 'Website usage terms and crane rental enquiry guidelines for Kronverk Heavy Lifting.';
    }

    document.title = title;

    const updateMeta = (selector: string, content: string) => {
      const tag = document.querySelector(selector);
      if (tag) tag.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);

    const schemaEl = document.getElementById('kronverk-schema');
    if (schemaEl) {
      schemaEl.textContent = JSON.stringify(schemaPayload);
    }
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, preselectedService, navigate, setPreselectedService }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  service?: string;
}

export function AppLink({ to, service, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.(e);
        navigate(to, service ? { service } : undefined);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
