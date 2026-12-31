<<<<<<< HEAD
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
=======
import { useEffect, useLayoutEffect, useState } from 'react'
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
import './App.css'

const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'About Us', href: '#about', hasMenu: true },
  { label: 'Businesses', href: '#businesses', hasMenu: true },
  { label: 'Capabilities', href: '#capabilities', hasMenu: true },
  { label: 'Innovation', href: '#innovation', hasMenu: true },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
]

const businesses = [
  {
    name: 'Aluminium Castings',
    image: '/rockman-casting.png',
    imageClass: 'business-casting',
    href: 'https://www.rockman.in/aluminium-die-casting/',
    alt: 'Automotive aluminium casting',
  },
  {
    name: 'Alloy Wheels',
    image: '/rockman-wheels.jpg',
    href: 'https://www.rockman.in/alloy-wheels/',
    alt: 'Automotive alloy wheels',
  },
  {
    name: 'Auto Chains',
    image: '/rockman-chain.jpg',
    href: 'https://www.rockman.in/auto-chain-division/',
    alt: 'Automotive chain components',
  },
  {
    name: 'Carbon Composites',
    image: '/rockman-carbon.jpg',
    href: 'https://www.rockman.in/carbon-composites/',
    alt: 'Carbon composite components',
  },
  {
    name: 'Industrial Chains',
    image: '/rockman-industrial-chain.png',
    imageClass: 'business-industrial',
    href: 'https://www.rockman.in/industrial-chain-division/',
    alt: 'Industrial chain components',
  },
]

<<<<<<< HEAD
const clients = [
  { name: 'Hero', image: 'https://www.rockman.in/wp-content/uploads/2019/09/hero-logo0.png' },
  { name: 'TVS', image: 'https://www.rockman.in/wp-content/uploads/2019/08/TVS-logo.png' },
  { name: 'Revolt', image: 'https://www.rockman.in/wp-content/uploads/2019/09/revolt-logo-01.png' },
  { name: 'Ather', image: 'https://www.rockman.in/wp-content/uploads/2020/04/ather-logo.png' },
  { name: 'Royal Enfield', image: 'https://www.rockman.in/wp-content/uploads/2019/07/royal-infielld-ve.png' },
  { name: 'Hyundai', image: 'https://www.rockman.in/wp-content/uploads/2020/06/Hyundai-Logo.png' },
  { name: 'Kia', image: 'https://www.rockman.in/wp-content/uploads/2020/04/kia-logo-2.png' },
  { name: 'Tata', image: 'https://www.rockman.in/wp-content/uploads/2019/07/tata-v2.png' },
  { name: 'Standard', image: 'https://www.rockman.in/wp-content/uploads/2019/07/Stanad-v2.png' },
  { name: 'Nemak', image: 'https://www.rockman.in/wp-content/uploads/2019/07/nemak-v2.png' },
  { name: 'Mando', image: 'https://www.rockman.in/wp-content/uploads/2019/07/mando-v2.png' },
  { name: 'Mahindra', image: 'https://www.rockman.in/wp-content/uploads/2019/07/mahindra-v2.png' },
  { name: 'Magna', image: 'https://www.rockman.in/wp-content/uploads/2019/07/magna-v2.png' },
  { name: 'Hanon', image: 'https://www.rockman.in/wp-content/uploads/2019/09/hanon-logo-01.png' },
  { name: 'Honda', image: 'https://www.rockman.in/wp-content/uploads/2019/07/honda-v2.png' },
  { name: 'Getrag', image: 'https://www.rockman.in/wp-content/uploads/2019/07/getrag-v2.png' },
  { name: 'Ford', image: 'https://www.rockman.in/wp-content/uploads/2019/07/Ford-v2.png' },
  { name: 'Denso', image: 'https://www.rockman.in/wp-content/uploads/2019/07/Denso-v2.png' },
  { name: 'Continental', image: 'https://www.rockman.in/wp-content/uploads/2019/07/Continen-v2.png' },
  { name: 'Bosch', image: 'https://www.rockman.in/wp-content/uploads/2019/07/bosch-v2.png' },
]

=======
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
const processSteps = [
  { name: 'Design & Engineering', icon: 'bulb' },
  { name: 'Tooling', icon: 'gear' },
  { name: 'Casting', icon: 'pour' },
  { name: 'Machining', icon: 'tool' },
  { name: 'Assembly', icon: 'assembly' },
  { name: 'Quality', icon: 'shield' },
]

<<<<<<< HEAD
=======
const locations = [
  { name: 'Ludhiana', x: 43, y: 22 },
  { name: 'Haridwar', x: 53, y: 28 },
  { name: 'Bawal', x: 43, y: 36 },
  { name: 'Mangli', x: 34, y: 44 },
  { name: 'Chennai', x: 58, y: 72 },
  { name: 'Tirupati', x: 57, y: 66 },
  { name: 'Halol', x: 39, y: 55 },
  { name: 'Surat', x: 34, y: 60 },
]

>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 12h14M12.5 5.5l6.5 6.5-6.5 6.5" />
    </svg>
  )
}

function FeatureIcon({ name }) {
  if (name === 'gear') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M13.5 3.5h5l1 3.1 2.4 1 2.8-1.6 3.5 3.5-1.6 2.8 1 2.4 3.1 1v5l-3.1 1-1 2.4 1.6 2.8-3.5 3.5-2.8-1.6-2.4 1-1 3.1h-5l-1-3.1-2.4-1-2.8 1.6-3.5-3.5 1.6-2.8-1-2.4-3.1-1v-5l3.1-1 1-2.4-1.6-2.8 3.5-3.5 2.8 1.6 2.4-1z" />
        <circle cx="16" cy="18" r="5" />
      </svg>
    )
  }

  if (name === 'factory' || name === 'assembly') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M4 27V14l8 5v-5l8 5V8h8v19H4Z" />
        <path d="M23 12h2M23 16h2M8 23h2m5 0h2m5 0h2" />
      </svg>
    )
  }

  if (name === 'diamond') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="m5 12 5-7h12l5 7-11 15L5 12Z" />
        <path d="m5 12 11 1 11-1M10 5l6 8 6-8m-6 8v14" />
      </svg>
    )
  }

  if (name === 'leaf') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M27 5C16 5 7 8 6 18c-.5 5 3 8 7 7 9-1 12-10 14-20Z" />
        <path d="M5 28c4-7 9-11 17-16" />
      </svg>
    )
  }

  if (name === 'bulb') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M10 13a6 6 0 1 1 12 0c0 3-2 4-3 6h-6c-1-2-3-3-3-6Zm3 10h6m-5 3h4" />
        <path d="M16 3V1m10 5 2-2M6 6 4 4m24 10h2M2 14h2" />
      </svg>
    )
  }

  if (name === 'pour') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M7 6h17v7H7zM10 13v5h11v-5M8 18l3 4h9l3-4m-11 4v5m7-5v5" />
        <path d="M24 7h3v7h-3M5 27h22" />
      </svg>
    )
  }

  if (name === 'tool') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M20 5a8 8 0 0 0-9 10L4 22l6 6 7-7a8 8 0 0 0 10-9l-5 5-5-1-1-5 4-6Z" />
        <circle cx="7" cy="23" r="1" />
      </svg>
    )
  }

  if (name === 'shield') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3 27 7v8c0 7-5 11-11 14C10 26 5 22 5 15V7l11-4Z" />
        <path d="m11 16 3.5 3.5L21 12" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 26h24M7 26V9h18v17M11 14h3m4 0h3m-10 5h3m4 0h3" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
<<<<<<< HEAD
  const clienteleTrack = useRef(null)
=======
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 24)

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]').setAttribute('content', darkMode ? '#10171e' : '#ffffff')
  }, [darkMode])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className={`site-header${hasScrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Rockman home" onClick={closeMenu}>
            <img src="/rockman-logo.svg" alt="Rockman" />
          </a>

          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`main-nav${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={closeMenu}>
                {item.label}
                {item.hasMenu && <span className="nav-caret" aria-hidden="true">⌄</span>}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={darkMode}
              onClick={() => setDarkMode((enabled) => !enabled)}
            >
              {darkMode ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.2 15.2A8.3 8.3 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" />
                </svg>
              )}
            </button>
            <button
              className="search-toggle"
              type="button"
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
            </button>
            <a className="enquire-button" href="#contact" onClick={closeMenu}>Enquire Now</a>
          </div>
        </div>

        {searchOpen && (
          <form className="search-panel" action="https://www.rockman.in/" method="get">
            <label htmlFor="site-search">Search Rockman</label>
            <input id="site-search" name="s" type="search" placeholder="What are you looking for?" />
            <button type="submit" aria-label="Submit search"><ArrowIcon /></button>
          </form>
        )}
      </header>

      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="/rockman-machining.jpg"
            alt="Brightly lit machining floor inside a Rockman manufacturing facility"
            fetchPriority="high"
          />
          <div className="hero-overlay" />
          <div className="hero-copy page-width">
            <p className="hero-overline">Engineering · Manufacturing · Innovation</p>
            <h1 id="hero-title">Engineering precision.<br />Enabling mobility.</h1>
            <p className="hero-description">
              A leading manufacturer of automotive components<br className="desktop-break" />
              with advanced engineering capabilities.
            </p>
            <div className="hero-actions">
              <a className="button button-orange" href="#businesses">
                Explore Our Businesses <ArrowIcon />
              </a>
              <a className="button button-light-outline" href="#about">About Rockman</a>
            </div>
          </div>
<<<<<<< HEAD
=======
          <a className="scroll-cue" href="#highlights">
            <span className="scroll-mouse"><span /></span>
            <span>Scroll to discover</span>
          </a>
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
          <div className="hero-slide-mark" aria-label="Single static homepage hero">01 / 01</div>
        </section>

        <section className="highlights" id="highlights" aria-label="Rockman at a glance">
          <div className="page-width highlight-grid">
            <div className="highlight-item">
              <FeatureIcon name="gear" />
              <p><strong>60+</strong><span>Years of Excellence</span></p>
            </div>
            <div className="highlight-item">
              <FeatureIcon name="factory" />
              <p><strong>Advanced</strong><span>Manufacturing</span></p>
            </div>
            <div className="highlight-item">
              <FeatureIcon name="diamond" />
              <p><strong>Commitment</strong><span>to Quality</span></p>
            </div>
            <div className="highlight-item">
              <FeatureIcon name="leaf" />
              <p><strong>Towards a</strong><span>Greener Tomorrow</span></p>
            </div>
          </div>
        </section>

        <section className="businesses-section" id="businesses">
          <div className="page-width businesses-grid">
            <div className="businesses-intro">
              <p className="eyebrow">Our Businesses</p>
              <h2>Diverse Products.<br />One Vision.</h2>
              <p>A comprehensive portfolio of automotive components for a smarter tomorrow.</p>
              <a className="small-link" href="https://www.rockman.in/">
                Explore All Businesses <ArrowIcon />
              </a>
            </div>
            <div className="business-cards">
              {businesses.map((business) => (
                <a
                  className="business-card"
                  href={business.href}
                  key={business.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    className={business.imageClass || ''}
                    src={business.image}
                    alt={business.alt}
                    loading="lazy"
                  />
                  <span className="business-shade" />
                  <span className="business-title">{business.name}</span>
                  <span className="business-arrow"><ArrowIcon /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

<<<<<<< HEAD
        <section className="clientele-section" aria-labelledby="clientele-title">
          <div className="page-width">
            <div className="clientele-header">
              <div>
                <p className="eyebrow">Our Clientele</p>
                <h2 id="clientele-title">Major Names In Automotive OEMs and Manufacturing</h2>
              </div>
              <div className="clientele-actions">
                <a className="small-link" href="https://www.rockman.in/clients/" target="_blank" rel="noreferrer">
                  View All Clients <ArrowIcon />
                </a>
                <div className="client-slider-controls" aria-label="Client logos slider controls">
                  <button
                    type="button"
                    aria-label="Scroll client logos left"
                    onClick={() => clienteleTrack.current?.scrollBy({ left: -260, behavior: 'smooth' })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Scroll client logos right"
                    onClick={() => clienteleTrack.current?.scrollBy({ left: 260, behavior: 'smooth' })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="client-logo-track" ref={clienteleTrack} tabIndex={0} aria-label="Client logos">
              {clients.map((client) => (
                <div className="client-logo-slide" key={client.name}>
                  <img src={client.image} alt={client.name} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

=======
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
        <section className="process-section" id="capabilities">
          <div className="page-width">
            <p className="eyebrow">Our Manufacturing Process</p>
            <h2>From engineering to finished component</h2>
            <div className="process-flow">
              {processSteps.map((step, index) => (
                <div className="process-step-wrap" key={step.name}>
                  <div className="process-step">
                    <span className="process-icon"><FeatureIcon name={step.icon} /></span>
                    <span>{step.name}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <span className="process-arrow" aria-hidden="true">⟶</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="manufacturing-section">
          <img
            src="/rockman-diecasting-hero.jpg"
            alt="Die-casting production line inside a Rockman facility"
            loading="lazy"
          />
          <div className="manufacturing-panel">
            <div className="manufacturing-copy">
              <p className="eyebrow">Manufacturing Excellence</p>
              <h2>Manufacturing built<br />around precision.</h2>
              <p>State-of-the-art facilities, advanced automation and a relentless focus on quality.</p>
              <a className="button button-dark-outline" href="https://www.rockman.in/aluminium-die-casting/">
                Discover Our Capabilities <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="feature-tiles page-width">
          <article className="footprint-tile" id="about">
            <div className="tile-copy">
              <p className="eyebrow">Our Presence</p>
              <h2>Our Manufacturing<br />Footprint</h2>
              <p>A strong and reliable manufacturing network across India.</p>
              <a className="button button-outline" href="https://www.rockman.in/rockman-industries/">
                Explore Locations <ArrowIcon />
              </a>
            </div>
<<<<<<< HEAD
            <div className="india-map">
              <img
                className="india-map-image"
                src="/india-map.png"
                alt="Map of India with city location badges"
              />
=======
            <div className="india-map" role="img" aria-label="Rockman manufacturing network in India">
              <svg viewBox="0 0 210 190" aria-hidden="true">
                <path className="india-shape" d="m77 8 17 9 10-4 9 9 16-2 9 10 16 4 5 13 12 9-6 12 7 13-9 11-2 16-12 8-7 18-11 8-5 16-10 11-8 20-10-12-5-17-12-12-8-19-14-12-3-16-13-11 7-14-3-14 12-8 4-12 14-3 7-12Z" />
                <path className="map-detail" d="m70 42 46 2m-56 25 58 2m-43 22 45 4m-35 22 35 4m-25 21 24 5" />
                {locations.map((location) => (
                  <circle
                    className="map-marker"
                    key={location.name}
                    cx={location.x * 2.1}
                    cy={location.y * 1.9}
                    r="3.3"
                  />
                ))}
              </svg>
              <span className="plant-count">9 Plants</span>
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
            </div>
          </article>

          <article className="innovation-tile" id="innovation">
            <img src="/rockman-environment.jpg" alt="Community environmental initiative" loading="lazy" />
            <div className="innovation-shade" />
            <div className="innovation-copy" id="sustainability">
              <p className="eyebrow">Innovation & Sustainability</p>
              <h2>Innovation and<br />responsible manufacturing.</h2>
              <p>Building a sustainable future through advanced technology and greener practices.</p>
              <a className="button button-light-outline" href="https://www.rockman.in/csr/">
                Our Commitment <ArrowIcon />
              </a>
            </div>
          </article>
        </section>

        <section className="updates-section page-width">
          <article className="update-card news-card">
            <div className="update-copy">
              <p className="eyebrow">Latest News</p>
              <h3>Engineering the Next Generation of Mobility</h3>
              <p>Discover how Rockman is shaping smarter, more sustainable mobility solutions.</p>
              <a className="small-link" href="https://www.rockman.in/blog/">
                Read More <ArrowIcon />
              </a>
            </div>
            <img src="/rockman-machining.jpg" alt="Rockman manufacturing showcase" loading="lazy" />
          </article>

          <article className="update-card careers-card" id="careers">
            <div className="update-copy">
              <p className="eyebrow">Careers</p>
              <h3>Build the Future with Rockman</h3>
              <p>Join our team and be a part of our growth journey.</p>
              <a className="small-link" href="https://www.rockman.in/career/">
                View Opportunities <ArrowIcon />
              </a>
            </div>
            <img src="/rockman-people.jpg" alt="Rockman team members" loading="lazy" />
          </article>

<<<<<<< HEAD
          <article className="next-card accreditation-card">
            <img
              src="https://www.rockman.in/wp-content/uploads/2019/09/awards-graphics-homepage-1.png"
              alt="Rockman manufacturing accreditations"
              loading="lazy"
            />
            <div className="next-shade" />
            <div className="next-copy accreditation-copy">
              <p className="eyebrow">Accreditations</p>
              <h3>By Globally Recognised Institutions</h3>
            <p>Recognised for quality systems and manufacturing excellence.</p>
              <a className="button button-orange" href="https://www.rockman.in/aluminium-die-casting/" target="_blank" rel="noreferrer">
                Our Casting Expertise <ArrowIcon />
=======
          <article className="next-card" id="contact">
            <img src="/rockman-wheels.jpg" alt="Alloy wheel component" loading="lazy" />
            <div className="next-shade" />
            <div className="next-copy">
              <h3>Let's Engineer<br />What's Next.</h3>
              <a className="button button-orange" href="mailto:corporate@rockman.in">
                Contact Us <ArrowIcon />
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
              </a>
            </div>
          </article>
        </section>
<<<<<<< HEAD

        <section className="closing-section" aria-label="Contact Rockman">
          <div className="page-width closing-tiles">
            <article className="closing-presence">
              <div className="tile-copy">
                <p className="eyebrow">Rockman Leadership</p>
                <h2>A legacy built on trust.</h2>
                <p>Founder Chairman Dr. Brijmohan Lall Munjal championed lasting partnerships and keeping commitments.</p>
                <a className="small-link" href="https://www.rockman.in/rockman-industries/#management" target="_blank" rel="noreferrer">
                  Meet the Leaders <ArrowIcon />
                </a>
              </div>
              <img
                src="/rockman-leader.png"
                alt="Rockman leadership"
                loading="lazy"
              />
            </article>
            <article className="contact-panel contact-panel-support" id="contact">
              <img className="contact-support-image" src="/rockman-wheels.jpg" alt="Rockman alloy wheel" loading="lazy" />
              <div className="contact-support-shade" />
              <div className="contact-support-copy">
                <p className="eyebrow">Contact Support</p>
                <h2>Let’s Engineer<br />What’s Next.</h2>
                <div className="contact-support-actions">
                  <a className="button button-orange contact-support-button" href="mailto:corporate@rockman.in">
                    Email Support <ArrowIcon />
                  </a>
                  <a className="button button-light-outline contact-support-button" href="tel:+911244707700">
                    Call Support
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
=======
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
<<<<<<< HEAD
          <div className="footer-main">
            <div className="footer-brand-column">
              <a className="footer-brand" href="#home" aria-label="Rockman home">
                <img src="/rockman-logo.svg" alt="Rockman" />
              </a>
              <p>Engineering precision. Enabling mobility.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              <div className="footer-nav-links">
                {navigation.map((item) => (
                  <a href={item.href} key={item.label}>{item.label}</a>
                ))}
              </div>
            </nav>
            <div className="footer-socials" aria-label="Social links">
              <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.35" cy="6.65" r="0.9" className="social-dot" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/rockman-industries-ltd./" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 9.5v8M6.5 6.5v.1M10.5 17.5v-4.8c0-2.1 1.25-3.2 3-3.2s3 1.1 3 3.2v4.8M10.5 9.5v8" />
                </svg>
              </a>
              <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 20v-7h2.4l.36-2.8h-2.76V8.35c0-.81.23-1.36 1.42-1.36h1.52V4.48A20.3 20.3 0 0 0 14.28 4c-2.2 0-3.7 1.34-3.7 3.8v2.4H8.16v2.8h2.42v7" />
                </svg>
              </a>
              <a href="https://x.com/" aria-label="X" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 4l14 16M19 4L5 20" />
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <small>© {currentYear} Rockman Industries Limited. All rights reserved.</small>
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <span aria-hidden="true">/</span>
              <a href="#terms">Terms &amp; Conditions</a>
            </div>
            <div className="siteCredit" aria-label="Website credits">
              <a
                href="https://fabulousmedia.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FabulousMedia"
                className="creditLogo"
              >
                <img
                  src="https://fabulousmedia.in/sitecredit/images/fabulousmedia.png"
                  alt="FabulousMedia"
                  width="24"
                  height="24"
                  loading="lazy"
                />
              </a>
              <span className="creditDivider" aria-hidden="true" />
              <a
                href="https://gocommercially.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GoCommercially"
                className="creditLogo creditLogo--mono"
              >
                <img
                  src="https://fabulousmedia.in/sitecredit/images/gocommercially.svg"
                  alt="GoCommercially"
                  width="24"
                  height="24"
                  loading="lazy"
                />
              </a>
            </div>
=======
          <a className="footer-brand" href="#home" aria-label="Rockman home">
            <img src="/rockman-logo.svg" alt="Rockman" />
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a href={item.href} key={item.label}>{item.label}</a>
            ))}
          </nav>
          <div className="footer-socials" aria-label="Social links">
            <a href="https://www.linkedin.com/company/rockman-industries-ltd./" aria-label="LinkedIn">in</a>
            <a href="https://www.youtube.com/channel/UC25hpN4QVpveyc-Tw1TEo5Q" aria-label="YouTube">▶</a>
          </div>
          <small>© {currentYear} Rockman Industries Limited. All rights reserved.</small>
          <div className="siteCredit on-dark" aria-label="Website credits">
            <a
              href="https://fabulousmedia.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FabulousMedia"
              className="creditLogo"
            >
              <img
                src="https://fabulousmedia.in/sitecredit/images/fabulousmedia.png"
                alt="FabulousMedia"
                width="24"
                height="24"
                loading="lazy"
              />
            </a>
            <span className="creditDivider" aria-hidden="true" />
            <a
              href="https://gocommercially.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GoCommercially"
              className="creditLogo creditLogo--mono"
            >
              <img
                src="https://fabulousmedia.in/sitecredit/images/gocommercially.svg"
                alt="GoCommercially"
                width="24"
                height="24"
                loading="lazy"
              />
            </a>
>>>>>>> 99ec6ee777ac115b1697d3b9691d30ee2743895a
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
