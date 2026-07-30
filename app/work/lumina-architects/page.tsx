import CaseStudyPage, {
  type CaseStudyData
} from '@/components/redesign/CaseStudyPage';

const project: CaseStudyData = {
  title: 'Lumina Architects',
  summary:
    'A calm, spatial identity and website concept for an architecture practice that lets the work carry the room.',
  tension:
    'Architecture portfolios often choose between too much interface and too little context. Lumina needed a system that could frame ambitious work, explain the practice, and stay quiet enough for the imagery to lead.',
  result:
    'A restrained editorial system that makes every project feel considered, clear, and easy to explore.',
  heroImage:
    'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2727&auto=format&fit=crop',
  detailImages: [
    'https://picsum.photos/seed/lumina-detail-one/1400/1100',
    'https://picsum.photos/seed/lumina-detail-two/1400/1100'
  ],
  disciplines: ['Brand direction', 'UX design', 'Visual design'],
  deliverables: ['Identity system', 'Website concept', 'Responsive system'],
  nextProject: {
    title: 'Aero Systems',
    href: '/work/aero-systems'
  }
};

export default function LuminaArchitectsCaseStudy() {
  return <CaseStudyPage project={project} />;
}
