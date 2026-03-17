import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import {
  Search, Play, ArrowUpRight, ArrowRight,
  Camera, Video, Monitor, Film, Layers, Zap, Mail
} from 'lucide-react';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const progressRef = useRef(null);
  const [backVisible, setBackVisible] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  useEffect(() => {
    /* ── Lenis ─────────────────────────────────────── */
    const lenis = new Lenis({
      duration: 1.3,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    /* ── Header ────────────────────────────────────── */
    lenis.on('scroll', ({ scroll }) => {
      setHeaderScrolled(scroll > 80);
      setBackVisible(scroll > 600);
    });

    /* ── Cursor ────────────────────────────────────── */
    let cx = 0, cy = 0, fx = 0, fy = 0;
    const onMove = e => { cx = e.clientX; cy = e.clientY; };
    window.addEventListener('mousemove', onMove);

    const animCursor = () => {
      if (!cursorRef.current || !followerRef.current) return;
      fx += (cx - fx) * 0.12;
      fy += (cy - fy) * 0.12;
      cursorRef.current.style.left   = cx + 'px';
      cursorRef.current.style.top    = cy + 'px';
      followerRef.current.style.left = fx + 'px';
      followerRef.current.style.top  = fy + 'px';
      requestAnimationFrame(animCursor);
    };
    animCursor();

    /* ── ScrollTrigger refresh ─────────────────────── */
    setTimeout(() => ScrollTrigger.refresh(), 600);

    /* ── Intersection Observer ─────────────────────── */
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal, .line-inner').forEach(el => io.observe(el));

    /* ── Hero text anim ────────────────────────────── */
    gsap.from('.hero-title-word', {
      y: 80, opacity: 0, duration: 1.2,
      stagger: 0.08, ease: 'power3.out', delay: 0.4
    });
    gsap.from('.hero-label, .hero-desc, .hero-actions', {
      y: 30, opacity: 0, duration: 0.9,
      stagger: 0.12, ease: 'power3.out', delay: 0.8
    });
    gsap.from('.hero-left-img', {
      scale: 0.94, opacity: 0, duration: 1.4,
      ease: 'power3.out', delay: 0.2
    });

    /* ── Parallax on images ────────────────────────── */
    gsap.utils.toArray('.parallax').forEach(el => {
      gsap.to(el, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    /* ── Back to top progress ─────────────────────── */
    const path = progressRef.current;
    if (path) {
      const len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      lenis.on('scroll', ({ scroll, limit }) => {
        path.style.strokeDashoffset = len - (scroll / limit) * len;
      });
    }

    return () => {
      window.removeEventListener('mousemove', onMove);
      lenis.destroy();
      io.disconnect();
    };
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* ── Cursor ─────────────────────────────────── */}
      <div className="cursor"   ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />

      {/* ── Back to Top ────────────────────────────── */}
      <div className={`back-to-top ${backVisible ? 'visible' : ''}`} onClick={scrollTop}>
        <svg width="52" height="52" viewBox="0 0 52 52">
          <circle cx="26" cy="26" r="24" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" fill="none" />
          <circle ref={progressRef} cx="26" cy="26" r="24" stroke="rgb(203,54,15)" strokeWidth="2" fill="none" />
        </svg>
        <span className="top-label">TOP</span>
      </div>

      {/* ── Header ─────────────────────────────────── */}
      <header className={`site-header ${headerScrolled ? 'scrolled' : ''}`}>
        <a href="#" className="site-logo">
          ST<div className="logo-o" />TAGE
        </a>
        <nav className="site-nav">
          <a href="#" className="active">Home</a>
          <a href="#works">Portfolio</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <button><Search size={18} /></button>
          <button className="btn-menu"><span /></button>
        </div>
      </header>

      {/* ════════════════════════════════════════════ */}
      {/*  HERO                                       */}
      {/* ════════════════════════════════════════════ */}
      <section className="hero container">
        <div className="hero-bg-text">STOTAGE&nbsp;CINEMA</div>

        {/* Left – portrait */}
        <div className="hero-left">
          <div className="hero-left-img">
            <img src="/images/filmmaker.png" alt="Filmmaker" className="parallax" />
            <div className="hero-badge">SINCE<br />2014</div>
          </div>
          <div className="hero-stats reveal reveal-delay-2">
            <div className="hero-stat">
              <div className="hero-stat-num">150+</div>
              <div className="hero-stat-label">Projects done</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">12</div>
              <div className="hero-stat-label">Awards won</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">8K</div>
              <div className="hero-stat-label">Resolution</div>
            </div>
          </div>
        </div>

        {/* Right – intro */}
        <div className="hero-right">
          <div className="hero-label">Cinematic Director</div>
          <h1 className="hero-title">
            <span className="hero-title-word">Hi!&nbsp;I'm&nbsp;</span>
            <span className="hero-title-word accent">Stotage</span>
            <br />
            <span className="hero-title-word">Professional</span>
            <br />
            <span className="hero-title-word">Filmmaker</span>
          </h1>
          <p className="hero-desc">
            Based in Los Angeles, we are a collective of directors and cinematographers dedicated to
            high-end cinematic storytelling. Every frame tells your story.
          </p>
          <div className="hero-actions">
            <a href="#works" className="btn-primary">
              View Showreel <ArrowUpRight size={16} />
            </a>
            <a href="#about" className="btn-secondary">
              <span className="play-icon"><Play size={14} fill="currentColor" /></span>
              Our Journey
            </a>
          </div>
        </div>

        {/* Floating social */}
        <div className="hero-social">
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">Vimeo</a>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  MARQUEE                                    */}
      {/* ════════════════════════════════════════════ */}
      <div className="marquee-section">
        <div className="marquee-track">
          {['Creative Works', 'Cinematic Vision', '8K Production', 'Anamorphic Lenses', 'Color Grading', 'Visual Storytelling',
            'Creative Works', 'Cinematic Vision', '8K Production', 'Anamorphic Lenses', 'Color Grading', 'Visual Storytelling']
            .map((t, i) => (
              <span key={i} className="marquee-item">
                {t}<span className="marquee-dot"> • </span>
              </span>
            ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════ */}
      {/*  CREATIVE WORKS                             */}
      {/* ════════════════════════════════════════════ */}
      <section className="section container" id="works">
        <div className="works-header">
          <div>
            <div className="section-eyebrow reveal">Portfolio</div>
            <h2 className="section-title reveal reveal-delay-1">
              Creative<br /><span className="dim">Creations</span>
            </h2>
          </div>
          <div className="reveal reveal-delay-2">
            <p className="works-subtext">
              We push the boundaries of cinematic storytelling — each project is crafted with obsessive
              attention to light, composition, and emotion.
            </p>
            <a href="#" className="works-link">All Projects <ArrowRight size={14} /></a>
          </div>
        </div>

        <div className="works-grid">
          {[
            { img: '/images/filmmaker.png',     num: '01', title: 'Moody Portraits',  cat: 'Cinematic Docs' },
            { img: '/images/movie_set.png',     num: '02', title: 'Urban Geometry',   cat: 'Commercial' },
            { img: '/images/projector.png',     num: '03', title: 'Ethereal Light',   cat: 'Fine Art Film' },
            { img: '/images/sci_fi_landscape.png', num: '04', title: 'Dark Cosmos', cat: 'Sci-Fi Feature' },
          ].map((w, i) => (
            <div className="work-item reveal" key={i} style={{ transitionDelay: `${i * 0.12}s` }}>
              <span className="work-num">{w.num}</span>
              <div className="work-img">
                <img src={w.img} alt={w.title} className="parallax" />
              </div>
              <div className="work-overlay">
                <div className="work-info">
                  <h3>{w.title}</h3>
                  <p>{w.cat}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  ABOUT / BEHIND THE JOURNEY                */}
      {/* ════════════════════════════════════════════ */}
      <section className="section container" id="about">
        <div className="about-grid">
          {/* Images left */}
          <div className="about-imgs reveal">
            <div className="about-img-main">
              <img src="/images/movie_set.png" alt="Set" className="parallax" />
            </div>
            <div className="about-img-sm reveal reveal-delay-1">
              <img src="/images/filmmaker.png" alt="Director" />
            </div>
            <div className="about-img-sm reveal reveal-delay-2">
              <img src="/images/projector.png" alt="Projector" />
            </div>
          </div>

          {/* Text right */}
          <div className="about-text">
            <div className="section-eyebrow reveal">About the Studio</div>
            <h2 className="section-title reveal reveal-delay-1">
              Behind the<br />
              <span className="italic dim">journey</span>
            </h2>
            <p className="about-desc reveal reveal-delay-2">
              We started as a group of film students with a single shared dream: to bring cinematic
              quality to every story worth telling. Today, Stotage is an award-winning production
              house working with brands and creators across the globe.
            </p>
            <p className="about-desc reveal reveal-delay-3" style={{ marginTop: '-8px' }}>
              Our directors, cinematographers, and colorists are united by an obsession with the craft —
              from the first location scout to the final color grade.
            </p>
            <div className="about-nums reveal reveal-delay-4">
              <div className="about-num">
                <h4>150<span style={{ color: 'rgb(203,54,15)' }}>+</span></h4>
                <span>Projects</span>
              </div>
              <div className="about-num">
                <h4>12</h4>
                <span>Awards</span>
              </div>
              <div className="about-num">
                <h4>8K</h4>
                <span>Resolution</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  MAGICAL SOLUTIONS (Services)              */}
      {/* ════════════════════════════════════════════ */}
      <section className="magic-section section container" id="services">
        <div className="magic-bg-text">Magical Solutions</div>
        <div className="section-eyebrow reveal" style={{ justifyContent: 'center', marginBottom: 16 }}>
          What We Do
        </div>
        <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: 'center', marginBottom: 64 }}>
          Magical<br /><span className="accent">Solutions</span>
        </h2>

        <div className="services-grid">
          {[
            { icon: <Camera   size={22} />, title: 'Film Production',   desc: 'End-to-end production for features, documentaries, and branded content.' },
            { icon: <Video    size={22} />, title: 'Commercial Ads',    desc: 'High-concept commercial filmmaking with a cinematic edge.' },
            { icon: <Monitor  size={22} />, title: 'Color Grading',     desc: 'Professional DaVinci Resolve grading in our dedicated suite.' },
            { icon: <Film     size={22} />, title: 'Music Videos',      desc: 'Visual storytelling that amplifies your sound and brand.' },
            { icon: <Layers   size={22} />, title: 'VFX & Compositing', desc: 'From subtle clean-ups to full CG environments.' },
            { icon: <Zap      size={22} />, title: 'Motion Graphics',   desc: 'Dynamic graphics, titles, and branded animations.' },
          ].map((s, i) => (
            <div className="service-card reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="service-arrow"><ArrowUpRight size={16} /></div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  TEAM / BEHIND THE FACES                   */}
      {/* ════════════════════════════════════════════ */}
      <section className="section container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
          <div>
            <div className="section-eyebrow reveal">The Crew</div>
            <h2 className="section-title reveal reveal-delay-1">
              Behind the<br />
              <span className="dim italic">faces</span>
            </h2>
          </div>
          <a href="#" className="works-link reveal reveal-delay-2">All Members <ArrowRight size={14} /></a>
        </div>

        <div className="team-grid">
          {[
            { img: '/images/filmmaker.png',     name: 'Marcus Reed',    role: 'Director / Cinematographer' },
            { img: '/images/portrait.png',      name: 'Elena Vance',    role: 'Creative Director' },
            { img: '/images/projector.png',     name: 'James Kurosawa', role: 'Colorist / Post Supervisor' },
          ].map((t, i) => (
            <div className="team-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="team-img">
                <img src={t.img} alt={t.name} />
              </div>
              <div className="team-info">
                <h3>{t.name}</h3>
                <p>{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  AWARDS                                     */}
      {/* ════════════════════════════════════════════ */}
      <section className="section container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
          <div>
            <div className="section-eyebrow reveal">Recognition</div>
            <h2 className="section-title reveal reveal-delay-1">
              Awards &amp;<br />
              <span className="dim">Honors</span>
            </h2>
          </div>
        </div>

        <div className="awards-list">
          {[
            { title: 'CANNES LIONS',      year: '2025', cat: 'Gold Lion — Film Craft' },
            { title: 'BERLINALE',         year: '2024', cat: 'Silver Bear — Cinematography' },
            { title: 'VIMEO STAFF PICK',  year: '2024', cat: 'Best Documentary of the Year' },
            { title: 'SUNDANCE',          year: '2023', cat: 'Special Jury Prize' },
            { title: 'VENICE BIENNALE',   year: '2022', cat: 'Golden Lion — Short Film' },
          ].map((a, i) => (
            <div className="award-row reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="award-title">{a.title}</div>
              <div className="award-year">{a.year}</div>
              <div className="award-cat">{a.cat}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  CTA                                        */}
      {/* ════════════════════════════════════════════ */}
      <section className="cta-section" id="contact">
        <div className="cta-bg-text">Let's direct</div>
        <h2 className="cta-text reveal">
          YOUR NEXT<br />
          <span className="accent">MASTERPIECE.</span>
        </h2>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <a href="mailto:studio@stotage.com" className="btn-primary reveal reveal-delay-1">
            Start a Project <ArrowUpRight size={16} />
          </a>
          <a href="mailto:studio@stotage.com" className="btn-secondary reveal reveal-delay-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
            <Mail size={18} /> studio@stotage.com
          </a>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  FOOTER                                     */}
      {/* ════════════════════════════════════════════ */}
      <footer className="site-footer container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo site-logo footer-logo">
              ST<div className="logo-o" />TAGE
            </div>
            <p>An award-winning cinematic production house. We tell stories that move people — across screens, stages, and borders.</p>
            <div className="footer-socials">
              {['ig', 'tw', 'yt', 'li'].map(s => (
                <a key={s} href="#">{s.toUpperCase()}</a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h4>Menu</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Portfolio</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="#">Film Production</a></li>
              <li><a href="#">Commercials</a></li>
              <li><a href="#">Music Videos</a></li>
              <li><a href="#">Documentary</a></li>
              <li><a href="#">Motion Graphics</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Studio</h4>
            <ul>
              <li><a href="#">Los Angeles, CA</a></li>
              <li><a href="#">Paris, France</a></li>
              <li><a href="#">studio@stotage.com</a></li>
              <li><a href="#">+1 (310) 555 0192</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-meta">
          <span>© 2026 Stotage Cinema. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 32 }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-big-text">STOTAGE</div>
        </div>
      </footer>
    </>
  );
}
