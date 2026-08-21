import { Icon } from '@iconify/react';

const steps = [
  {
    title: 'Find the signal',
    text: 'We uncover what makes the offer matter, where the current story breaks down, and what the audience needs to believe.',
    icon: 'lucide:scan-search',
    color: 'bg-acid text-ink'
  },
  {
    title: 'Shape the system',
    text: 'Positioning, content hierarchy, visual language, and interaction patterns become one coherent direction.',
    icon: 'lucide:panels-top-left',
    color: 'bg-sky text-ink'
  },
  {
    title: 'Build the experience',
    text: 'Design and development move together, keeping the original idea intact from prototype through responsive code.',
    icon: 'lucide:code-xml',
    color: 'bg-coral text-ink'
  },
  {
    title: 'Launch with clarity',
    text: 'We refine performance, accessibility, and handoff details so the new system is ready to work from day one.',
    icon: 'lucide:circle-check-big',
    color: 'bg-white-soft text-ink'
  },
  {
    title: 'Support what is live',
    text: 'Managed clients can keep hosting, maintenance, updates, monitoring, and small content improvements with Donatelli after launch.',
    icon: 'lucide:life-buoy',
    color: 'bg-acid text-ink'
  }
];

export default function ProcessStack() {
  return (
    <section
      id="process"
      className="bg-ink px-5 py-32 text-white-soft md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-20 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <h2
            data-motion="words"
            className="max-w-4xl text-[clamp(3rem,7vw,7rem)] font-black leading-[0.9]"
          >
            Momentum without the mess.
          </h2>
          <p
            data-motion="reveal"
            className="max-w-sm text-lg leading-relaxed text-white/60"
          >
            A direct, collaborative process that keeps decisions visible and
            the work moving.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          {steps.map((step, index) => (
            <article
              key={step.title}
              data-motion="stack"
              className={`mb-8 grid min-h-[360px] gap-10 border border-ink p-7 md:sticky md:grid-cols-12 md:p-12 ${step.color}`}
              style={{ top: `${5 + index * 1.25}rem` }}
            >
              <div className="md:col-span-2">
                <Icon icon={step.icon} width={42} />
              </div>
              <div className="flex flex-col justify-between md:col-span-10">
                <h3 className="max-w-3xl text-[clamp(2.4rem,5vw,5.4rem)] font-black leading-[0.95]">
                  {step.title}
                </h3>
                <p className="mt-12 max-w-xl text-lg leading-relaxed">
                  {step.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
