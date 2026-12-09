import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heart } from 'lucide-react';

export default function HeroPortalSection() {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const portalRef = useRef(null);
  const portalImgRef = useRef(null);
  const floatLeftRef = useRef(null);
  const floatRightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(copyRef.current.children, {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });

      tl.to(
        copyRef.current,
        {
          y: -90,
          opacity: 0.12,
          scale: 0.95,
          ease: 'none',
        },
        0
      )
        .to(
          portalRef.current,
          {
            scale: 1.24,
            y: -48,
            borderRadius: '16px',
            ease: 'none',
          },
          0
        )
        .to(
          portalImgRef.current,
          {
            scale: 1.12,
            ease: 'none',
          },
          0
        )
        .to(
          floatLeftRef.current,
          {
            x: -110,
            y: -70,
            rotation: -14,
            opacity: 0.25,
            ease: 'none',
          },
          0
        )
        .to(
          floatRightRef.current,
          {
            x: 110,
            y: -95,
            rotation: 14,
            opacity: 0.25,
            ease: 'none',
          },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      <div className="hero-ambient" aria-hidden="true" />

      <div className="hero-sticky">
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
            <img src="/art/hs-boardwalk.jpg" alt="" />
          </div>

          <div ref={portalRef} className="hero-portal-frame">
            <img
              ref={portalImgRef}
              src="/art/hs-hero.jpg"
              alt="Young Malayali couple laughing by the Fort Kochi waterfront at sunset"
            />
            <div className="hero-portal-overlay">
              <div className="portal-meta">
                <span className="portal-meta-label">Featured Kochi Story</span>
                <span className="portal-meta-text">
                  Meera &amp; Arjun · Matched over Fort Kochi Sunset Walks · 98% Sync
                </span>
              </div>
              <span className="portal-badge">HeartSync Kerala</span>
            </div>
          </div>

          <div
            ref={floatRightRef}
            className="hero-float-card hero-float-right"
            aria-hidden="true"
          >
            <img src="/art/hs-rooftop.jpg" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
