import Image from 'next/image';

const capabilities = [
  'Positioning',
  'Narrative systems',
  'Conversion architecture',
  'Managed care'
];

export default function CapabilityGrid() {
  const marqueeItems = [
    'Strategy',
    'Brand systems',
    'Web design',
    'Development',
    'SEO foundations',
    'Hosting',
    'Website care'
  ];

  return (
    <>
      <section className="px-5 py-32 md:px-10 md:py-48">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2
              data-motion="words"
              className="max-w-4xl text-[clamp(2.5rem,6vw,5.8rem)] font-black leading-[0.95]"
            >
              Clear thinking, made visible.
            </h2>
            <p
              data-motion="reveal"
              className="max-w-sm text-lg leading-relaxed text-secondary"
            >
              We connect the strategic idea to every screen, interaction, and
              line of code, then keep the website stable when the work calls
              for ongoing care.
            </p>
          </div>

          <div className="grid grid-flow-dense grid-cols-1 gap-3 md:auto-rows-[22rem] md:grid-cols-12">
            <article
              data-motion="reveal"
              className="flex min-h-80 flex-col justify-between bg-ink p-7 text-white-soft md:col-span-8 md:row-span-1 md:p-10"
            >
              <p className="max-w-2xl text-[clamp(2rem,4vw,4.4rem)] font-bold leading-[1.02]">
                Strategy with enough edge to become an experience.
              </p>
              <div className="grid grid-cols-2 border-t border-white/20 pt-5 text-sm text-white/70 md:flex md:items-center md:justify-between md:gap-0">
                {capabilities.map((item) => (
                  <span
                    key={item}
                    className="relative pr-5 md:flex-1 md:not-last:border-r md:not-last:border-white/15 md:not-first:pl-8"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>

            <article
              data-motion="image"
              className="group relative min-h-80 overflow-hidden bg-coral md:col-span-4 md:row-span-1"
            >
              <Image
                src="https://picsum.photos/seed/brand-object/900/1100"
                alt="Sculptural brand object"
                fill
                sizes="(min-width: 1440px) 440px, (min-width: 768px) 33vw, 100vw"
                quality={65}
                className="object-cover grayscale mix-blend-luminosity transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <p className="absolute inset-x-5 bottom-5 bg-coral p-4 text-xl font-bold">
                Distinct by design
              </p>
            </article>

            <article
              data-motion="reveal"
              className="flex min-h-80 flex-col justify-between bg-acid p-7 md:col-span-4 md:row-span-1 md:p-10"
            >
              <p className="text-2xl font-bold">Built for the second look.</p>
              <p className="text-[clamp(3.3rem,7vw,6rem)] font-black leading-none">
                End to end
              </p>
              <p className="max-w-xs text-sm leading-relaxed">
                One connected team from first question through launch, with
                support plans available after the site is live.
              </p>
            </article>

            <article
              data-motion="reveal"
              className="flex min-h-80 flex-col justify-between bg-sky p-7 md:col-span-8 md:row-span-1 md:p-10"
            >
              <p className="max-w-3xl text-[clamp(2rem,4vw,4.2rem)] font-bold leading-[1.02]">
                No template thinking. No handoff gaps. No mystery in the
                process, whether it is a project or a managed monthly plan.
              </p>
              <div className="flex items-center justify-between border-t border-ink/20 pt-5">
                <span className="font-bold">Clarity from kickoff to launch</span>
                <span className="h-3 w-3 bg-coral" />
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink bg-ink py-5 text-white-soft">
        <div className="marquee-track flex w-max">
          {[0, 1].map((loop) => (
            <div
              key={loop}
              className="flex shrink-0 items-center"
              aria-hidden={loop === 1}
            >
              {marqueeItems.map((item) => (
                <span
                  key={`${loop}-${item}`}
                  className="flex items-center text-xl font-bold md:text-2xl"
                >
                  <span className="px-8">{item}</span>
                  <span className="h-3 w-3 bg-acid" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
