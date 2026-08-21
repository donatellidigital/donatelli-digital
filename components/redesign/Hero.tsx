'use client';

import Image from 'next/image';
import { Icon } from '@iconify/react';

export default function Hero({
  onOpenContact
}: {
  onOpenContact: () => void;
}) {
  return (
    <section
      id="top"
      className="studio-grain relative min-h-[92svh] border-b border-ink/20 px-5 pb-14 pt-28 md:px-10 md:pb-20 md:pt-40"
    >
      <div className="relative mx-auto grid min-h-[calc(92svh-11rem)] max-w-[1440px] grid-cols-1 items-end gap-12 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-8 lg:pb-10">
          <p
            data-motion="reveal"
            className="mb-7 max-w-sm text-base font-medium leading-relaxed text-secondary"
          >
            Strategy, design, development, and ongoing website care for brands
            that have outgrown looking like everyone else.
          </p>

          <h1
            data-motion="reveal"
            className="w-full max-w-6xl text-[clamp(2.25rem,8vw,7.4rem)] font-black leading-[0.88]"
          >
            <span className="block">Craft moves</span>
            <span className="block text-coral">brands forward.</span>
          </h1>

          <div data-motion="reveal" className="mt-10 flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex min-h-12 items-center gap-3 bg-acid px-6 font-bold text-ink transition-colors hover:bg-ink hover:text-white-soft"
            >
              View selected work
              <Icon
                icon="lucide:arrow-down"
                width={18}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex min-h-12 items-center border border-ink bg-paper px-6 font-bold text-ink transition-colors hover:bg-sky"
            >
              Discuss your project
            </button>
          </div>

          <p
            data-motion="reveal"
            className="mt-6 max-w-xl border-l-4 border-coral pl-4 text-sm font-semibold leading-relaxed text-secondary md:text-base"
          >
            Custom websites and fully managed monthly plans, shaped around how
            you want to invest.
          </p>
        </div>

        <div className="relative min-h-[320px] lg:col-span-4 lg:min-h-[580px]">
          <div
            data-motion="hero-media"
            className="absolute inset-0 overflow-hidden bg-ink"
          >
            <Image
              src="https://images.unsplash.com/photo-1717169375815-607a9a72a114?auto=format&fit=crop&fm=jpg&q=80&w=1600"
              alt="Boston Harbor with sailboats and the city skyline at golden hour"
              fill
              priority
              sizes="(min-width: 1024px) 33vw, 100vw"
              quality={65}
              className="object-cover grayscale contrast-125 transition-transform duration-700 ease-out hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-ink p-5 text-sm text-white-soft">
              <span>Independent digital studio</span>
            </div>
          </div>
          <div className="absolute -left-5 top-7 h-20 w-5 bg-acid md:-left-8 md:w-8" />
          <div className="absolute -bottom-5 right-5 h-10 w-28 bg-sky md:-bottom-7" />
        </div>
      </div>
    </section>
  );
}
