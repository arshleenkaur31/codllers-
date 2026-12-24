import React, { useRef, useState, useLayoutEffect, useEffect } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/Logo codllers.svg'
import { motion, AnimatePresence } from 'framer-motion'
import "../App.css"

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/benefits', label: 'Benefits' },
  { to: '/perks', label: 'Perks' },
  { to: '/events', label: 'Events' },
  { to: '/partners', label: 'Partners' },
  { to: '#faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const Navbar = () => {
  const containerRef = useRef(null)
  const linkRefs = useRef([])
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    // find active index
    const pathname = location.pathname.endsWith('/') && location.pathname !== '/' 
      ? location.pathname.slice(0, -1) 
      : location.pathname
    let idx = navItems.findIndex((n) => n.to === pathname)
    
    // Handle FAQ special case (if hash is #faq or state tells us to scroll there)
    if (location.hash === '#faq' || location.state?.scrollTo === 'faq') {
       idx = navItems.findIndex(n => n.label === 'FAQ')
    }

    const activeIndex = idx === -1 ? 0 : idx
    const el = linkRefs.current[activeIndex]
    const containerRect = containerRef.current?.getBoundingClientRect()
    if (el && containerRect) {
      const rect = el.getBoundingClientRect()
      setIndicator({ left: rect.left - containerRect.left, width: rect.width })
    }
  }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on navigation
  useEffect(() => {
    setOpen(false)
  }, [location])

  // close on escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleFAQClick = (e) => {
    e.preventDefault()
    const id = 'faq'
    if (location.pathname === '/') {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // Update URL hash without jumping
      window.history.pushState(null, '', '#faq')
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        
        {/* --- DESKTOP VIEW --- */}
        <div className="desktop-navbar">
          <div className="navbar-logo">
            <NavLink to="/">
              <img src={logo} alt="Codllers Logo" />
              <h1>CODLLERS</h1>
            </NavLink>
          </div>
          
          <div className="navbar-links desktop-links" ref={containerRef}>
            {navItems.map((item, i) => {
              if (item.label === 'FAQ') {
                return (
                  <a
                    key={item.label}
                    href="#faq"
                    className={`navlink ${location.hash === '#faq' ? 'active' : ''}`}
                    ref={(el) => (linkRefs.current[i] = el)}
                    onClick={handleFAQClick}
                    style={{ textDecoration: 'none', cursor: 'pointer' }}
                  >
                    {item.label}
                  </a>
                )
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  ref={(el) => (linkRefs.current[i] = el)}
                  className={({ isActive }) => (isActive ? 'navlink active' : 'navlink')}
                >
                  {item.label}
                </NavLink>
              )
            })}

            {/* Animated indicator */}
            <motion.div
              className="nav-indicator"
              animate={{ left: indicator.left, width: indicator.width }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>
        </div>

        {/* --- MOBILE VIEW --- */}
        <div className="mobile-navbar">
          <div className="navbar-logo">
            <NavLink to="/">
              <img src={logo} alt="Codllers Logo" />
              <h1>CODLLERS</h1>
            </NavLink>
          </div>

          <button
            className="mobile-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>

          <AnimatePresence>
            {open && (
              <motion.div 
                className="mobile-links-container"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {navItems.map((item, i) => {
                  if (item.label === 'FAQ') {
                    return (
                      <a
                        key={item.label}
                        href="#faq"
                        className={`navlink ${location.hash === '#faq' ? 'active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault()
                          setOpen(false)
                          handleFAQClick(e)
                        }}
                      >
                        {item.label}
                      </a>
                    )
                  }
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) => (isActive ? 'navlink active' : 'navlink')}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </nav>
  )
}

export default Navbar