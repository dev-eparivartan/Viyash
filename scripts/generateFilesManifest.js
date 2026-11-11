import fs from 'fs';
import path from 'path';

// Import existing curated datasets
import {
  quarterlyFinancialList,
  pressReleaseList,
  presentationsList,
} from '../src/pages/Investors/Financials/financialsData.js';

import {
  annualReportsList,
  subsidiaryFinancialsList,
  agmPostalBallotList,
} from '../src/pages/Investors/AnnualReports/annualReportsData.js';

import {
  moaList,
  sharePriceList,
  creditRatingLongTerm,
  creditRatingShortTerm,
  shareholdingPatternList,
  dividendList,
  archiveList,
  amalgamatedCompaniesList,
  downloadsList,
} from '../src/pages/Investors/StakeHolderInfo/stakeholderData.js';

import { schemeDocuments } from '../src/pages/Investors/SchemeOfArrangement/schemeData.js';
import { stockExchangeData } from '../src/pages/Investors/StockExchange/stockExchangeData.js';
import { policiesList } from '../src/pages/Investors/CopGovernance/policiesData.js';

const sustainabilityList = [
  {
    id: 'fy24-25',
    isLatest: true,
    year: 'FY 2024–25',
    subtitle: 'ESG Report',
    tags: ['GRI-Based', 'SBTi Aligned'],
    meta: '47 pages · PDF · 7.6 MB',
    downloadUrl: '/files/Sustainability_Pdfs/tb_ESG/Viyash_ESG_report_2025.pdf',
    fileName: 'Viyash_ESG_report_2025.pdf',
  },
  {
    id: 'fy23-24',
    isLatest: false,
    year: 'FY 2023–24',
    subtitle: 'ESG Report',
    tags: ['GRI-Based', 'SBTi Aligned'],
    meta: '81 pages · PDF · 4.3 MB',
    downloadUrl: '/files/Sustainability_Pdfs/tb_ESG/Viyash_ESG_report_2024.pdf',
    fileName: 'Viyash_ESG_report_2024.pdf',
  },
  {
    id: 'fy22-23',
    isLatest: false,
    year: 'FY 2022–23',
    subtitle: 'ESG Report',
    tags: ['GRI-Based', 'SBTi Aligned'],
    meta: '78 pages · PDF · 16.1 MB',
    downloadUrl: '/files/Sustainability_Pdfs/tb_ESG/2022-23-ESG-REPORT.pdf',
    fileName: '2022-23-ESG-REPORT.pdf',
  },
];

// Helper: Format title from filename
function formatTitle(filename) {
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
}

// Helper: Parse tab & label metadata from folder path
// tb_foldername -> tab
// lb_foldername -> label / year filter
function parseFolderMeta(fullPath) {
  const parts = fullPath.split(path.sep);
  let tab = null;
  let label = null;
  let year = null;
  let quarter = null;

  for (const part of parts) {
    if (part.startsWith('tb_') || part.startsWith('tb-')) {
      tab = part.slice(3);
    } else if (part.startsWith('lb_') || part.startsWith('lb-')) {
      label = part.slice(3);
      const fyMatch = label.match(/FY_(\d{4}[-_]\d{4})/i) || label.match(/(\d{4}[-_]\d{4})/);
      if (fyMatch) {
        year = fyMatch[1].replace('_', '-');
      }
    }
  }

  // Detect quarter in filename
  const filename = path.basename(fullPath);
  const qMatch = filename.match(/\b(Q[1-4])\b/i);
  if (qMatch) {
    quarter = qMatch[1].toUpperCase();
  }

  return { tab, label, year, quarter };
}

// Helper: Scan disk for newly dropped files
function scanNewFiles(dirPath, knownPaths) {
  const newFiles = [];
  if (!fs.existsSync(dirPath)) return newFiles;

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        const relPath = fullPath.substring(fullPath.indexOf('/files'));
        if (!knownPaths.has(relPath)) {
          const stats = fs.statSync(fullPath);
          const sizeMb = (stats.size / (1024 * 1024)).toFixed(2) + ' MB';
          const meta = parseFolderMeta(fullPath);

          newFiles.push({
            id: `auto-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
            title: formatTitle(entry.name),
            fileName: entry.name,
            filePath: relPath,
            size: sizeMb,
            tab: meta.tab,
            label: meta.label,
            period: meta.year || meta.label || '',
            year: meta.year || '',
            quarter: meta.quarter || '',
          });
          knownPaths.add(relPath);
        }
      }
    }
  }

  walk(dirPath);
  return newFiles;
}

// Collect existing known paths
const knownPaths = new Set();
const collectPaths = (arr) => {
  if (Array.isArray(arr)) {
    arr.forEach((it) => {
      if (it.filePath) knownPaths.add(it.filePath);
      if (it.downloadUrl) knownPaths.add(it.downloadUrl);
    });
  }
};

[
  quarterlyFinancialList,
  pressReleaseList,
  presentationsList,
  annualReportsList,
  subsidiaryFinancialsList,
  agmPostalBallotList,
  moaList,
  shareholdingPatternList,
  dividendList,
  archiveList,
  amalgamatedCompaniesList,
  downloadsList,
  schemeDocuments,
  stockExchangeData,
  policiesList,
  sustainabilityList,
].forEach(collectPaths);

// Check disk for new files
const filesBase = path.resolve('files');
const newFinancials = scanNewFiles(path.join(filesBase, 'Financials_Pdfs'), knownPaths);
const newAnnualReports = scanNewFiles(path.join(filesBase, 'Annual_Reports_Pdfs'), knownPaths);
const newShareholders = scanNewFiles(path.join(filesBase, 'Shareholder_Pdfs'), knownPaths);
const newScheme = scanNewFiles(path.join(filesBase, 'Composite_Scheme_Pdfs'), knownPaths);
const newStock = scanNewFiles(path.join(filesBase, 'Stock_Exchange_Pdfs'), knownPaths);
const newPolicies = scanNewFiles(path.join(filesBase, 'policies'), knownPaths);
const newSustainability = scanNewFiles(path.join(filesBase, 'Sustainability_Pdfs'), knownPaths);

const manifest = {
  version: '1.1.0',
  strategy: {
    tabPrefix: 'tb_',
    labelPrefix: 'lb_',
  },
  generatedAt: new Date().toISOString(),
  pages: {
    financials: {
      quarterly_financial: quarterlyFinancialList,
      press_release: pressReleaseList,
      presentations: [...presentationsList, ...newFinancials],
    },
    annual_reports: {
      annual_reports: annualReportsList,
      subsidiary_financials: subsidiaryFinancialsList,
      agm: [...agmPostalBallotList, ...newAnnualReports],
    },
    shareholder: {
      moa_aoa: moaList,
      share_price: sharePriceList,
      credit_rating_long_term: creditRatingLongTerm,
      credit_rating_short_term: creditRatingShortTerm,
      shareholding_pattern: shareholdingPatternList,
      dividend: dividendList,
      archive: archiveList,
      amalgamated: amalgamatedCompaniesList,
      downloads: [...downloadsList, ...newShareholders],
    },
    composite_scheme: [...schemeDocuments, ...newScheme],
    stock_exchange: [...stockExchangeData, ...newStock],
    policies: [...policiesList, ...newPolicies],
    sustainability: [...sustainabilityList, ...newSustainability],
  },
};

// Write files
const dataDir = path.join(filesBase, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 1. Full manifest
fs.writeFileSync(path.join(filesBase, 'manifest.json'), JSON.stringify(manifest, null, 2));

// 2. Individual per-page JSONs (for fast lightweight page loads)
fs.writeFileSync(path.join(dataDir, 'financials.json'), JSON.stringify(manifest.pages.financials, null, 2));
fs.writeFileSync(path.join(dataDir, 'annual-reports.json'), JSON.stringify(manifest.pages.annual_reports, null, 2));
fs.writeFileSync(path.join(dataDir, 'shareholder.json'), JSON.stringify(manifest.pages.shareholder, null, 2));
fs.writeFileSync(path.join(dataDir, 'composite-scheme.json'), JSON.stringify(manifest.pages.composite_scheme, null, 2));
fs.writeFileSync(path.join(dataDir, 'stock-exchange.json'), JSON.stringify(manifest.pages.stock_exchange, null, 2));
fs.writeFileSync(path.join(dataDir, 'policies.json'), JSON.stringify(manifest.pages.policies, null, 2));
fs.writeFileSync(path.join(dataDir, 'sustainability.json'), JSON.stringify(manifest.pages.sustainability, null, 2));

console.log('✅ Generated files/manifest.json and files/data/*.json successfully with tb_ and lb_ prefix support!');
