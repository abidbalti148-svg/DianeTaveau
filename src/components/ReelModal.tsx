import { useEffect, useState } from 'react';
import { X, Film, Camera, Mail } from 'lucide-react';

interface ReelModalProps {
  open: boolean;
  onClose: () => void;
}

const STAGE_GALLERY = [
  {
    id: 'stage-desk',
    title: 'Onstage Performance & Direction',
    caption:
      'From intimate character scenes to full musical staging, Diane brings warmth, timing, and heart to every cue.',
    src: '/assets/extracted/stage-desk.webp',
    alt: 'Diane Taveau performing onstage beside a vintage desk and radio',
  },
  {
    id: 'school-cast',
    title: 'Ensemble Cast & Rehearsal Room',
    caption:
      'Guiding actors of every age to trust their instincts, listen onstage, and shine together on opening night.',
    src: '/assets/extracted/school-cast.webp',
    alt: 'Diane Taveau and fellow cast members in blue stage suits in front of a red theatre curtain',
  },
];

export function ReelModal({ open, onClose }: ReelModalProps) {
  const [activeTab, setActiveTab] = useState<'reel' | 'stills'>('reel');
  const [stillIndex, setStillIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    setActiveTab('reel');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const currentStill = STAGE_GALLERY[stillIndex];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reel-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#111111] border border-white/15 rounded-2xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C99D38] font-semibold">
              Theatre Work
            </p>
            <h3
              id="reel-modal-title"
              className="font-serif text-xl sm:text-2xl text-white leading-tight mt-0.5"
            >
              Stage &amp; Directing Reel
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('reel')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'reel'
                    ? 'bg-[#F9BD0B] text-[#111111]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                Stage Reel
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('stills')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'stills'
                    ? 'bg-[#F9BD0B] text-[#111111]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                Stage Stills
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close stage reel"
              className="w-10 h-10 flex items-center justify-center rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F9BD0B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile switcher */}
        <div className="sm:hidden flex items-center gap-2 px-5 pt-4">
          <button
            type="button"
            onClick={() => setActiveTab('reel')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-colors ${
              activeTab === 'reel'
                ? 'bg-[#F9BD0B] text-[#111111]'
                : 'bg-white/5 text-zinc-300'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            Stage Reel
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('stills')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-colors ${
              activeTab === 'stills'
                ? 'bg-[#F9BD0B] text-[#111111]'
                : 'bg-white/5 text-zinc-300'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            Stage Stills
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {activeTab === 'reel' ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-white/10">
              <video
                src="/assets/extracted/hero-reveal-scrub-v3.mp4"
                poster="/assets/extracted/hero-reveal-poster-v3.webp"
                controls
                autoPlay
                playsInline
                loop
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-white/10">
                <img
                  src={currentStill.src}
                  alt={currentStill.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-5">
                  <h4 className="font-serif text-lg sm:text-xl text-white">
                    {currentStill.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-200 mt-1 max-w-2xl">
                    {currentStill.caption}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {STAGE_GALLERY.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStillIndex(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      stillIndex === idx
                        ? 'bg-[#F9BD0B] text-[#111111]'
                        : 'bg-white/10 text-zinc-200 hover:bg-white/15'
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/10">
            <div className="space-y-1">
              <p className="text-sm text-white font-medium">
                Currently directing <span className="text-[#F9BD0B]">The Last 5 Years</span> and premiering{' '}
                <span className="text-[#F9BD0B]">The Dynamo Club</span>
              </p>
              <p className="text-xs text-zinc-400">
                Interested in directing availability, speaking, or theatre inquiries? Reach out anytime.
              </p>
            </div>

            <a
              href="mailto:taveaudiane@gmail.com?subject=Theatre%20%26%20Directing%20Inquiry"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F9BD0B] hover:bg-[#ffd03b] text-[#111111] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Mail className="w-4 h-4" />
              Book or Inquire
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
