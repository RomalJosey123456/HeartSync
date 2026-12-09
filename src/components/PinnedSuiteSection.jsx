import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, MessageCircleHeart } from 'lucide-react';
import { SUITE_STAGES } from '../data/showcaseData';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

const MOBILE_SHORT_LABELS = ['01 Vibe', '02 Voice', '03 Dates', '04 Safe'];

export default function PinnedSuiteSection() {
  const sectionRef = useRef(null);
  const railFillRef = useRef(null);
  const mobileBarFillRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 961px)',
          isCompact: '(max-width: 960px)',
        },
        (context) => {
          const { isDesktop } = context.conditions;

          triggerRef.current = ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top top',
            end: isDesktop ? '+=230%' : '+=210%',
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (railFillRef.current) {
                railFillRef.current.style.transform = `scaleY(${self.progress})`;
              }
              if (mobileBarFillRef.current) {
                mobileBarFillRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const nextIdx = Math.min(
                SUITE_STAGES.length - 1,
                Math.floor(self.progress * SUITE_STAGES.length)
              );
              setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          });
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToStage = (index) => {
    setActiveIndex(index);
    const st = triggerRef.current;
    if (st) {
      const targetProgress = (index + 0.15) / SUITE_STAGES.length;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      scrollTo(targetScroll, { duration: 0.85 });
    }
  };

  const activeStage = SUITE_STAGES[activeIndex];

  return (
    <section id="suite" ref={sectionRef} className="suite-section">
      <div className="container">
        {/* Mobile & Tablet Compact Header + Horizontal Scrubber + Full Readable Stage Card */}
        <div className="suite-mobile-top">
          <div className="suite-header suite-header-mobile">
            <span className="eyebrow-pill">
              <Heart size={12} color="#e6748e" fill="#e6748e" />
              How HeartSync Works
            </span>
            <h2>
              From first spark to{' '}
              <span className="gradient-text">unforgettable date.</span>
            </h2>
          </div>

          <div className="mobile-stage-pills" role="tablist" aria-label="How HeartSync Works steps">
            {SUITE_STAGES.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`mobile-stage-pill ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => jumpToStage(idx)}
              >
                {MOBILE_SHORT_LABELS[idx]}
              </button>
            ))}
          </div>

          <div className="mobile-rail-track" aria-hidden="true">
            <div ref={mobileBarFillRef} className="mobile-rail-fill" />
          </div>

          <div key={activeStage.id} className="mobile-active-stage-card">
            <div className="step-eyebrow">{activeStage.eyebrow}</div>
            <div className="step-title">{activeStage.title}</div>
            <p className="mobile-active-desc">{activeStage.description}</p>
          </div>
        </div>

        <div className="suite-grid">
          {/* Desktop Left Column */}
          <div className="suite-left-col">
            <div className="suite-header suite-header-desktop">
              <span className="eyebrow-pill">
                <Heart size={13} color="#e6748e" fill="#e6748e" />
                How HeartSync Works
              </span>
              <h2>
                From first spark to{' '}
                <span className="gradient-text">unforgettable date.</span>
              </h2>
            </div>

            <div className="suite-steps-wrap">
              <div className="suite-rail-track" aria-hidden="true">
                <div ref={railFillRef} className="suite-rail-fill" />
              </div>

              {SUITE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    className={`suite-step-card ${isActive ? 'active' : ''}`}
                    onClick={() => jumpToStage(idx)}
                  >
                    <div className="step-eyebrow">{stage.eyebrow}</div>
                    <div className="step-title">{stage.title}</div>
                    <p className="step-desc">{stage.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Cross-Fading Studio Viewport */}
          <div className="studio-viewport">
            <div className="studio-topbar">
              <div className="studio-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="studio-model-pill">{activeStage.model}</span>
            </div>

            <div className="studio-canvas">
              {SUITE_STAGES.map((stage, idx) => (
                <div
                  key={stage.id}
                  className={`studio-slide ${idx === activeIndex ? 'active' : ''}`}
                  style={{ background: stage.fallbackGradient }}
                >
                  <img src={stage.image} alt={stage.title} />
                </div>
              ))}
            </div>

            <div className="studio-hud">
              <div className="studio-prompt-box">
                <MessageCircleHeart
                  size={15}
                  color="#e6748e"
                  style={{ flexShrink: 0 }}
                />
                <span>{activeStage.prompt}</span>
              </div>

              <div className="studio-metrics">
                <div className="metric-chip">
                  <div className="metric-label">Pace</div>
                  <div className="metric-value">{activeStage.preset}</div>
                </div>
                <div className="metric-chip">
                  <div className="metric-label">Detail</div>
                  <div className="metric-value">{activeStage.resolution}</div>
                </div>
                <div className="metric-chip">
                  <div className="metric-label">Status</div>
                  <div className="metric-value">{activeStage.renderTime}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
