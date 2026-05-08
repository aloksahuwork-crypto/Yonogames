import React from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
  siteName?: string;
  siteUrl?: string;
}

export const SEOHead: React.FC<SEOProps> = ({
  title, description, keywords, ogImage, ogType = 'website', canonicalUrl, siteName = 'LeoAiZone'
}) => {
  React.useEffect(() => {
    // Update document title
    document.title = title;

    // Helper to set or update meta tag
    const setMeta = (attr: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard meta tags
    setMeta('name', 'description', description);
    if (keywords) setMeta('name', 'keywords', keywords);
    setMeta('name', 'robots', 'index, follow');
    setMeta('name', 'author', siteName);

    // Open Graph tags
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:site_name', siteName);
    if (canonicalUrl) setMeta('property', 'og:url', canonicalUrl);
    if (ogImage) setMeta('property', 'og:image', ogImage);

    // Twitter Card tags
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    if (ogImage) setMeta('name', 'twitter:image', ogImage);

    // Canonical URL
    if (canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    }
  }, [title, description, keywords, ogImage, ogType, canonicalUrl, siteName]);

  return null;
};

// JSON-LD Structured Data
interface JSONLDProps {
  type: 'website' | 'app' | 'article' | 'faq';
  data: Record<string, any>;
}

export const JSONLD: React.FC<JSONLDProps> = ({ type, data }) => {
  React.useEffect(() => {
    let script = document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }

    let schema: any = {};

    if (type === 'website') {
      schema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: data.name || 'LeoAiZone',
        url: data.url || 'https://leoaizone.com',
        description: data.description,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${data.url || 'https://leoaizone.com'}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      };
    } else if (type === 'app') {
      schema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: data.name,
        description: data.description,
        operatingSystem: 'Android',
        applicationCategory: 'GameApplication',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: data.rating,
          bestRating: '5',
          ratingCount: data.downloads || 100
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR'
        },
        image: data.logo,
        url: data.url
      };
    } else if (type === 'article') {
      schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: data.title,
        description: data.description,
        image: data.image,
        author: { '@type': 'Person', name: data.author },
        datePublished: data.datePublished,
        dateModified: data.dateModified || data.datePublished,
        publisher: { '@type': 'Organization', name: 'LeoAiZone', logo: { '@type': 'ImageObject', url: `${data.siteUrl}/logo.png` } },
        mainEntityOfPage: { '@type': 'WebPage', '@id': data.url }
      };
    } else if (type === 'faq') {
      schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (data.questions || []).map((q: any) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: { '@type': 'Answer', text: q.answer }
        }))
      };
    }

    script.textContent = JSON.stringify(schema);
  }, [type, data]);

  return null;
};

// Breadcrumb Component
interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumb: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span style={{ color: '#2d5a45' }}>/</span>}
            <li>
              {item.href ? (
                <button
                  onClick={() => {
                    // Simple navigation handling
                    const event = new CustomEvent('navigate', { detail: { href: item.href } });
                    window.dispatchEvent(event);
                  }}
                  className="hover:underline transition-colors"
                  style={{ color: idx === items.length - 1 ? '#b8e6c8' : '#00d84a' }}
                >
                  {item.label}
                </button>
              ) : (
                <span style={{ color: '#b8e6c8' }}>{item.label}</span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>

      {/* JSON-LD Breadcrumb Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.label,
            ...(item.href && { item: item.href })
          }))
        })
      }} />
    </nav>
  );
};
