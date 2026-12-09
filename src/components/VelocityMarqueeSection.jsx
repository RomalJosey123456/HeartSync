import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HeartHandshake, ArrowUpRight, ArrowUp } from 'lucide-react';
import { MARQUEE_ROW_TOP, MARQUEE_ROW_BOTTOM } from '../data/showcaseData';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

export default function VelocityMarqueeSection({ onOpenJoin }) {
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);
  const { velocityRef, scrollTo } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let topX = 0;
    let bottomX = -25;
    let smoothedBoost = 0;

    const tick = (_, deltaTime) => {
      const dt = Math.min(deltaTime / 1000, 0.05);
      const rawVel = velocityRef.current || 0;
      const clampedBoost = Math.max(-4.5, Math.min(4.5, rawVel * 0.055));

      smoothedBoost += (clampedBoost - smoothedBoost) * 0.08;

      const baseSpeed = 1.45; // % per second across 4x track (wraps seamlessly at 25%)
      topX -= (baseSpeed + Math.abs(smoothedBoost) * 1.35) * dt;
      bottomX += (baseSpeed * 0.88 + Math.abs(smoothedBoost) * 1.25) * dt;

      if (topX <= -25) topX += 25;
      if (topX > 0) topX -= 25;

      if (bottomX >= 0) bottomX -= 25;
      if (bottomX < -25) bottomX += 25;

      if (topTrackRef.current) {
        topTrackRef.current.style.transform = `translate3d(${topX}%, 0, 0)`;
      }
      if (bottomTrackRef.current) {
        bottomTrackRef.current.style.transform = `translate3d(${bottomX}%, 0, 0)`;
      }
    };

    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [velocityRef]);

  // 4x repeat ensures seamless infinite coverage even on ultrawide 4K screens
  const topItems = [
    ...MARQUEE_ROW_TOP,
    ...MARQUEE_ROW_TOP,
    ...MARQUEE_ROW_TOP,
    ...MARQUEE_ROW_TOP,
  ];
  const bottomItems = [
    ...MARQUEE_ROW_BOTTOM,
    ...MARQUEE_ROW_BOTTOM,
    ...MARQUEE_ROW_BOTTOM,
    ...MARQUEE_ROW_BOTTOM,
  ];

  return (
    <section id="community" className="community-section">
      <div className="container">
        <div className="section-intro">
          <span className="eyebrow-pill">
            <HeartHandshake size={13} />
            Real HeartSync Stories
          </span>
          <h2>
            Thousands of couples{' '}
            <span className="gradient-text">already in sync.</span>
          </h2>
          <p>
            From nervous first voice notes to coastal road trips and
            engagements — scroll through moments shared by real HeartSync
            couples.
          </p>
        </div>
      </div>

      <div className="marquee-stack">
        <div ref={topTrackRef} className="marquee-track">
          {topItems.map((item, idx) => (
            <div key={`top-${idx}`} className="marquee-card">
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="marquee-card-info">
                <div>
                  <div className="marquee-card-title">{item.title}</div>
                  <div className="marquee-card-creator">{item.creator}</div>
                </div>
                <span className="bento-model">{item.model}</span>
              </div>
            </div>
          ))}
        </div>

        <div ref={bottomTrackRef} className="marquee-track">
          {bottomItems.map((item, idx) => (
            <div key={`bot-${idx}`} className="marquee-card">
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="marquee-card-info">
                <div>
                  <div className="marquee-card-title">{item.title}</div>
                  <div className="marquee-card-creator">{item.creator}</div>
                </div>
                <span className="bento-model">{item.model}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="cta-banner">
          <h2>
            Ready to meet someone on{' '}
            <span className="gradient-text">your wavelength?</span>
          </h2>
          <p>
            Join HeartSync today for free — verified profiles, warm voice
            icebreakers, and thoughtful matches curated daily.
          </p>
          <div className="cta-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={onOpenJoin}
            >
              Get Started Free
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => scrollTo(0)}
            >
              Back to Top
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <footer className="footer">
          <span>HeartSync · Where Real Chemistry Finds Its Rhythm</span>
          <span>Created by Romal Josey</span>
        </footer>
      </div>
    </section>
  );
}
