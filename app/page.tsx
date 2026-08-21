'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import CapabilityGrid from '@/components/redesign/CapabilityGrid';
import FooterCta from '@/components/redesign/FooterCta';
import Hero from '@/components/redesign/Hero';
import HomeScrollMotion from '@/components/redesign/HomeScrollMotion';
import ManagedFaq from '@/components/redesign/ManagedFaq';
import ProcessStack from '@/components/redesign/ProcessStack';
import ServiceAccordion from '@/components/redesign/ServiceAccordion';
import StudioNav from '@/components/redesign/StudioNav';
import TestimonialCarousel from '@/components/redesign/TestimonialCarousel';
import WaysToWork from '@/components/redesign/WaysToWork';
import WorkGallery, {
  type StudioProject
} from '@/components/redesign/WorkGallery';

const ContactModal = dynamic(() => import('@/components/ContactModal'), {
  ssr: false
});

const projects: StudioProject[] = [
  {
    href: '/work/lumina-architects',
    title: 'Lumina Architects',
    discipline: 'Identity and digital direction',
    image:
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2727&auto=format&fit=crop'
  },
  {
    href: 'https://www.turnitupcoverband.com',
    title: 'Turn It Up!',
    discipline: 'Web design and development',
    image: '/images/tiu-home.webp',
    external: true
  },
  {
    href: '/work/aero-systems',
    title: 'Aero Systems',
    discipline: 'Product narrative and interface',
    image: 'https://picsum.photos/seed/aero-system-wide/1920/1400'
  },
  {
    href: '/work/kanso-living',
    title: 'Kanso Living',
    discipline: 'Commerce and editorial systems',
    image: 'https://picsum.photos/seed/kanso-editorial/1600/1100'
  }
];

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  return (
    <main
      id="main-content"
      className="w-full max-w-full overflow-x-hidden bg-paper text-ink"
    >
      <HomeScrollMotion />
      <StudioNav onOpenContact={openContact} />
      <Hero onOpenContact={openContact} />
      <CapabilityGrid />
      <WaysToWork onOpenContact={openContact} />
      <WorkGallery projects={projects} />
      <ProcessStack />
      <ServiceAccordion onOpenContact={openContact} />
      <TestimonialCarousel />
      <ManagedFaq />
      <FooterCta onOpenContact={openContact} />
      {contactOpen && (
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      )}
    </main>
  );
}
