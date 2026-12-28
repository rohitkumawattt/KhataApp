import { useEffect } from 'react';

const DEFAULT_TITLE = 'Khata';
const DEFAULT_DESCRIPTION =
  'Know who owes you, and whom you owe — plus keep your passwords locked.';

export function usePageMeta({ title, description }) {
  useEffect(() => {
    const pageTitle = title ? `${title}` : DEFAULT_TITLE;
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
