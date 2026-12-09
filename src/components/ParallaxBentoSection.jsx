import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Compass } from 'lucide-react';
import { BENTO_COLUMNS } from '../data/showcaseData';

export default function ParallaxBentoSection() {
  const sectionRef = useRef(null);
  const colRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (3 columns): staggered entrance + multi-speed column parallax
      mm.add('(min-width: 961px)', () => {
        gsap.from('.bento-card', {
          y: 44,
          opacity: 0,
          scale: 0.96,
          duration: 0.8,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        BENTO_COLUMNS.forEach((col, i) => {
          const el = colRefs.current[i];
          if (!el) return;
          gsap.fromTo(
            el,
            { y: col.speed },
            {
              y: -col.speed,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        });
      });

      // Tablet (2 columns): opposing column parallax + inner image depth scrub
      mm.add('(min-width: 641px) and (max-width: 960px)', () => {
        colRefs.current.forEach((el, i) => {
          if (!el) return;
          const offset = i % 2 === 0 ? -18 : 22;
          gsap.fromTo(
            el,
            { y: offset },
            {
              y: -offset,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      });

      // Mobile (1 column) & Tablet: continuous scroll-scrubbed card elevation + inner photo parallax
      mm.add('(max-width: 960px)', () => {
        const cards = gsap.utils.toArray('.bento-card');
        cards.forEach((card) => {
          const img = card.querySelector('img');

          gsap.fromTo(
            card,
            { y: 26, scale: 0.95, opacity: 0.72 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 52%',
                scrub: 0.45,
              },
            }
          );

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.12, yPercent: -6 },
              {
                scale: 1.12,
                yPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              }
            );
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="gallery-section">
      <div className="container">
        <div className="section-intro">
          <span className="eyebrow-pill">
            <Compass size={13} />
            Curated Date Vibes
          </span>
          <h2>
            Meet people who love{' '}
            <span className="gradient-text">how you spend your days.</span>
          </h2>
          <p>
            Whether your ideal afternoon is a Fort Kochi walk, a sunlit
            Panampilly cafe, or a quiet Alleppey sunset, HeartSync surfaces
            people whose energy mirrors yours.
          </p>
        </div>

        <div className="bento-grid">
          {BENTO_COLUMNS.map((column, colIdx) => (
            <div
              key={colIdx}
              ref={(el) => {
                colRefs.current[colIdx] = el;
              }}
              className="bento-col"
            >
              {column.items.map((item) => (
                <article
                  key={item.title}
                  className={`bento-card ${item.aspect}`}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="bento-card-overlay">
                    <div className="bento-tag-row">
                      <span className="bento-tag">{item.tag}</span>
                      <span className="bento-model">{item.model}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="bento-prompt">{item.prompt}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
