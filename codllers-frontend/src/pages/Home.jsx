// src/pages/Home.jsx

import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'

// Components
import Hero from '../components/Hero'
import FileExplorer from '../components/FileExplorer'
import ContributionGraph from '../components/ContributionGraph'

import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Perks from '../components/Perks'
import BenefitsSection from '../components/BenefitsSection'
import PageWrapper from '../components/PageWrapper'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const Home = () => {
  const location = useLocation()

  React.useEffect(() => {
    // If navigation included a scroll target in state, scroll to it
    if (location.state && location.state.scrollTo) {
      const id = location.state.scrollTo
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        // remove state so repeated navigations don't re-scroll
        try {
          window.history.replaceState({}, '')
        } catch (e) {}
      }, 80)
    }
  }, [location])

  return (
    <PageWrapper>
      <Navbar /> {/* Ensure Navbar is present if removed from Layout or for safety */}
      
      {/* PHASE 2: Interactive Hero */}
      <Hero />
      <div className="perks-continue">
        <Link to="/about" className="continue-btn" aria-label="Continue to About page">
          <span>Continue</span>
          <motion.svg className="continue-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" initial={{ x: 0 }} whileHover={{ x: 6 }} transition={{ type: 'spring', stiffness: 300 }}><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></motion.svg>
        </Link>
      </div>
      <FAQ />
      <CTA />
    </PageWrapper>
  )
}

export default Home