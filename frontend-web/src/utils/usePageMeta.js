import { useEffect } from 'react';

const DEFAULT_TITLE = 'Khata — Personal Money & Ledger App';
const DEFAULT_DESCRIPTION =
  'Track money you give and receive, manage person accounts, and sync records across Web and Android.';

/**
 * Sets document title, meta description, and Open Graph tags per page.
 */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    const pageTitle = title ? `${title} | Khata` : DEFAULT_TITLE;
    const pageDescription = description || DEFAULT_DESCRIPTION;

    document.title = pageTitle;

    const setMeta = (attr, key, value) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    setMeta('name', 'description', pageDescription);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDescription);
  }, [title, description]);
}

export default usePageMeta;
