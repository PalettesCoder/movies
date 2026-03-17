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
          <circle ref={progressRef} cx="26" cy="26" r="24" stroke="rgb(255,114,53)" strokeWidth="2" fill="none" />
        </svg>
        <span className="top-label">TOP</span>
      </div>

      {/* ── Header ─────────────────────────────────── */}
      <header className={`site-header ${headerScrolled ? 'scrolled' : ''}`}>
        <a href="#" className="site-logo">
          HA<div className="logo-o" />RSHA
        </a>
        <nav className="site-nav">
          <a href="#" className="active">Home</a>
          <a href="#works">Work</a>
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
        <div className="hero-bg-text">HARSHA&nbsp;ROYAL</div>

        {/* Left – portrait */}
        <div className="hero-left">
          <div className="hero-left-img">
            <img src="/images/harsha-hero.png" alt="Harsha Royal" className="parallax" 
                 onError={(e) => { e.target.src = 'https://harsharoyal.in/assets/images/harsha-royal.webp'; }} />
            <div className="hero-badge">EXP.<br />3+ YRS</div>
          </div>
          <div className="hero-stats reveal reveal-delay-2">
            <div className="hero-stat">
              <div className="hero-stat-num">20+</div>
              <div className="hero-stat-label">Projects done</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">98%</div>
              <div className="hero-stat-label">Framer skill</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">UX</div>
              <div className="hero-stat-label">Driven Design</div>
            </div>
          </div>
        </div>

        {/* Right – intro */}
        <div className="hero-right">
          <div className="hero-label">UI Developer & Product Designer</div>
          <h1 className="hero-title">
            <span className="hero-title-word">Hey!&nbsp;I’m&nbsp;</span>
            <span className="hero-title-word accent">Harsha</span>
            <br />
            <span className="hero-title-word">Building&nbsp;Brand</span>
            <br />
            <span className="hero-title-word">Experiences</span>
          </h1>
          <p className="hero-desc">
            I turn complex ideas into clean, scalable digital experiences. 
            Blending design intuition with front-end precision for human-centered interfaces.
          </p>
          <div className="hero-actions">
            <a href="#works" className="btn-primary">
              View Work <ArrowUpRight size={16} />
            </a>
            <a href="https://harsharoyal.in/resume.html" target="_blank" className="btn-secondary">
              <span className="play-icon"><Play size={14} fill="currentColor" /></span>
              Read Resume
            </a>
          </div>
        </div>

        {/* Floating social */}
        <div className="hero-social">
          <a href="https://linkedin.com/in/palettescoder">LinkedIn</a>
          <a href="https://behance.net/palettescoder">Behance</a>
          <a href="https://medium.com/@palettescoder">Medium</a>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  MARQUEE                                    */}
      {/* ════════════════════════════════════════════ */}
      <div className="marquee-section">
        <div className="marquee-track">
          {['Product Design', 'UI Development', 'UX Strategy', 'Framer Expert', 'Webflow', 'React.js', 'Brand Identity', 'Motion Graphics',
            'Product Design', 'UI Development', 'UX Strategy', 'Framer Expert', 'Webflow', 'React.js', 'Brand Identity', 'Motion Graphics']
            .map((t, i) => (
              <span key={i} className="marquee-item">
                {t}<span className="marquee-dot"> • </span>
              </span>
            ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════ */}
      {/*  SELECTED WORKS                             */}
      {/* ════════════════════════════════════════════ */}
      <section className="section container" id="works">
        <div className="works-header">
          <div>
            <div className="section-eyebrow reveal">Selected Works</div>
            <h2 className="section-title reveal reveal-delay-1">
              Digital<br /><span className="dim">Masterpieces</span>
            </h2>
          </div>
          <div className="reveal reveal-delay-2">
            <p className="works-subtext">
              I blend aesthetics with functionality. Each project is a deep dive into user behavior
              and brand storytelling, delivered with pixel-perfect precision.
            </p>
            <a href="https://behance.net/palettescoder" target="_blank" className="works-link">All Projects <ArrowRight size={14} /></a>
          </div>
        </div>

        <div className="works-grid">
          {[
            { img: 'https://harsharoyal.in/assets/images/bajaj-pay.webp', num: '01', title: 'Bajaj Pay', cat: 'App & Web Design' },
            { img: 'https://harsharoyal.in/assets/images/intel.webp', num: '02', title: 'Intel Chat Bots', cat: 'AI Interface Design' },
            { img: 'https://harsharoyal.in/assets/images/wsp.webp', num: '03', title: 'WSP Global', cat: 'Design System / Webflow' },
            { img: 'https://harsharoyal.in/assets/images/atelier.webp', num: '04', title: 'Atelier UI', cat: 'Luxury Web Experience' },
          ].map((w, i) => (
            <div className="work-item reveal" key={i} style={{ transitionDelay: `${i * 0.12}s` }}>
              <span className="work-num">{w.num}</span>
              <div className="work-img">
                <img src={w.img} alt={w.title} className="parallax" 
                     onError={(e) => { e.target.src = `https://picsum.photos/800/1000?random=${i}`; }} />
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
              <img src="https://harsharoyal.in/assets/images/about-bg.webp" alt="Design Process" className="parallax"
                   onError={(e) => { e.target.src = 'https://picsum.photos/1200/800?grayscale'; }} />
            </div>
            <div className="about-img-sm reveal reveal-delay-1">
              <img src="https://harsharoyal.in/assets/images/sketch.webp" alt="Sketching"
                   onError={(e) => { e.target.src = 'https://picsum.photos/600/800?random=1'; }} />
            </div>
            <div className="about-img-sm reveal reveal-delay-2">
              <img src="https://harsharoyal.in/assets/images/prototype.webp" alt="Prototype"
                   onError={(e) => { e.target.src = 'https://picsum.photos/600/800?random=2'; }} />
            </div>
          </div>

          {/* Text right */}
          <div className="about-text">
            <div className="section-eyebrow reveal">The Vision</div>
            <h2 className="section-title reveal reveal-delay-1">
              Behind the<br />
              <span className="italic dim">mindset</span>
            </h2>
            <p className="about-desc reveal reveal-delay-2">
              I’m building experiences & brands that people remember. 
              From low-fi sketches to production-ready components, I bridge the gap between 
              aesthetics and code.
            </p>
            <p className="about-desc reveal reveal-delay-3" style={{ marginTop: '-8px' }}>
              Specialized in blending design intuition with front-end precision for human-centered 
              interfaces. I believe that design imagines, but development creates.
            </p>
            <div className="about-nums reveal reveal-delay-4">
              <div className="about-num">
                <h4>20<span style={{ color: '#FF7235' }}>+</span></h4>
                <span>Projects</span>
              </div>
              <div className="about-num">
                <h4>3<span style={{ color: '#FF7235' }}>+</span></h4>
                <span>Years Exp</span>
              </div>
              <div className="about-num">
                <h4>100%</h4>
                <span>Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/*  SERVICES / SOLUTIONS                       */}
      {/* ════════════════════════════════════════════ */}
      <section className="magic-section section container" id="services">
        <div className="magic-bg-text">Digital Solutions</div>
        <div className="section-eyebrow reveal" style={{ justifyContent: 'center', marginBottom: 16 }}>
          My Expertise
        </div>
        <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: 'center', marginBottom: 64 }}>
          Design &amp;<br /><span className="accent">Development</span>
        </h2>

        <div className="services-grid">
          {[
            { icon: <Monitor  size={22} />, title: 'Web Design',      desc: 'Responsive layouts, visual and interaction design that converts.' },
            { icon: <Layers   size={22} />, title: 'UI/UX Design',    desc: 'Wireframing, prototyping, and accessibility-focused interactions.' },
            { icon: <Zap      size={22} />, title: 'App Design',      desc: 'Mobile-first design systems for modern iOS and Android platforms.' },
            { icon: <Camera   size={22} />, title: 'Brand Design',    desc: 'Logos, style guides, and brand strategy for startups.' },
            { icon: <Video    size={22} />, title: 'No-Code Dev',     desc: 'Utilizing tools like Framer and Webflow for rapid deployment.' },
            { icon: <Film     size={22} />, title: 'Motion Design',   desc: 'Dynamic graphics, titles, and branded animations for digital products.' },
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
      {/*  TESTIMONIALS                               */}
      {/* ════════════════════════════════════════════ */}
      <section className="section container" id="testimonial">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
          <div>
            <div className="section-eyebrow reveal">Kind Words</div>
            <h2 className="section-title reveal reveal-delay-1">
              What they<br />
              <span className="dim italic">say</span>
            </h2>
          </div>
        </div>

        <div className="team-grid">
          {[
            { 
              img: 'https://i.pravatar.cc/300?u=nitin', 
              name: 'Nitin Gupta', 
              role: 'CEO @ Bajaj Pay',
              text: "Working with Harsha was seamless. The work came out fast, modern, and easy to update—exactly what we needed."
            },
            { 
              img: 'https://i.pravatar.cc/300?u=daniel', 
              name: 'Daniel Ruiz', 
              role: 'Head of Product @ Tempo App',
              text: "The website came out fast, modern, and easy to update. Harsha has a great eye for detail and interaction."
            },
            { 
              img: 'https://i.pravatar.cc/300?u=sophia', 
              name: 'Sophia Lee', 
              role: 'Co-Founder @ Horizon Finance',
              text: "Harsha shaped our vision into a strong brand... gave our startup the professional edge we needed."
            },
          ].map((t, i) => (
            <div className="team-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="team-img" style={{ height: 200, padding: 20, background: 'var(--bg-alt)', display: 'flex', alignItems: 'center' }}>
                <p style={{ fontStyle: 'italic', fontSize: '14px', lineHeight: 1.6 }}>"{t.text}"</p>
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
      {/*  CTA                                        */}
      {/* ════════════════════════════════════════════ */}
      <section className="cta-section" id="contact">
        <div className="cta-bg-text">Let's build</div>
        <h2 className="cta-text reveal">
          YOUR NEXT<br />
          <span className="accent">EXPERIENCE.</span>
        </h2>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <a href="mailto:palettescoder@gmail.com" className="btn-primary reveal reveal-delay-1">
            Let's Talk <ArrowUpRight size={16} />
          </a>
          <a href="mailto:palettescoder@gmail.com" className="btn-secondary reveal reveal-delay-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
            <Mail size={18} /> palettescoder@gmail.com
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
              HA<div className="logo-o" />RSHA
            </div>
            <p>UI Developer & Product Designer focused on building clean, scalable digital experiences and memorable brands.</p>
            <div className="footer-socials">
              <a href="https://linkedin.com/in/palettescoder" target="_blank">LI</a>
              <a href="https://behance.net/palettescoder" target="_blank">BE</a>
              <a href="https://medium.com/@palettescoder" target="_blank">ME</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Menu</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#works">Work</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Expertise</h4>
            <ul>
              <li><a href="#">UI/UX Design</a></li>
              <li><a href="#">App Development</a></li>
              <li><a href="#">Product Strategy</a></li>
              <li><a href="#">No-Code Solutions</a></li>
              <li><a href="#">Brand Identity</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="#">India (Remote)</a></li>
              <li><a href="mailto:palettescoder@gmail.com">palettescoder@gmail.com</a></li>
              <li><a href="https://harsharoyal.in/freelance.html">Book a Session</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-meta">
          <span>© 2026 Harsha Royal. Built with React & GSAP.</span>
          <div style={{ display: 'flex', gap: 32 }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-big-text">HARSHA ROYAL</div>
        </div>
      </footer>
    </>
  );
}
