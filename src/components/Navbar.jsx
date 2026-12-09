import { useEffect, useState } from 'react';
import { Heart, ArrowUpRight } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_LINKS } from '../data/showcaseData';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

export default function Navbar({ onOpenJoin }) {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const triggers = NAV_LINKS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveId(id),
        onEnterBack: () => setActiveId(id),
      });
    }).filter(Boolean);

    return () => {
      window.removeEventListener('scroll', onScroll);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <button
          type="button"
          className="brand"
          onClick={() => scrollTo(0)}
          aria-label="Scroll to top"
        >
          <span className="brand-mark">
            <Heart size={16} color="#fff" fill="#fff" />
          </span>
          <span>HeartSync</span>
        </button>

        <nav className="nav-links" aria-label="Primary sections">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${activeId === link.id ? 'active' : ''}`}
              onClick={() => scrollTo(`#${link.id}`)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="btn-primary"
          onClick={onOpenJoin}
        >
          Join HeartSync
          <ArrowUpRight size={15} />
        </button>
      </header>

      <aside className="section-rail" aria-label="Section progress navigation">
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            title={link.label}
            aria-label={`Jump to ${link.label}`}
            className={`rail-dot ${activeId === link.id ? 'active' : ''}`}
            onClick={() => scrollTo(`#${link.id}`)}
          />
        ))}
      </aside>
    </>
  );
}
