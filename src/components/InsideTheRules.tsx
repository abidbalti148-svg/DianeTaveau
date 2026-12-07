import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { BOOKS, BookItem } from '../data/authorData';

gsap.registerPlugin(ScrollTrigger);

const TOP_BULBS = Array.from({ length: 14 });
const SIDE_BULBS = Array.from({ length: 7 });

interface InsideTheRulesProps {
  onSelectBook: (book: BookItem) => void;
}

export function InsideTheRules({ onSelectBook }: InsideTheRulesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bulbRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyBulbState = (el: HTMLSpanElement, isOn: boolean) => {
      if (isOn) {
        el.style.opacity = '1';
        el.style.transform = 'scale(1)';
        el.style.backgroundColor = '#FFF8D6';
        el.style.boxShadow =
          '0 0 10px 3px rgba(253, 210, 74, 0.95), 0 0 20px 6px rgba(249, 189, 11, 0.55)';
      } else {
        el.style.opacity = '0.32';
        el.style.transform = 'scale(0.84)';
        el.style.backgroundColor = '#5E420E';
        el.style.boxShadow = '0 0 2px 0 rgba(249, 189, 11, 0.12)';
      }
    };

    if (prefersReduced) {
      bulbRefs.current.forEach((el) => {
        if (el) applyBulbState(el, true);
      });
      return;
    }

    const panel = panelRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!panel || !viewport || !track) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.from(panel, {
        opacity: 0,
        y: 28,
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: panel,
          start: 'top 84%',
          once: true,
          refreshPriority: -3,
        },
      });

      const updateBulbsOnScroll = (progress: number) => {
        const step = Math.floor(progress * 28);
        bulbRefs.current.forEach((el, index) => {
          if (!el) return;
          const isOn = (index + step) % 2 === 0;
          applyBulbState(el, isOn);
        });
      };

      updateBulbsOnScroll(0);

      // Desktop: pin marquee showcase and glide horizontally across all 3 books
      mm.add('(min-width: 1024px)', () => {
        gsap.to(track, {
          x: () => {
            const container = track.parentElement;
            if (!container) return 0;
            return -(track.scrollWidth - container.clientWidth);
          },
          ease: 'none',
          scrollTrigger: {
            trigger: viewport,
            start: 'top top',
            end: () => `+=${Math.round(window.innerWidth * 2)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: -3,
            onUpdate: (self) => {
              updateBulbsOnScroll(self.progress);
              const idx = Math.min(BOOKS.length - 1, Math.round(self.progress * (BOOKS.length - 1)));
              setActiveIndex(idx);
            },
          },
        });
      });

      // Mobile / Tablet: gentle horizontal slide-in per book card as user scrolls down
      mm.add('(max-width: 1023px)', () => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
          refreshPriority: -3,
          onUpdate: (self) => {
            updateBulbsOnScroll(self.progress);
          },
        });

        slideRefs.current.forEach((slide, idx) => {
          if (!slide || idx === 0) return;
          gsap.fromTo(
            slide,
            { x: 42, opacity: 0.15 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: slide,
                start: 'top 88%',
                end: 'top 42%',
                scrub: 0.5,
                invalidateOnRefresh: true,
                refreshPriority: -3,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Bulb index offsets: Left (0..6), Top (7..20), Right (21..27)
  const setBulbRef = (globalIndex: number) => (el: HTMLSpanElement | null) => {
    bulbRefs.current[globalIndex] = el;
  };

  return (
    <section
      ref={sectionRef}
      id="inside-the-rules"
      aria-label="Featured Books Showcase"
      className="relative py-10 sm:py-16 lg:py-0 overflow-x-clip"
    >
      <div
        ref={viewportRef}
        className="w-full lg:h-screen lg:pt-14 lg:flex lg:items-center px-4 sm:px-8 lg:px-14"
      >
        <div
          ref={panelRef}
          className="relative z-10 w-full max-w-6xl mx-auto overflow-hidden rounded-sm border-[8px] sm:border-[10px] border-[#C9952C] bg-[#160410] shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
        >
          {/* Clean borderless theatre auditorium artwork background */}
          <img
            src="/assets/extracted/theatre-auditorium-inner.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Measured crimson/dark contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1a050b]/85 via-[#180612]/72 to-[#0b0614]/84"
          />

          {/* TOP MARQUEE BULBS */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 sm:inset-x-10 top-1 sm:top-1.5 z-20 flex items-center justify-between"
          >
            {TOP_BULBS.map((_, i) => (
              <span
                key={`top-${i}`}
                ref={setBulbRef(SIDE_BULBS.length + i)}
                className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full transition-[opacity,transform,background-color,box-shadow] duration-150"
              />
            ))}
          </div>

          {/* LEFT MARQUEE BULBS */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1 sm:left-1.5 inset-y-8 sm:inset-y-10 z-20 flex flex-col items-center justify-between"
          >
            {SIDE_BULBS.map((_, i) => (
              <span
                key={`left-${i}`}
                ref={setBulbRef(SIDE_BULBS.length - 1 - i)}
                className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full transition-[opacity,transform,background-color,box-shadow] duration-150"
              />
            ))}
          </div>

          {/* RIGHT MARQUEE BULBS */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1 sm:right-1.5 inset-y-8 sm:inset-y-10 z-20 flex flex-col items-center justify-between"
          >
            {SIDE_BULBS.map((_, i) => (
              <span
                key={`right-${i}`}
                ref={setBulbRef(SIDE_BULBS.length + TOP_BULBS.length + i)}
                className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full transition-[opacity,transform,background-color,box-shadow] duration-150"
              />
            ))}
          </div>

          {/* Horizontal 3-book track inside the marquee frame */}
          <div className="relative z-10 w-full overflow-hidden">
            <div
              ref={trackRef}
              className="flex flex-col lg:flex-row lg:w-[300%] lg:flex-nowrap divide-y lg:divide-y-0 divide-white/15 will-change-transform"
            >
              {BOOKS.map((book, idx) => (
                <div
                  key={book.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className="w-full lg:w-1/3 lg:shrink-0 px-7 py-10 sm:px-14 sm:py-12 lg:px-16 lg:py-12 xl:py-14"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left: Book Name, Conversational Content & Single CTA */}
                    <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                      <div>
                        <p className="text-xs tracking-[0.22em] uppercase text-[#C99D38] font-semibold mb-2.5">
                          Book 0{idx + 1} of 0{BOOKS.length} · {book.subtitle}
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] text-white leading-[1.1]">
                          {book.title}
                        </h2>
                      </div>

                      <div className="space-y-4 text-sm sm:text-base lg:text-[17px] text-white leading-relaxed max-w-xl">
                        {book.showcaseParagraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectBook(book)}
                          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F9BD0B] hover:bg-[#ffd03b] text-[#111111] font-semibold text-xs sm:text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                        >
                          {book.showcaseCta}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Right: Matching Book Cover */}
                    <div className="lg:col-span-5 flex items-center justify-center relative">
                      <div
                        aria-hidden="true"
                        className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#F9BD0B]/15 blur-3xl pointer-events-none"
                      />
                      <img
                        src={book.coverSrc}
                        alt={`${book.title} book cover`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="relative z-10 w-44 sm:w-56 lg:w-auto lg:h-[400px] xl:h-[440px] object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.92)]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop book progress indicators inside bottom of frame */}
          <div
            aria-hidden="true"
            className="hidden lg:flex relative z-10 items-center justify-center gap-6 pb-5 pt-1 text-xs tracking-[0.18em] uppercase"
          >
            {BOOKS.map((book, idx) => (
              <div
                key={book.id}
                className={`flex items-center gap-2 transition-colors duration-200 ${
                  activeIndex === idx ? 'text-[#F9BD0B] font-semibold' : 'text-white/45'
                }`}
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    activeIndex === idx ? 'w-6 bg-[#F9BD0B]' : 'w-1.5 bg-white/35'
                  }`}
                />
                <span>{book.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
