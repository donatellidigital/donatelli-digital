'use client';

import { Icon } from '@iconify/react';

export default function FooterCta({
  onOpenContact
}: {
  onOpenContact: () => void;
}) {
  return (
    <footer className="bg-ink px-5 pb-8 pt-32 text-white-soft md:px-10 md:pt-48">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col items-start border-b border-white/20 pb-24">
          <h2
            data-motion="words"
            className="max-w-6xl text-[clamp(3.2rem,9vw,9rem)] font-black leading-[0.86]"
          >
            Make the next version matter.
          </h2>
          <button
            type="button"
            onClick={onOpenContact}
            data-motion="reveal"
            className="group mt-12 inline-flex min-h-14 items-center gap-4 bg-acid px-7 text-lg font-bold text-ink transition-colors hover:bg-coral"
          >
            Start a conversation
            <Icon
              icon="lucide:arrow-up-right"
              width={21}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </button>
        </div>

        <div className="flex flex-col justify-between gap-8 py-8 text-sm md:flex-row md:items-end">
          <div>
            <p className="font-black uppercase">Donatelli Digital</p>
            <p className="mt-2 text-white/50">
              Strategy, design, development, and website care.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-white/70">
            <a className="hover:text-acid" href="#top">
              Top
            </a>
            <a className="hover:text-acid" href="#work">
              Work
            </a>
            <a className="hover:text-acid" href="#services">
              Services
            </a>
            <a className="hover:text-acid" href="#ways-to-work">
              Ways to work
            </a>
          </div>
          <p className="text-white/50">
            &copy; {new Date().getFullYear()} Donatelli Digital
          </p>
        </div>
      </div>
    </footer>
  );
}
