import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarHeart, Heart, MessageCircleHeart } from 'lucide-react';
import { SUITE_STAGES } from '../data/showcaseData';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

const MOBILE_SHORT_LABELS = ['01 Vibe', '02 Voice', '03 Dates', '04 Safe'];
const STAGE_THRESHOLDS = [0, 0.18, 0.46, 0.74];
const STAGE_JUMP_TARGETS = [0.04, 0.28, 0.56, 0.86];

function getStageFromProgress(p) {
  for (let i = STAGE_THRESHOLDS.length - 1; i >= 0; i--) {
    if (p >= STAGE_THRESHOLDS[i]) return i;
  }
  return 0;
}

export default function PinnedSuiteSection() {
  const sectionRef = useRef(null);
  const railFillRef = useRef(null);
  const mobileBarFillRef = useRef(null);
  const triggerRef = useRef(null);
  const isJumpingRef = useRef(false);
  const jumpTimerRef = useRef(null);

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
            end: isDesktop ? '+=135%' : '+=120%',
            pin: true,
            scrub: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (railFillRef.current) {
                railFillRef.current.style.transform = `scaleY(${p})`;
              }
              if (mobileBarFillRef.current) {
                mobileBarFillRef.current.style.transform = `scaleX(${p})`;
              }

              if (!isJumpingRef.current) {
                const nextIdx = getStageFromProgress(p);
                setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
              }
            },
          });
        }
      );
    }, sectionRef);

    return () => {
      clearTimeout(jumpTimerRef.current);
      ctx.revert();
    };
  }, []);

  const jumpToStage = (index) => {
    setActiveIndex(index);
    const st = triggerRef.current;
    if (st) {
      isJumpingRef.current = true;
      clearTimeout(jumpTimerRef.current);
      const targetProgress = STAGE_JUMP_TARGETS[index] ?? 0;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      scrollTo(targetScroll, { duration: 0.55 });
      jumpTimerRef.current = setTimeout(() => {
        isJumpingRef.current = false;
      }, 600);
    }
  };

  const activeStage = SUITE_STAGES[activeIndex];

  return (
    <section id="suite" ref={sectionRef} className="suite-section">
      <div className="container">
        {/* Mobile & Tablet Compact Header + Horizontal Scrubber + Active Stage Card */}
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

          <div
            className="mobile-stage-pills"
            role="tablist"
            aria-label="How HeartSync Works steps"
          >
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

          <div className="mobile-active-stage-card">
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
                    <div className="step-desc-grid">
                      <div className="step-desc-inner">
                        <p className="step-desc">{stage.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 3D Spiral Desk-Calendar Flip-Up Pad */}
          <div className="calendar-pad-wrap">
            <div className="calendar-binder">
              <div className="calendar-binder-row">
                <div className="calendar-date-chip">
                  <CalendarHeart size={15} color="#e6748e" />
                  <span>{activeStage.calendarDate}</span>
                </div>
                <span className="studio-model-pill">{activeStage.model}</span>
              </div>
            </div>

            {/* Zero-height hinge seam so spiral rings straddle binder & flipping page at all screen sizes */}
            <div className="calendar-rings-seam" aria-hidden="true">
              <div className="calendar-rings">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="calendar-deck">
              {SUITE_STAGES.map((stage, idx) => {
                let sheetState = 'upcoming-deep';
                if (idx < activeIndex) sheetState = 'flipped-up';
                else if (idx === activeIndex) sheetState = 'active';
                else if (idx === activeIndex + 1) sheetState = 'upcoming-next';

                return (
                  <article
                    key={stage.id}
                    className={`calendar-sheet ${sheetState}`}
                    style={{ zIndex: (SUITE_STAGES.length - idx) * 10 }}
                    aria-hidden={idx !== activeIndex}
                  >
                    <div className="sheet-front">
                      <div
                        className="studio-canvas"
                        style={{ background: stage.fallbackGradient }}
                      >
                        <img src={stage.image} alt={stage.title} />
                      </div>

                      <div className="studio-hud">
                        <div className="studio-prompt-box">
                          <MessageCircleHeart
                            size={15}
                            color="#e6748e"
                            style={{ flexShrink: 0 }}
                          />
                          <span>{stage.prompt}</span>
                        </div>

                        <div className="studio-metrics">
                          <div className="metric-chip">
                            <div className="metric-label">Pace</div>
                            <div className="metric-value">{stage.preset}</div>
                          </div>
                          <div className="metric-chip">
                            <div className="metric-label">Detail</div>
                            <div className="metric-value">{stage.resolution}</div>
                          </div>
                          <div className="metric-chip">
                            <div className="metric-label">Status</div>
                            <div className="metric-value">{stage.renderTime}</div>
                          </div>
                        </div>
                      </div>

                      <div className="sheet-flip-lighting" aria-hidden="true" />
                    </div>

                    {/* Warm cream cardstock backside visible as the sheet flips past 90deg */}
                    <div className="sheet-back" aria-hidden="true">
                      <Heart size={28} color="rgba(230, 116, 142, 0.28)" />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
