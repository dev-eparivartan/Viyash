import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeoForPath, DEFAULT_SEO } from '../../config/seoConfig';

/**
 * Helper to update or create a <meta> tag in the document <head>.
 */
const setMetaTag = (attrName, attrValue, content) => {
  if (!content) return;
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

/**
 * RouteSEO: Automatically sets page title, meta description, keywords,
 * and OpenGraph/Twitter tags on every route transition.
 */
const RouteSEO = () => {
  const location = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(location.pathname) || DEFAULT_SEO;

    // 1. Set Document Title
    if (seo.title) {
      document.title = seo.title;
    }

    // 2. Set Meta Description
    setMetaTag('name', 'description', seo.description);

    // 3. Set Keywords
    if (seo.keywords) {
      setMetaTag('name', 'keywords', seo.keywords);
    }

    // 4. Set Open Graph (Facebook / LinkedIn) Tags
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', window.location.href);

    // 5. Set Twitter Card Tags
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
  }, [location.pathname]);

  return null;
};

export default RouteSEO;
