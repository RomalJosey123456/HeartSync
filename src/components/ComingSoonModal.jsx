import { useEffect } from 'react';
import { Heart, X } from 'lucide-react';
import { useSmoothScroll } from '../scroll/SmoothScrollProvider';

export default function ComingSoonModal({ open, onClose }) {
  const { lenisRef } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;

    lenisRef.current?.stop();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      lenisRef.current?.start();
    };
  }, [open, onClose, lenisRef]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coming-soon-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close popup"
        >
          <X size={18} />
        </button>

        <div className="modal-icon">
          <Heart size={24} color="#fff" fill="#fff" />
        </div>

        <h2 id="coming-soon-title" className="modal-title">
          HeartSync is <span className="gradient-text">arriving soon.</span>
        </h2>

        <p className="modal-body">
          We&apos;re putting the finishing touches on HeartSync. Stay tuned —
          your next great connection is just around the corner.
        </p>

        <button type="button" className="btn-primary" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}
