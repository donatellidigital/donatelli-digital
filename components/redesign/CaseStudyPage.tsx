import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

export type CaseStudyData = {
  title: string;
  summary: string;
  tension: string;
  result: string;
  heroImage: string;
  detailImages: [string, string];
  disciplines: string[];
  deliverables: string[];
  nextProject: {
    title: string;
    href: string;
  };
};

export default function CaseStudyPage({ project }: { project: CaseStudyData }) {
  return (
    <main className="w-full max-w-full overflow-x-hidden bg-paper text-ink">
      <header className="px-5 pt-5 md:px-10 md:pt-7">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between border-b border-ink/20 pb-4">
          <Link href="/" className="text-[0.95rem] font-black uppercase">
            Donatelli Digital
          </Link>
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-sm font-bold"
          >
            Back to work
            <Icon
              icon="lucide:arrow-left"
              width={16}
              className="order-first transition-transform group-hover:-translate-x-1"
            />
          </Link>
        </nav>
      </header>

      <section className="px-5 pb-20 pt-24 md:px-10 md:pb-32 md:pt-36">
        <div className="mx-auto max-w-[1440px]">
          <h1 className="max-w-6xl text-[clamp(3.5rem,10vw,10rem)] font-black leading-[0.85]">
            {project.title}
          </h1>
          <div className="mt-14 grid gap-10 border-t border-ink pt-6 md:grid-cols-12">
            <p className="max-w-2xl text-xl leading-relaxed md:col-span-7 md:text-2xl">
              {project.summary}
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm md:col-span-4 md:col-start-9">
              <div>
                <strong className="mb-3 block">Disciplines</strong>
                {project.disciplines.map((item) => (
                  <span key={item} className="block text-secondary">
                    {item}
                  </span>
                ))}
              </div>
              <div>
                <strong className="mb-3 block">Deliverables</strong>
                {project.deliverables.map((item) => (
                  <span key={item} className="block text-secondary">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative h-[60svh] min-h-[440px] w-full overflow-hidden bg-ink md:h-[82svh]">
        <Image
          src={project.heroImage}
          alt={`${project.title} primary visual`}
          fill
          priority
          sizes="100vw"
          className="object-cover contrast-125"
        />
      </div>

      <section className="px-5 py-32 md:px-10 md:py-48">
        <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-12">
          <h2 className="text-[clamp(2.8rem,6vw,6rem)] font-black leading-[0.92] md:col-span-5">
            The tension worth solving.
          </h2>
          <p className="max-w-3xl text-[clamp(1.5rem,3vw,2.8rem)] font-medium leading-[1.18] md:col-span-6 md:col-start-7">
            {project.tension}
          </p>
        </div>
      </section>

      <section className="grid gap-3 bg-ink p-3 md:grid-cols-2">
        {project.detailImages.map((image, index) => (
          <div
            key={image}
            className="group relative aspect-[4/3] overflow-hidden bg-fog"
          >
            <Image
              src={image}
              alt={`${project.title} detail ${index + 1}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>
        ))}
      </section>

      <section className="bg-acid px-5 py-32 md:px-10 md:py-48">
        <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12">
          <h2 className="text-2xl font-black md:col-span-3">The result</h2>
          <p className="text-[clamp(2.5rem,6vw,6rem)] font-black leading-[0.98] md:col-span-9">
            {project.result}
          </p>
        </div>
      </section>

      <footer className="bg-ink px-5 py-24 text-white-soft md:px-10 md:py-32">
        <Link
          href={project.nextProject.href}
          className="group mx-auto flex max-w-[1440px] flex-col justify-between gap-10 md:flex-row md:items-end"
        >
          <span>
            <span className="mb-5 block text-white/50">Next project</span>
            <span className="text-[clamp(3rem,8vw,8rem)] font-black leading-[0.9]">
              {project.nextProject.title}
            </span>
          </span>
          <span className="flex h-16 w-16 items-center justify-center bg-acid text-ink transition-colors group-hover:bg-coral">
            <Icon icon="lucide:arrow-up-right" width={28} />
          </span>
        </Link>
      </footer>
    </main>
  );
}
