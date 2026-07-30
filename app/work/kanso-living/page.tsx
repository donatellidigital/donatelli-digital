import CaseStudyPage, {
  type CaseStudyData
} from '@/components/redesign/CaseStudyPage';

const project: CaseStudyData = {
  title: 'Kanso Living',
  summary:
    'An editorial commerce concept balancing a warm brand world with clear, confident shopping paths.',
  tension:
    'Lifestyle brands need atmosphere without sacrificing orientation. Kanso required a modular system that could tell richer stories while keeping products, collections, and purchase decisions easy to navigate.',
  result:
    'A flexible commerce language where mood creates desire and structure keeps the experience moving.',
  heroImage: 'https://picsum.photos/seed/kanso-living-wide/1920/1400',
  detailImages: [
    'https://picsum.photos/seed/kanso-material-one/1400/1100',
    'https://picsum.photos/seed/kanso-material-two/1400/1100'
  ],
  disciplines: ['Brand direction', 'Commerce UX', 'Editorial design'],
  deliverables: ['Visual system', 'Website concept', 'Campaign modules'],
  nextProject: {
    title: 'Lumina Architects',
    href: '/work/lumina-architects'
  }
};

export default function KansoLivingCaseStudy() {
  return <CaseStudyPage project={project} />;
}
