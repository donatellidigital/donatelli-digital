import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

export type StudioProject = {
  href: string;
  title: string;
  discipline: string;
  image: string;
  external?: boolean;
};

export default function WorkGallery({
  projects
}: {
  projects: StudioProject[];
}) {
  return (
    <section
      id="work"
      data-motion="work-section"
      className="bg-white-soft px-5 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-12 lg:gap-8">
        <div data-motion="work-pin" className="h-fit lg:col-span-4">
          <h2
            data-motion="words"
            className="text-[clamp(3rem,6vw,6.2rem)] font-black leading-[0.9]"
          >
            Work that earns attention.
          </h2>
          <p
            data-motion="reveal"
            className="mt-7 max-w-xs text-lg leading-relaxed text-secondary"
          >
            Brand worlds and digital products shaped around the one thing your
            audience should remember.
          </p>
        </div>

        <div
          data-motion="work-list"
          className="space-y-24 lg:col-span-7 lg:col-start-6"
        >
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              target={project.external ? '_blank' : undefined}
              rel={project.external ? 'noopener noreferrer' : undefined}
              data-motion="reveal"
              className="group block"
            >
              <div
                data-motion="image"
                className="relative aspect-[16/11] overflow-hidden bg-fog"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} project`}
                  fill
                  sizes="(min-width: 1440px) 770px, (min-width: 1024px) 58vw, 100vw"
                  quality={70}
                  className="object-cover grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="flex items-start justify-between gap-6 border-b border-ink py-5">
                <div>
                  <h3 className="text-[clamp(1.8rem,3vw,3.4rem)] font-bold">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-secondary">{project.discipline}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-white-soft transition-colors group-hover:bg-acid group-hover:text-ink">
                  <Icon icon="lucide:arrow-up-right" width={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
