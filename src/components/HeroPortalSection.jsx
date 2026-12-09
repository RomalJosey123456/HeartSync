import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heart } from 'lucide-react';
import { HERO_MEDIA } from '../data/showcaseData';

export default function HeroPortalSection() {
  const sectionRef = useRef(null);
  const innerRef = useRef(null);
  const copyRef = useRef(null);
  const portalRef = useRef(null);
  const portalImgRef = useRef(null);
  const floatLeftRef = useRef(null);
  const floatRightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(copyRef.current.children, {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      const mm = gsap.matchMedia();

      // Desktop portal expansion + floating parallax side cards
      mm.add('(min-width: 961px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=55%',
            pin: innerRef.current,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        tl.to(
          copyRef.current,
          { y: -72, opacity: 0.12, scale: 0.95, ease: 'none' },
          0
        )
          .to(
            portalRef.current,
            { scale: 1.2, y: -36, borderRadius: '16px', ease: 'none' },
            0
          )
          .to(portalImgRef.current, { scale: 1.1, ease: 'none' }, 0)
          .to(
            floatLeftRef.current,
            { x: -95, y: -60, rotation: -13, opacity: 0.2, ease: 'none' },
            0
          )
          .to(
            floatRightRef.current,
            { x: 95, y: -80, rotation: 13, opacity: 0.2, ease: 'none' },
            0
          );
      });

      // Tablet & Mobile: pinned portal expansion scaled to fit screen cleanly with zero overflow or dead gap
      mm.add('(max-width: 960px)', () => {
        gsap.set(portalRef.current, { scale: 0.9, borderRadius: '24px' });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=45%',
            pin: innerRef.current,
            scrub: 0.45,
            anticipatePin: 1,
          },
        });

        tl.to(
          copyRef.current,
          { y: -38, opacity: 0.18, scale: 0.96, ease: 'none' },
          0
        )
          .to(
            portalRef.current,
            { scale: 1, y: -18, borderRadius: '16px', ease: 'none' },
            0
          )
          .to(portalImgRef.current, { scale: 1.1, ease: 'none' }, 0)
          .to(
            floatLeftRef.current,
            { x: -24, y: -28, rotation: -12, opacity: 0.15, ease: 'none' },
            0
          )
          .to(
            floatRightRef.current,
            { x: 24, y: -32, rotation: 12, opacity: 0.15, ease: 'none' },
            0
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      <div className="hero-ambient" aria-hidden="true" />

      <div ref={innerRef} className="hero-pinned-inner">
        <div ref={copyRef} className="hero-copy">
          <span className="eyebrow-pill">
            <Heart size={13} color="#e6748e" fill="#e6748e" />
            Mindful Dating · Real Chemistry
          </span>

          <h1 className="hero-title">
            Two Hearts, <span className="gradient-text">One Rhythm.</span>
          </h1>

          <p className="hero-subtitle">
            HeartSync brings together people who share your pace, warmth, and
            curiosity — designed for effortless first sparks and lasting love.
          </p>
        </div>

        <div className="hero-stage-wrap">
          <div
            ref={floatLeftRef}
            className="hero-float-card hero-float-left"
            aria-hidden="true"
          >
            <img src={HERO_MEDIA.leftFloat} alt="" />
          </div>

          <div ref={portalRef} className="hero-portal-frame">
            <img
              ref={portalImgRef}
              src={HERO_MEDIA.main}
              alt="Young Malayali couple laughing by the Fort Kochi waterfront at sunset"
            />
            <div className="hero-portal-overlay">
              <div className="portal-meta">
                <span className="portal-meta-label">Featured Kochi Story</span>
                <span className="portal-meta-text">
                  Meera &amp; Arjun · Matched over Fort Kochi Sunset Walks · 98% Sync
                </span>
              </div>
            </div>
          </div>

          <div
            ref={floatRightRef}
            className="hero-float-card hero-float-right"
            aria-hidden="true"
          >
            <img src={HERO_MEDIA.rightFloat} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
