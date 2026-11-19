import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import AboutUs from './pages/AboutUs/AboutUs'
import Contact from './pages/Contact/Contact'
import ApiCdmo from './pages/OurBusiness/ApiCdmo/ApiCdmo'
import HumanHealth from './pages/OurBusiness/HumanHealth/HumanHealth'
import AnimalHealth from './pages/OurBusiness/AnimalHealth/AnimalHealth'
import Research from './pages/Research/Research'
import Careers from './pages/Careers/Careers'
import AnnualReports from './pages/Investors/AnnualReports/AnnualReports'
import Financials from './pages/Investors/Financials/Financials'
import CopGovernance from './pages/Investors/CopGovernance/CopGovernance'
import Regulation from './pages/Investors/Regulation/Regulation'
import StockExchange from './pages/Investors/StockExchange/StockExchange'
import StakeHolderInfo from './pages/Investors/StakeHolderInfo/StakeHolderInfo'
import InvestorsContact from './pages/Investors/InvestorsContact/InvestorsContact'
import SchemeOfArrangement from './pages/Investors/SchemeOfArrangement/SchemeOfArrangement'
import Sustainability from './pages/Sustainability/Sustainability'
import Manufacturing from './pages/Manufacturing/Manufacturing'
import Privacy from './pages/Privacy/Privacy'
import Terms from './pages/Terms/Terms'
import ApiDetails from './components/ApiDetails/ApiDetails'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import RouteSEO from './components/SEO/RouteSEO'
import './App.css'

function App() {
  return (
    <Router>
      <RouteSEO />
      <ScrollToTop />
      <Header />
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/sustainability-and-csr" element={<Sustainability />} />
        <Route path="/sustainability-csr" element={<Sustainability />} />
        <Route path="/manufacturing" element={<Manufacturing />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/terms-of-use" element={<Terms />} />
        <Route path="/terms-and-conditions" element={<Terms />} />
        <Route path="/api-details" element={<ApiDetails />} />
        <Route path="/api-details/:slug" element={<ApiDetails />} />
        
        {/* Our Business Routes & Aliases */}
        <Route path="/our-business/api-cdmo" element={<ApiCdmo />} />
        <Route path="/our-business/human-health" element={<HumanHealth />} />
        <Route path="/our-business/animal-health" element={<AnimalHealth />} />
        
        {/* R&D / Research Routes & Aliases */}
        <Route path="/r-and-d" element={<Research />} />
        <Route path="/rd" element={<Research />} />
        <Route path="/research" element={<Research />} />

        {/* Investors & Annual Reports Routes */}
        <Route path="/investors/annual-reports" element={<AnnualReports />} />
        <Route path="/annual-reports" element={<AnnualReports />} />
        <Route path="/investors/financials" element={<Financials />} />
        <Route path="/financials" element={<Financials />} />
        <Route path="/financial" element={<Financials />} />
        <Route path="/investors/corporate-governance" element={<CopGovernance />} />
        <Route path="/corporate-governance" element={<CopGovernance />} />
        <Route path="/cop-governance" element={<CopGovernance />} />
        <Route path="/CorporateGovernance" element={<CopGovernance />} />
        <Route path="/investors/disclosure-under-regulation-46" element={<Regulation />} />
        <Route path="/investors/stock-exchange-correspondence" element={<StockExchange />} />
        <Route path="/stock-exchange" element={<StockExchange />} />
        <Route path="/stock-exchange-correspondence" element={<StockExchange />} />
        <Route path="/shareholder-information" element={<StakeHolderInfo />} />
        <Route path="/investors/shareholder-information" element={<StakeHolderInfo />} />
        <Route path="/stakeholder-info" element={<StakeHolderInfo />} />
        <Route path="/stakeholder-information" element={<StakeHolderInfo />} />
        <Route path="/investors/investor-contacts" element={<InvestorsContact />} />
        <Route path="/investor-contacts" element={<InvestorsContact />} />
        <Route path="/investors/composite-scheme-of-arrangement" element={<SchemeOfArrangement />} />
        <Route path="/composite-scheme-of-arrangement" element={<SchemeOfArrangement />} />
        <Route path="/scheme-of-arrangement" element={<SchemeOfArrangement />} />

        {/* Fallback Catch-all Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
