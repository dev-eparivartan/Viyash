import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import AboutUs from './pages/AboutUs/AboutUs'
import Contact from './pages/Contact/Contact'
import ApiCdmo from './pages/OurBusiness/ApiCdmo/ApiCdmo'
import HumanHealth from './pages/OurBusiness/HumanHealth/HumanHealth'
import AnimalHealth from './pages/OurBusiness/AnimalHealth/AnimalHealth'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import './App.css'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/our-business/api-cdmo" element={<ApiCdmo />} />
        <Route path="/our-business/human-health" element={<HumanHealth />} />
        <Route path="/our-business/animal-health" element={<AnimalHealth />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
