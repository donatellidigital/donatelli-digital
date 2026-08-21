'use client';

import Image from 'next/image';
import { Icon } from '@iconify/react';

const services = [
  {
    title: 'Strategy',
    detail: 'Positioning, audience clarity, messaging, and content structure.',
    image: 'https://picsum.photos/seed/strategy-material/900/1200',
    glow: 'group-hover:border-acid group-hover:shadow-[0_0_42px_rgba(223,255,69,0.42)]'
  },
  {
    title: 'Identity',
    detail: 'Visual direction, typography, color, and flexible brand systems.',
    image: 'https://picsum.photos/seed/identity-form/900/1200',
    glow: 'group-hover:border-sky group-hover:shadow-[0_0_42px_rgba(154,185,255,0.42)]'
  },
  {
    title: 'Digital',
    detail:
      'Editorial web design, responsive interaction, conversion flow, and managed website plans for smaller teams.',
    image: 'https://picsum.photos/seed/digital-surface/900/1200',
    glow: 'group-hover:border-coral group-hover:shadow-[0_0_42px_rgba(255,122,89,0.42)]'
  },
  {
    title: 'Build',
    detail:
      'Performant front-end development, SEO foundations, launch, hosting, maintenance, and support.',
    image: 'https://picsum.photos/seed/build-structure/900/1200',
    glow: 'group-hover:border-white-soft group-hover:shadow-[0_0_42px_rgba(255,254,250,0.34)]'
  }
];

export default function ServiceAccordion({
  onOpenContact
}: {
  onOpenContact: () => void;
}) {
  return (
    <section
      id="services"
      className="bg-paper px-5 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2
            data-motion="words"
            className="max-w-4xl text-[clamp(3rem,7vw,6.8rem)] font-black leading-[0.92]"
          >
            One studio. Two ways in.
          </h2>
          <button
            type="button"
            onClick={onOpenContact}
            className="group inline-flex w-fit items-center gap-3 border-b-2 border-ink pb-2 font-bold transition-colors hover:border-coral hover:text-coral"
          >
            Scope your project
            <Icon
              icon="lucide:arrow-right"
              width={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        <div className="flex flex-col gap-3 md:h-[560px] md:flex-row">
          {services.map((service) => (
            <article
              key={service.title}
              data-motion="reveal"
              className="group relative min-h-80 flex-1 overflow-visible hover:z-20"
            >
              <div
                className={`absolute inset-0 overflow-hidden border-[3px] border-transparent bg-ink shadow-none transition-[left,right,transform,border-color,box-shadow] duration-700 ease-out group-hover:z-10 group-hover:scale-[1.02] md:group-hover:-left-8 md:group-hover:-right-8 md:group-hover:scale-100 ${service.glow}`}
              >
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/45" />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 min-h-40 p-6 text-white-soft md:p-8">
                <h3 className="text-3xl font-black md:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-sm translate-y-3 text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-base">
                  {service.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
