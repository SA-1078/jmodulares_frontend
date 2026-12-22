import { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description?: string;
  image?: string;
  jsonLd?: Record<string, unknown> | null;
  /** Pide a los buscadores que no muestren esta página. */
  noindex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  image,
  jsonLd,
  noindex = false,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
    }
    upsertMeta('property', 'og:title', title);
    if (image) {
      upsertMeta('property', 'og:image', image);
    }

    const scriptId = 'jm-jsonld-schema';
    const existing = document.getElementById(scriptId);
    if (jsonLd) {
      const script = existing || document.createElement('script');
      script.id = scriptId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(jsonLd);
      if (!existing) document.head.appendChild(script);
    } else if (existing) {
      existing.remove();
    }
  }, [title, description, image, jsonLd]);

  useEffect(() => {
    if (!noindex) return;
    upsertMeta('name', 'robots', 'noindex');
    return () => {
      document.querySelector('meta[name="robots"]')?.remove();
    };
  }, [noindex]);

  return null;
}
