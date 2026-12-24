import "./App.css";
import React from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'

// Components
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

// Sections
import Perks from './components/Perks'
import BenefitsSection from './components/BenefitsSection'

// Pages
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import BenefitsPage from './pages/BenefitsPage'
import PerksPage from './pages/PerksPage'
import EventsPage from './pages/EventsPage'
import SponsorsPage from './pages/SponsorsPage'
import PartnersPage from './pages/PartnersPage'
import { Toaster } from 'react-hot-toast'
import CodeOfConductPage from './pages/CodeOfConductPage'
import ContactPage from './pages/ContactPage'
import PageWrapper from './components/PageWrapper'
import SmoothScroll from './components/SmoothScroll'
import ScrollToTop from './components/ScrollToTop'
import Cursor from './components/Cursor'
import TerminalModal from './components/TerminalModal'
import EasterEgg from './components/EasterEgg'

function App() {
  const location = useLocation()

  return (
      <SmoothScroll>
        <ScrollToTop />
        <Cursor />
        <TerminalModal />
        <EasterEgg />
        <div className="app">
      <Navbar />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
            <Route path="/benefits" element={<PageWrapper><BenefitsPage /></PageWrapper>} />
            <Route path="/perks" element={<PageWrapper><PerksPage /></PageWrapper>} />
            <Route path="/events" element={<PageWrapper><EventsPage /></PageWrapper>} />
            <Route path="/sponsors" element={<PageWrapper><SponsorsPage /></PageWrapper>} />
            <Route path="/partners" element={<PageWrapper><PartnersPage /></PageWrapper>} />
            <Route path="/code-of-conduct" element={<PageWrapper><CodeOfConductPage /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      </div>
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#0a0a0a',
            color: '#fff',
            border: '1px solid #ff4500',
            fontFamily: 'Mokoto',
          },
          success: {
            iconTheme: {
              primary: '#ff4500',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ff0000',
              secondary: '#fff',
            },
          },
        }}
      />
    </SmoothScroll>
  )
}

export default App
