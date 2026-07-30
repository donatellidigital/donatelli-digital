import CaseStudyPage, {
  type CaseStudyData
} from '@/components/redesign/CaseStudyPage';

const project: CaseStudyData = {
  title: 'Aero Systems',
  summary:
    'A product-first brand and website concept that turns technical depth into immediate understanding.',
  tension:
    'Complex software sites frequently bury value under feature volume. Aero needed to communicate precision and capability without asking visitors to decode the product before they could trust it.',
  result:
    'A sharp, scalable product narrative that makes technical confidence visible at every step.',
  heroImage: 'https://picsum.photos/seed/aero-system-wide/1920/1400',
  detailImages: [
    'https://picsum.photos/seed/aero-interface-one/1400/1100',
    'https://picsum.photos/seed/aero-interface-two/1400/1100'
  ],
  disciplines: ['Positioning', 'Product UX', 'Interface design'],
  deliverables: ['Messaging system', 'Website concept', 'Component direction'],
  nextProject: {
    title: 'Kanso Living',
    href: '/work/kanso-living'
  }
};

export default function AeroSystemsCaseStudy() {
  return <CaseStudyPage project={project} />;
}
