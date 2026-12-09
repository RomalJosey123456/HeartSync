import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Compass } from 'lucide-react';
import { BENTO_COLUMNS } from '../data/showcaseData';

export default function ParallaxBentoSection() {
  const sectionRef = useRef(null);
  const colRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bento-card', {
        y: 55,
        opacity: 0,
        scale: 0.96,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 961px)', () => {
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
                scrub: 0.7,
              },
            }
          );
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
            Whether your ideal afternoon is a coastal walk, a sunlit espresso
            bar, or a twilight rooftop toast, HeartSync surfaces people whose
            energy mirrors yours.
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
