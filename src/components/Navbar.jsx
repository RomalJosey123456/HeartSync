import { useEffect, useState } from 'react';
import { Heart, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/showcaseData';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

export default function Navbar({ onOpenJoin }) {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const updateOnScroll = () => {
      setScrolled(window.scrollY > 36);

      // Live bounding-rect check works accurately across GSAP pin-spacers
      const threshold = window.innerHeight * 0.42;
      let current = NAV_LINKS[0].id;
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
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
