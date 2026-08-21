'use client';

import { Icon } from '@iconify/react';

type WorkModel = {
  title: string;
  line: string;
  description: string;
  items: string[];
  note: string;
  cta: string;
  tone: string;
};

const workModels: WorkModel[] = [
  {
    title: 'Custom project',
    line: 'Own it outright.',
    description:
      'Best for established businesses that want to invest in a custom website and own the finished build as a traditional project.',
    items: [
      'Custom strategy and design',
      'Custom development',
      'Full website launch',
      'Optional ongoing support'
    ],
    note: 'Scoped as a traditional project.',
    cta: 'Start a project',
    tone: 'bg-ink text-white-soft'
  },
  {
    title: 'Managed website',
    line: 'We build it. We manage it.',
    description:
      'Best for businesses that want a professional website with a lower upfront commitment and one person handling the technical details.',
    items: [
      'Website build',
      'Hosting and SSL',
      'Maintenance and updates',
      'Technical SEO foundation',
      'Analytics setup',
      'Minor text and image updates',
      'Ongoing website support'
    ],
    note: 'Structured as an ongoing care plan.',
    cta: 'Ask about managed plans',
    tone: 'bg-white-soft text-ink'
  }
];

export default function WaysToWork({
  onOpenContact
}: {
  onOpenContact: () => void;
}) {
  return (
    <section
      id="ways-to-work"
      className="bg-paper px-5 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p
              data-motion="reveal"
              className="mb-5 text-sm font-black uppercase tracking-[0.16em] text-coral"
            >
              Ways to work together
            </p>
            <h2
              data-motion="words"
              className="max-w-5xl text-[clamp(3rem,7vw,7rem)] font-black leading-[0.9]"
            >
              Start where the business is.
            </h2>
          </div>
          <p
            data-motion="reveal"
            className="max-w-md text-lg leading-relaxed text-secondary lg:col-span-4 lg:col-start-9"
          >
            Some clients want a custom project. Others need a professional site
            without a large upfront website expense. Both can still feel
            considered, durable, and unmistakably Donatelli.
          </p>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          {workModels.map((model, index) => (
            <article
              key={model.title}
              data-motion="reveal"
              className={`${model.tone} flex min-h-[620px] flex-col justify-between p-7 md:p-10 ${
                index === 0
                  ? 'lg:col-span-5 lg:mt-24'
                  : 'border-2 border-ink lg:col-span-7'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-6 border-b border-current/25 pb-6">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.14em] opacity-70">
                      {model.title}
                    </p>
                    <h3 className="mt-4 text-[clamp(2.4rem,5vw,5.5rem)] font-black leading-[0.92]">
                      {model.line}
                    </h3>
                  </div>
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center ${
                      index === 0 ? 'bg-acid text-ink' : 'bg-coral text-ink'
                    }`}
                  >
                    <Icon icon="lucide:arrow-up-right" width={22} />
                  </span>
                </div>

                <p className="mt-8 max-w-2xl text-lg leading-relaxed opacity-75">
                  {model.description}
                </p>

                <ul className="mt-10 grid gap-3 text-sm font-semibold md:grid-cols-2">
                  {model.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 bg-current" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 flex flex-col gap-6 border-t border-current/25 pt-7 md:flex-row md:items-end md:justify-between">
                <p className="max-w-xs text-[clamp(1.45rem,2vw,2.15rem)] font-black leading-tight">
                  {model.note}
                </p>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className={`group inline-flex min-h-12 w-fit items-center gap-3 px-5 font-bold transition-colors ${
                    index === 0
                      ? 'bg-white-soft text-ink hover:bg-coral'
                      : 'bg-ink text-white-soft hover:bg-acid hover:text-ink'
                  }`}
                >
                  {model.cta}
                  <Icon
                    icon="lucide:arrow-right"
                    width={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div
          data-motion="reveal"
          className="mt-4 flex flex-col gap-4 border-t border-ink/25 pt-5 text-sm leading-relaxed text-secondary md:flex-row md:items-center md:justify-between"
        >
          <p>Pricing is discussed after scope and website requirements are clear.</p>
          <p>
            Monthly plans do not include unlimited development, complex
            integrations, e-commerce, advanced SEO, or custom applications
            unless scoped separately.
          </p>
        </div>
      </div>
    </section>
  );
}
