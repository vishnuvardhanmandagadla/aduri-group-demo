import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiMenu, FiX, FiMapPin, FiPhone, FiMail, FiChevronRight,
  FiStar, FiArrowRight, FiArrowUp, FiHome, FiUsers, FiAward,
  FiTrendingUp, FiShield, FiDownload, FiPlay, FiHeart,
  FiEye, FiCheckCircle, FiChevronLeft
} from 'react-icons/fi'
import {
  FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube,
  FaHandshake, FaBuilding, FaTree, FaShieldAlt, FaRegBuilding, FaQuoteLeft
} from 'react-icons/fa'
import { HiLocationMarker, HiBadgeCheck } from 'react-icons/hi'

// Premium HD Images
const images = {
  hero: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80',
  hero2: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
  hero3: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  about: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1973&q=80',
  about2: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1996&q=80',
  office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
  team: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  properties: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=2084&q=80',
    'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
  ],
  gallery: [
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?ixlib=rb-4.0.3&auto=format&fit=crop&w=2067&q=80',
    'https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.0.3&auto=format&fit=crop&w=2067&q=80',
    'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80'
  ],
  landscape: [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2232&q=80',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2148&q=80'
  ]
}

// Smooth scroll
const scrollToSection = (e, href) => {
  e.preventDefault()
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// Floating Buttons
function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col gap-3">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl shadow-lg shadow-emerald-600/30 flex items-center justify-center transition-all touch-manipulation"
            aria-label="Back to top"
          >
            <FiArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        href="https://wa.me/919876543210?text=Hi, I'm interested in your properties"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-2xl shadow-lg shadow-green-500/30 flex items-center justify-center touch-manipulation"
        aria-label="Contact on WhatsApp"
      >
        <FaWhatsapp size={28} />
      </motion.a>
    </div>
  )
}

// Premium Navbar with curved edges
function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Properties', href: '#properties' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-black/5 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-serif text-2xl font-bold shadow-lg transition-all ${
                scrolled ? 'bg-gradient-to-br from-emerald-500 to-emerald-700 text-white' : 'bg-white text-emerald-700'
              }`}>
                A
              </div>
              <div>
                <span className={`text-xl font-display font-bold transition-colors ${
                  scrolled ? 'text-gray-900' : 'text-white'
                }`}>
                  Aduri Group
                </span>
                <p className={`text-[10px] uppercase tracking-widest transition-colors font-accent ${
                  scrolled ? 'text-gray-500' : 'text-white/70'
                }`}>
                  Premium Investments
                </p>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`font-medium transition-colors relative group ${
                    scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-full ${
                    scrolled ? 'bg-emerald-600' : 'bg-white'
                  }`}></span>
                </a>
              ))}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-emerald-600/30 transition-all"
              >
                Book Visit
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden w-12 h-12 rounded-xl flex items-center justify-center transition-all touch-manipulation ${
                scrolled ? 'text-gray-900 bg-gray-100' : 'text-white bg-white/10'
              }`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menu"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-white rounded-l-3xl shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <span className="text-xl font-display font-bold text-gray-900">Menu</span>
                  <button
                    className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900 touch-manipulation"
                    onClick={() => setIsOpen(false)}
                  >
                    <FiX size={20} />
                  </button>
                </div>
                <div className="flex-1 py-6 overflow-y-auto">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between px-6 py-4 text-lg font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-2xl mx-3 transition-all touch-manipulation font-body"
                      onClick={(e) => {
                        scrollToSection(e, link.href)
                        setIsOpen(false)
                      }}
                    >
                      {link.name}
                      <FiChevronRight size={20} className="text-gray-400" />
                    </motion.a>
                  ))}
                </div>
                <div className="p-6 border-t border-gray-100 space-y-3">
                  <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-700 text-white py-4 rounded-2xl font-semibold shadow-lg transition-all touch-manipulation">
                    Book Site Visit
                  </button>
                  <a href="tel:+919876543210" className="flex items-center justify-center gap-2 w-full py-4 text-gray-700 font-medium rounded-2xl border-2 border-gray-200 hover:border-emerald-500 transition-all">
                    <FiPhone size={18} />
                    +91 98765 43210
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// Premium Hero with curved elements
function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const heroImages = [images.hero, images.hero2, images.hero3]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {heroImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{
              opacity: currentSlide === index ? 1 : 0,
              scale: currentSlide === index ? 1 : 1.1
            }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img src={img} alt="" className="w-full h-full object-cover" loading={index === 0 ? 'eager' : 'lazy'} />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm font-medium border border-white/20 mb-6"
          >
            <HiBadgeCheck className="text-emerald-400" size={18} />
            RERA Approved Projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-premium-title text-white leading-tight mb-6"
          >
            Invest in Your
            <span className="block gradient-text-land">Dream Land</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-premium-body text-white/90 leading-relaxed mb-10 max-w-lg font-body"
          >
            Discover premium land investment opportunities across India's
            fastest-growing cities. Trusted by <span className="font-semibold text-white">1000+ families</span> for over <span className="font-semibold text-white">15 years</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all touch-manipulation"
            >
              Explore Properties <FiArrowRight />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all touch-manipulation"
            >
              <FiPlay size={18} /> Watch Video
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-12 grid grid-cols-3 gap-6"
          >
            {[
              { number: '15+', label: 'Years', gradient: 'gradient-text-emerald' },
              { number: '1000+', label: 'Families', gradient: 'gradient-text-gold' },
              { number: '500+', label: 'Properties', gradient: 'gradient-text-ocean' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className={`text-2xl sm:text-3xl font-display font-bold mb-1 ${stat.gradient}`}>{stat.number}</p>
                <p className="text-white/70 text-sm font-accent">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-500 touch-manipulation ${
              currentSlide === index ? 'bg-emerald-400 w-8' : 'bg-white/40 w-2 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

// Trust Section
function TrustSection() {
  const partners = ['HDFC Bank', 'SBI', 'ICICI Bank', 'Axis Bank', 'LIC Housing', 'Bajaj Finance']

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <FaShieldAlt className="text-emerald-600" size={24} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 font-display">100% RERA Compliant</p>
              <p className="text-sm text-gray-500 font-body">All projects legally verified</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.map((bank) => (
              <span key={bank} className="bg-white px-4 py-2.5 rounded-xl text-gray-600 text-sm font-medium shadow-sm border border-gray-100 font-accent">
                {bank}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// About Section
function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src={images.about} alt="Luxury Property" className="w-full h-40 sm:h-52 object-cover rounded-3xl shadow-lg" loading="lazy" />
                <img src={images.office} alt="Our Office" className="w-full h-52 sm:h-72 object-cover rounded-3xl shadow-lg" loading="lazy" />
              </div>
              <div className="space-y-4 pt-8">
                <img src={images.about2} alt="Property Development" className="w-full h-52 sm:h-72 object-cover rounded-3xl shadow-lg" loading="lazy" />
                <img src={images.team} alt="Our Team" className="w-full h-40 sm:h-52 object-cover rounded-3xl shadow-lg" loading="lazy" />
              </div>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 right-4 sm:right-8 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-emerald-600/30"
            >
              <p className="text-3xl sm:text-4xl font-display font-bold">15+</p>
              <p className="text-emerald-100 text-sm mt-1 font-accent">Years of Trust</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="property-badge mb-4">About Us</span>
            <h2 className="text-premium-subtitle text-gray-900 leading-tight mb-6">
              Building Trust,
              <span className="block gradient-text-investment">Creating Wealth</span>
            </h2>
            <div className="space-y-4 text-premium-body mb-8">
              <p>
                Since <span className="font-semibold gradient-text-primary">2009</span>, Aduri Group has been the preferred choice for discerning investors
                seeking premium land opportunities across South India.
              </p>
              <p>
                Every property we offer undergoes rigorous verification, ensuring clear titles,
                <span className="font-semibold text-emerald-700"> RERA compliance</span>, and strategic locations with high appreciation potential.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: FiShield, label: 'RERA Approved' },
                { icon: FiCheckCircle, label: 'Clear Titles' },
                { icon: FiTrendingUp, label: 'High Returns' },
                { icon: FaHandshake, label: 'Transparent' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <item.icon className="text-emerald-600" size={18} />
                  </div>
                  <span className="text-gray-700 font-medium text-sm font-body">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-emerald-500 to-emerald-700 text-white px-6 py-4 rounded-2xl font-semibold shadow-lg flex items-center justify-center gap-2 transition-all touch-manipulation"
              >
                <FiDownload size={18} /> Download Brochure
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border-2 border-gray-200 text-gray-700 hover:border-emerald-500 hover:text-emerald-600 px-6 py-4 rounded-2xl font-semibold transition-all touch-manipulation"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Properties Section
function Properties() {
  const properties = [
    { image: images.properties[0], title: 'Green Valley Estate', location: 'Shamshabad, Hyderabad', price: '45 Lakhs', size: '200 Sq. Yards', type: 'Residential', featured: true },
    { image: images.properties[1], title: 'Sunrise Farm Lands', location: 'Vizag, Andhra Pradesh', price: '25 Lakhs', size: '1 Acre', type: 'Agricultural', featured: false },
    { image: images.properties[2], title: 'Royal Gardens', location: 'Whitefield, Bangalore', price: '85 Lakhs', size: '300 Sq. Yards', type: 'Villa Plot', featured: true },
    { image: images.properties[3], title: 'Lake View Heights', location: 'OMR, Chennai', price: '55 Lakhs', size: '250 Sq. Yards', type: 'Residential', featured: false },
    { image: images.properties[4], title: 'Fortune Meadows', location: 'Hinjewadi, Pune', price: '65 Lakhs', size: '180 Sq. Yards', type: 'Commercial', featured: true },
    { image: images.properties[5], title: 'Palm Paradise', location: 'Kovalam, Kerala', price: '95 Lakhs', size: '400 Sq. Yards', type: 'Beach Plot', featured: false }
  ]

  return (
    <section id="properties" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="property-badge mb-4">Featured</span>
          <h2 className="text-premium-subtitle text-gray-900">
            <span className="gradient-text-luxury">Premium Properties</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                {property.featured && (
                  <span className="absolute top-4 left-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
                    Featured
                  </span>
                )}
                <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-xs font-semibold">
                  {property.type}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <button className="flex-1 bg-white text-gray-900 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-500 hover:text-white transition-colors touch-manipulation">
                    View Details
                  </button>
                  <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors touch-manipulation">
                    <FiHeart size={16} />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-gray-900 mb-2">{property.title}</h3>
                <p className="flex items-center gap-1.5 text-gray-500 text-sm mb-4 font-body">
                  <HiLocationMarker className="text-emerald-500" size={16} />
                  {property.location}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <p className="price-tag">₹{property.price}</p>
                  <div className="text-right">
                    <p className="text-gray-400 text-xs font-accent">Plot Size</p>
                    <p className="text-gray-800 font-semibold text-sm font-display">{property.size}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-2xl font-semibold inline-flex items-center gap-2 shadow-xl transition-all touch-manipulation"
          >
            View All Properties <FiArrowRight />
          </motion.button>
        </div>
      </div>
    </section>
  )
}

// Gallery Section
function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="property-badge mb-4">Portfolio</span>
          <h2 className="text-premium-subtitle text-gray-900">
            <span className="gradient-text-primary">Project Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {images.gallery.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`relative overflow-hidden cursor-pointer group rounded-2xl sm:rounded-3xl ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img}
                alt={`Project ${index + 1}`}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  index === 0 ? 'h-52 sm:h-64 md:h-full' : 'h-32 sm:h-40 md:h-48'
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-emerald-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-14 h-14 bg-white/90 rounded-2xl flex items-center justify-center">
                  <FiEye className="text-emerald-600" size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-2xl flex items-center justify-center text-white transition-colors touch-manipulation">
              <FiX size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Gallery"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

// Testimonials
function Testimonials() {
  const testimonials = [
    { name: 'Rajesh Kumar', role: 'Business Owner', location: 'Hyderabad', image: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'Investing with Aduri Group was the best decision I made. The property appreciation exceeded my expectations.' },
    { name: 'Priya Sharma', role: 'IT Professional', location: 'Bangalore', image: 'https://randomuser.me/api/portraits/women/44.jpg', text: 'Exceptional transparency and professionalism. The team guided me through every step. Highly recommended!' },
    { name: 'Dr. Venkat Reddy', role: 'Cardiologist', location: 'Chennai', image: 'https://randomuser.me/api/portraits/men/52.jpg', text: 'I have invested in 3 properties with Aduri Group. Their RERA compliance gives me complete peace of mind.' }
  ]

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-gradient-to-br from-emerald-800 to-emerald-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-white/10 text-emerald-200 px-4 py-2 rounded-full text-sm font-semibold mb-4 font-accent">Testimonials</span>
          <h2 className="text-premium-subtitle text-white">
            <span className="gradient-text-gold">Client Stories</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-xl"
            >
              <FaQuoteLeft className="text-emerald-200 mb-4" size={28} />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="text-amber-400 fill-amber-400" size={16} />
                ))}
              </div>
              <p className="text-premium-body mb-6 font-body">{testimonial.text}</p>
              <div className="flex items-center gap-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-2xl object-cover" loading="lazy" />
                <div>
                  <h4 className="font-semibold text-gray-900 font-display">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm font-accent">{testimonial.role}, {testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-r from-emerald-500 to-emerald-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src={images.landscape[0]} alt="" className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-premium-subtitle text-white leading-tight mb-6">
            Ready to Invest in Your <span className="gradient-text-gold">Future</span>?
          </h2>
          <p className="text-premium-body text-emerald-100 mb-10 max-w-2xl mx-auto font-body">
            Schedule a complimentary consultation with our experts and discover
            the perfect property for your investment goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white text-emerald-700 px-8 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all touch-manipulation"
            >
              Schedule a Visit
            </motion.button>
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all touch-manipulation"
            >
              <FiPhone size={18} /> +91 98765 43210
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="property-badge mb-4">Contact</span>
            <h2 className="text-premium-subtitle text-gray-900 leading-tight mb-6">
              Get in <span className="gradient-text-primary">Touch</span>
            </h2>
            <p className="text-premium-body mb-10 font-body">
              Have questions about our properties? Our team is here to help
              you make informed investment decisions.
            </p>

            <div className="space-y-6">
              {[
                { icon: FiMapPin, title: 'Visit Us', lines: ['123 Business District, Hitech City', 'Hyderabad, Telangana 500081'] },
                { icon: FiPhone, title: 'Call Us', lines: ['+91 98765 43210', '+91 87654 32109'] },
                { icon: FiMail, title: 'Email Us', lines: ['info@adurigroup.com', 'sales@adurigroup.com'] }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-emerald-600" size={22} />
                  </div>
                  <div>
                  <h4 className="font-semibold text-gray-900 mb-1 font-display">{item.title}</h4>
                  {item.lines.map((line, j) => <p key={j} className="text-gray-600 font-body">{line}</p>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-10">
              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-white shadow-md hover:bg-emerald-500 rounded-2xl flex items-center justify-center text-gray-500 hover:text-white transition-all touch-manipulation">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl">
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-8">
                <span className="gradient-text-primary">Send a Message</span>
              </h3>
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input type="text" placeholder="Full Name" className="input-premium font-body" />
                  <input type="tel" placeholder="Phone Number" className="input-premium font-body" />
                </div>
                <input type="email" placeholder="Email Address" className="input-premium font-body" />
                <select className="input-premium font-body text-gray-700">
                  <option value="">Select Interest</option>
                  <option>Residential Plot</option>
                  <option>Agricultural Land</option>
                  <option>Commercial Property</option>
                  <option>Villa Plot</option>
                </select>
                <textarea rows="4" placeholder="Your Message" className="input-premium font-body resize-none"></textarea>
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-emerald-700 text-white py-4 rounded-2xl font-semibold shadow-lg shadow-emerald-600/30 transition-all touch-manipulation"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl flex items-center justify-center font-display text-2xl font-bold text-white">A</div>
              <div>
                <span className="text-xl font-display font-bold text-white">Aduri Group</span>
                <p className="text-xs text-gray-400 font-accent">Premium Investments</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-body">
              Your trusted partner in premium land investments since <span className="text-white font-semibold">2009</span>.
            </p>
            <div className="flex gap-2">
              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-800 hover:bg-emerald-600 rounded-xl flex items-center justify-center transition-colors touch-manipulation">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6 font-display">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Properties', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm font-body">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 font-display">Properties</h4>
            <ul className="space-y-3">
              {['Residential Plots', 'Agricultural Land', 'Commercial Plots', 'Villa Projects'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm font-body">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold mb-6 font-display">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4 font-body">Subscribe for exclusive updates.</p>
            <div className="space-y-3">
              <input type="email" placeholder="Your email" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:border-emerald-500 outline-none text-sm transition-colors" />
              <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-700 py-3 rounded-xl font-semibold text-sm transition-colors touch-manipulation">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-body">© 2024 Aduri Group. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-500 font-body">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main App
function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustSection />
      <About />
      <Properties />
      <Gallery />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App
