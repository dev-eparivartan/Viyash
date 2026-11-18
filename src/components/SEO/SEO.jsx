import { useEffect } from 'react';

/**
 * Individual Page SEO override component.
 * Allows pages or modal views to set custom titles and descriptions dynamically.
 */
const SEO = ({ title, description, keywords }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
      updateMeta('property', 'og:title', title);
      updateMeta('name', 'twitter:title', title);
    }
    if (description) {
      updateMeta('name', 'description', description);
      updateMeta('property', 'og:description', description);
      updateMeta('name', 'twitter:description', description);
    }
    if (keywords) {
      updateMeta('name', 'keywords', keywords);
    }
  }, [title, description, keywords]);

  return null;
};

const updateMeta = (attrName, attrValue, content) => {
  if (!content) return;
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

export default SEO;
