'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@iconify/react';

const testimonials = [
  {
    quote:
      'The new website completely elevated our online presence. We started getting better inquiries almost immediately.',
    author: 'Turn It Up!',
    role: 'Band Manager'
  },
  {
    quote:
      'Since launching, our reach has grown and we have booked new gigs directly through the site.',
    author: 'Turn It Up!',
    role: 'Band Manager'
  },
  {
    quote:
      'The process was smooth from start to finish, and everything was delivered exactly as promised.',
    author: 'Turn It Up!',
    role: 'Band Manager'
  }
];

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  const move = (direction: number) => {
    setActiveIndex(
      (current) =>
        (current + direction + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="bg-sky px-5 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="text-lg font-bold">From the client</p>
            <div className="mt-8 flex gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous testimonial"
                className="flex h-12 w-12 items-center justify-center border border-ink bg-transparent transition-colors hover:bg-ink hover:text-white-soft"
              >
                <Icon icon="lucide:arrow-left" width={20} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next testimonial"
                className="flex h-12 w-12 items-center justify-center bg-ink text-white-soft transition-colors hover:bg-acid hover:text-ink"
              >
                <Icon icon="lucide:arrow-right" width={20} />
              </button>
            </div>
          </div>

          <div className="min-h-[390px] md:col-span-9">
            <AnimatePresence mode="wait">
              <motion.figure
                key={activeIndex}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex min-h-[390px] flex-col justify-between border-t-2 border-ink pt-8"
              >
                <blockquote className="text-[clamp(2.3rem,5vw,5.2rem)] font-bold leading-[1.02]">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-12 flex items-center gap-4">
                  <span className="h-12 w-12 bg-coral" />
                  <span>
                    <strong className="block">{active.author}</strong>
                    <span className="text-secondary">{active.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
