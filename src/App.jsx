import { useState } from 'react'
import { motion } from 'motion/react'
import logoHorizontal from './assets/logo-horizontal.png'
import heroMark from './assets/hero-mark.webp'
import brandSystem from './assets/brand-system.webp'
import wordmark from './assets/wordmark.png'
import belfoundryIdentity from './assets/belfoundry-identity.webp'
import txmegMockup from './assets/txmeg-mockup.webp'
import odumTransformation from './assets/odum-transformation.webp'

const FadeIn = ({ children, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.03 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollToSection = (id) => {
    const section = document.querySelector(id)

    if (!section) return

    const targetPosition = section.getBoundingClientRect().top + window.scrollY - 90
    const startPosition = window.scrollY
    const distance = targetPosition - startPosition
    const duration = 1600
    let start = null

    const animation = (currentTime) => {
      if (start === null) start = currentTime

      const timeElapsed = currentTime - start
      const progress = Math.min(timeElapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)

      window.scrollTo(0, startPosition + distance * ease)

      if (timeElapsed < duration) {
        requestAnimationFrame(animation)
      }
    }

    requestAnimationFrame(animation)
    setMenuOpen(false)
  }

  return (
    <main className="site">
      <nav className="nav">
        <a href="#" className="logo">
          <img src={logoHorizontal} alt="BelFoundry" />
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#services" onClick={(e) => {
            e.preventDefault()
            scrollToSection('#services')
          }}>Services</a>

          <a href="#work" onClick={(e) => {
            e.preventDefault()
            scrollToSection('#work')
          }}>Work</a>

          <a href="#challenge" onClick={(e) => {
            e.preventDefault()
            scrollToSection('#challenge')
          }}>July Challenge</a>

          <a href="#contact" onClick={(e) => {
            e.preventDefault()
            scrollToSection('#contact')
          }}>Contact</a>
        </div>
      </nav>

      <section className="hero">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          Brand Strategy · Visual Identity · Websites · AI Creative Systems
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
        >
          Build a brand that earns trust before the first conversation.
        </motion.h1>

        <motion.p
          className="hero-text"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: 'easeOut' }}
        >
          BelFoundry helps startups, founders, and growing businesses transform unclear positioning,
          inconsistent visuals, and scattered content into a strategic brand system built for
          credibility, distinction, and growth.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: 'easeOut' }}
        >
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#contact')
            }}
          >
            Start Your Brand Build
          </a>

          <a
            href="#challenge"
            className="btn btn-secondary"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#challenge')
            }}
          >
            View the July Challenge
          </a>
        </motion.div>

        <motion.div
          className="hero-meta"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.46, ease: 'easeOut' }}
        >
          <span>Strategy-first</span>
          <span>Premium identity systems</span>
          <span>Built for launch speed</span>
        </motion.div>
        <motion.img
          className="hero-mark"
          src={heroMark}
          alt=""
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.55, ease: 'easeOut' }}
        />
      </section>

      <section className="section problem">
        <FadeIn className="section-inner">
          <p className="section-label">The Problem</p>

          <h2>Good businesses get overlooked when their brand does not reflect their value.</h2>

          <p>
            Many talented founders, creators, and growing businesses are undervalued because their
            positioning is unclear, their visuals feel inconsistent, or they do not know where to
            start with building a brand people can trust.
          </p>

          <p>
            In a market where many businesses look and sound the same, BelFoundry helps brands move
            from being treated like commodities to becoming differentiated, trusted, and memorable.
          </p>
        </FadeIn>
      </section>

      <section className="section what">
        <FadeIn className="section-inner">
          <p className="section-label">What BelFoundry Does</p>

          <img className="what-bg-image" src={brandSystem} alt="" />

          <div className="split">
            <h2>We help brands move from unclear and inconsistent to strategic, distinctive, and trusted.</h2>

            <p>
              BelFoundry brings psychology-informed strategy, identity, websites, content, SEO-conscious
              structure, and AI-powered creative direction into one clear brand system, so your business
              looks aligned, communicates with confidence, and becomes easier to trust.
            </p>
          </div>

          <div className="pill-grid">
            <div>Clarify the brand</div>
            <div>Shape the identity</div>
            <div>Build the website</div>
            <div>Systemize content</div>
            <div>Create AI campaigns</div>
            <div>Support the launch</div>
          </div>
        </FadeIn>
      </section>

      <section className="section services" id="services">
        <FadeIn className="section-inner">
          <p className="section-label">Services</p>

          <div className="split">
            <h2>Strategic brand systems built through clarity, identity, web, content, and AI.</h2>

            <p>
              BelFoundry combines perception, positioning, design, content, SEO-conscious structure,
              and creative execution so your business stops feeling scattered and starts showing up
              with intention.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <span>01</span>
              <h3>Brand Strategy</h3>
              <p>Positioning, messaging, audience clarity, offer clarity, perception strategy, and brand direction.</p>
            </article>

            <article className="service-card">
              <span>02</span>
              <h3>Brand Identity</h3>
              <p>Logo systems, visual identity, colors, typography, and brand guidelines.</p>
            </article>

            <article className="service-card">
              <span>03</span>
              <h3>Website Design & Development</h3>
              <p>Landing pages, business websites, SEO-conscious structure, and launch-ready web experiences.</p>
            </article>

            <article className="service-card">
              <span>04</span>
              <h3>Digital Marketing & Content Systems</h3>
              <p>Social media management, content strategy, digital campaign planning, brand voice, launch content, and storytelling systems.</p>
            </article>

            <article className="service-card">
              <span>05</span>
              <h3>AI Creative Advertising</h3>
              <p>AI animation, advert concepts, campaign visuals, storytelling videos, and creative direction.</p>
            </article>

            <article className="service-card">
              <span>06</span>
              <h3>Personal Brand Development</h3>
              <p>Strategic brand systems for founders, creators, consultants, and public-facing experts.</p>
            </article>
          </div>
        </FadeIn>
      </section>

      <section className="section models">
        <FadeIn className="section-inner">
          <p className="section-label">Ways To Work</p>

          <div className="split">
            <h2>Choose the level of support your brand needs right now.</h2>

            <p>
              Whether you want the full brand build handled for you, strategic collaboration,
              or guided direction you can implement yourself, BelFoundry meets you at the right stage.
            </p>
          </div>

          <div className="model-grid">
            <article className="model-card">
              <h3>Done For You</h3>
              <p>For businesses that want BelFoundry to lead the strategy, design, website, and creative execution.</p>
            </article>

            <article className="model-card">
              <h3>Done With You</h3>
              <p>For founders who want expert direction, collaborative refinement, and strategic creative support.</p>
            </article>

            <article className="model-card">
              <h3>DIY Guidance</h3>
              <p>For early-stage builders who need clarity, structure, and a brand roadmap they can execute.</p>
            </article>
          </div>
        </FadeIn>
      </section>

      <section className="section work" id="work">
        <FadeIn className="section-inner">
          <p className="section-label">Selected Work</p>

          <div className="split">
            <h2>Brand studies built around clarity, credibility, and transformation.</h2>

            <p>
              BelFoundry’s launch portfolio brings together founder-led identity work,
              product-brand support, and website transformation projects — showing how
              strategy, design, web presence, and creative content can make a brand feel
              more trusted, polished, and valuable.
            </p>
          </div>

          <div className="work-grid">
            <article className="work-card large work-visual-card">
              <img src={belfoundryIdentity} alt="BelFoundry identity system mockup" />

              <div>
                <p>BelFoundry Identity System</p>
                <h3>A founder-led brand system shaped through strategy, identity, storytelling, website design, and launch planning.</h3>
              </div>
            </article>

            <article className="work-card work-small-card">
              <img src={txmegMockup} alt="TXMEG website mockup" />

              <div>
                <p>TXMEG Brand Launch Support</p>
                <h3>A soft-premium landing page and WhatsApp ordering flow for a medical wear and hospital essentials brand.</h3>

                <a
                  href="https://txmeg.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="work-link"
                >
                  View Live Project
                </a>
              </div>
            </article>

            <article className="work-card work-small-card">
              <img src={odumTransformation} alt="Odum.O.Partners website transformation mockup" />

              <div>
                <p>Website Transformation</p>
                <h3>A before-and-after website upgrade for a credible estate surveying and valuation company that needed a stronger online presence.</h3>

                <a
                  href="https://odum-estate-surveyor.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="work-link"
                >
                  View Live Project
                </a>
              </div>
            </article>
          </div>
        </FadeIn>
      </section>

      <section className="section challenge" id="challenge">
        <FadeIn className="section-inner challenge-card">
          <p className="section-label">Coming In July</p>

          <h2>The Second-Half Brand Comeback Challenge</h2>

          <p>
            A 21-day brand-building challenge for founders, creators, startups, and business
            owners ready to stop postponing their brand and enter the second half of the year
            with more clarity, consistency, and confidence.
          </p>

          <div className="challenge-points">
            <span>Clarify your positioning</span>
            <span>Shape your brand direction</span>
            <span>Improve your visual presence</span>
            <span>Build stronger content habits</span>
          </div>

          <a href="#contact" className="btn btn-primary">Join the Brand Reset</a>
        </FadeIn>
      </section>

      <section className="section about">
        <FadeIn className="section-inner about-grid">
          <div>
            <p className="section-label">About BelFoundry</p>
            <h2>A premium brand-building studio shaped by strategy, story, and craft.</h2>
          </div>

          <div className="about-copy">
            <p>
              BelFoundry was founded by Ryan Osabuohien Osamudiamen with a simple belief:
              strong brands are not accidental. They are forged through clarity, strategy,
              taste, storytelling, and consistent creative expression.
            </p>

            <p>
              The studio exists to help founders, startups, personal brands, and growing
              businesses move from scattered ideas and inconsistent presentation to strategic
              brand systems built for credibility, distinction, and growth.
            </p>
          </div>
        </FadeIn>
      </section>

      <section className="brand-strip">
        <FadeIn className="brand-strip-inner">
          <img src={wordmark} alt="BelFoundry wordmark" />

          <p>Modern brands, strategically forged through clarity, perception, identity, and trust.</p>
        </FadeIn>
      </section>

      <section className="section contact" id="contact">
        <FadeIn className="section-inner contact-card">
          <p className="section-label">Start Here</p>

          <h2>Ready to stop looking unclear and start building a brand people trust?</h2>

          <p>
            Tell us what you are building, what feels unclear, and what you want your brand to become.
            We will help you find the right next step.
          </p>

          <div className="contact-actions">
            <a href="https://wa.me/2348158406659" target="_blank" rel="noreferrer" className="btn btn-primary">
              Message on WhatsApp
            </a>

            <a href="tel:+2348158406659" className="btn btn-secondary">
              Call BelFoundry
            </a>
          </div>
        </FadeIn>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src={logoHorizontal} alt="BelFoundry" />
            <p>
              BelFoundry helps startups, founders, and growing businesses build strategic,
              distinctive, and trusted brands.
            </p>
          </div>

          <div className="footer-grid">
            <div>
              <h4>Contact</h4>
              <a href="tel:+2348158406659">+234 815 840 6659</a>
              <a href="https://wa.me/2348158406659" target="_blank" rel="noreferrer">WhatsApp</a>
              <span>Email coming soon</span>
            </div>

            <div className="footer-socials">
              <a href="https://www.instagram.com/belfoundry/" target="_blank" rel="noreferrer">
                Instagram
              </a>

              <a href="https://www.tiktok.com/@belfoundry" target="_blank" rel="noreferrer">
                TikTok
              </a>

              <a href="https://www.facebook.com/share/1Ch37CHXbF/" target="_blank" rel="noreferrer">
                Facebook
              </a>
            </div>

            <div>
              <h4>Asaba Office</h4>
              <span>B1 First Floor, Blossom Mall</span>
              <span>Plot 18, DBS Road</span>
              <span>Asaba, Delta State</span>
            </div>

            <div>
              <h4>Lagos Office</h4>
              <span>CIBN Building, 5th Floor</span>
              <span>PC 19, Adeola Hopewell Street</span>
              <span>Victoria Island, Lagos</span>
            </div>

            <div className="footer-note">
              <span>Physical consultations are available by appointment only.</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 BelFoundry. Modern brands, strategically forged.</p>
          <a href="#">Back to top</a>
        </div>
      </footer>
    </main>
  )
}

export default App