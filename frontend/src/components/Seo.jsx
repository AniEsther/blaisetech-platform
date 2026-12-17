// components/Seo.jsx — sets the browser-tab title and search description for a page.
import { useEffect } from 'react';

const BASE = 'Blaisetech Global Resources';
const DEFAULT_DESC = 'Electrical installation, solar energy systems, maintenance and 24/7 emergency electrical services for homes, offices and industries in Enugu State, Nigeria. Book online and track every job.';

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Electrical & Solar Services in Enugu`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description || DEFAULT_DESC);
  }, [title, description]);
  return null;
}
