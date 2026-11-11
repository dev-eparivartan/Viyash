import React, { useState, useEffect } from 'react';

/**
 * Static Files & Document Fetcher Service
 * Fetches page datasets dynamically from /files/data/<page>.json or /files/manifest.json
 * without needing any backend server.
 */

const BASE_URL = import.meta.env.VITE_FILES_BASE_URL || '/files';

// In-memory cache to avoid duplicate network requests
const cache = new Map();

/**
 * Builds an absolute URL for a document or PDF file.
 * Handles both relative and absolute paths.
 * 
 * @param {string} filePath - e.g. "/files/Financials_Pdfs/..."
 * @returns {string} - "https://viyash.whysocial.in/files/Financials_Pdfs/..."
 */
export const getFileUrl = (filePath) => {
  if (!filePath) return '';
  if (filePath.startsWith('http://') || filePath.startsWith('https://')) return filePath;

  // If BASE_URL is full domain (https://viyash.whysocial.in/files), format cleanly
  if (BASE_URL.startsWith('http')) {
    const cleanPath = filePath.replace(/^\/?files\//, '').replace(/^\//, '');
    return `${BASE_URL.replace(/\/+$/, '')}/${cleanPath}`;
  }

  // Otherwise local relative path
  return filePath.startsWith('/') ? filePath : `/${filePath}`;
};

/**
 * Fetches JSON dataset for a specific page without backend.
 * Example page keys: 'financials', 'annual-reports', 'shareholder', 'composite-scheme', 'stock-exchange', 'policies', 'sustainability'
 * 
 * @param {string} pageKey - Name of the page dataset
 * @param {any} fallbackData - Optional fallback data if network request fails
 * @returns {Promise<any>}
 */
export const fetchPageData = async (pageKey, fallbackData = null) => {
  if (cache.has(pageKey)) {
    return cache.get(pageKey);
  }

  const jsonUrl = getFileUrl(`data/${pageKey}.json`);

  try {
    const response = await fetch(jsonUrl, {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    cache.set(pageKey, data);
    return data;
  } catch (error) {
    console.warn(`[filesService] Failed to fetch dynamic data for ${pageKey}, using fallback:`, error);
    if (fallbackData) {
      cache.set(pageKey, fallbackData);
      return fallbackData;
    }
    throw error;
  }
};

/**
 * Hook-friendly helper to load page data with loading state and fallback.
 */
export const usePageFiles = (pageKey, initialFallback = null) => {
  const [data, setData] = React.useState(initialFallback);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let isMounted = true;

    fetchPageData(pageKey, initialFallback)
      .then((res) => {
        if (isMounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [pageKey]);

  return { data, loading, error };
};
