'use client';

import { Icon } from '@iconify/react';

export default function StudioNav({
  onOpenContact
}: {
  onOpenContact: () => void;
}) {
  return (
    <header className="absolute inset-x-0 top-0 z-40 px-5 pt-5 md:px-10 md:pt-7">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between border-b border-ink/20 pb-4">
        <a
          href="#top"
          aria-label="Donatelli Digital home"
          className="text-[0.95rem] font-black uppercase"
        >
          Donatelli Digital
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <a className="transition-colors hover:text-coral" href="#work">
            Work
          </a>
          <a className="transition-colors hover:text-coral" href="#process">
            Process
          </a>
          <a className="transition-colors hover:text-coral" href="#services">
            Services
          </a>
          <a
            className="transition-colors hover:text-coral"
            href="#ways-to-work"
          >
            Plans
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="group inline-flex h-10 items-center gap-2 bg-ink px-4 text-sm font-bold text-white-soft transition-colors hover:bg-coral hover:text-ink"
        >
          Start a project
          <Icon
            icon="lucide:arrow-up-right"
            width={16}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </button>
      </nav>
    </header>
  );
}
