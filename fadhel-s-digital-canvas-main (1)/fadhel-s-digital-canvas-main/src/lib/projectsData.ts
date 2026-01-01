// Import project images
import ecommerceImg from '@/assets/projects/ecommerce.jpg';
import portfolioImg from '@/assets/projects/portfolio.jpg';
import motionVideoImg from '@/assets/projects/motion-video.jpg';
import saasLandingImg from '@/assets/projects/saas-landing.jpg';
import socialContentImg from '@/assets/projects/social-content.jpg';
import dashboardImg from '@/assets/projects/dashboard.jpg';

export const projects = [
  {
    id: 'e-commerce-website',
    title: 'E-Commerce Website',
    description: 'Website e-commerce modern dengan fitur keranjang belanja, pembayaran, dan dashboard admin.',
    tags: ['React', 'Tailwind CSS', 'Node.js'],
    type: 'Web Development',
    image: ecommerceImg,
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'Website portfolio personal dengan animasi halus dan desain minimalis yang elegan.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    type: 'Web Design',
    image: portfolioImg,
  },
  {
    id: 'brand-motion-video',
    title: 'Brand Motion Video',
    description: 'Video motion graphics untuk brand awareness dengan efek visual yang menarik.',
    tags: ['CapCut', 'Alight Motion'],
    type: 'Video Editing',
    image: motionVideoImg,
  },
  {
    id: 'landing-page-saas',
    title: 'Landing Page SaaS',
    description: 'Landing page untuk produk SaaS dengan fokus pada konversi dan user experience.',
    tags: ['React', 'TypeScript', 'Framer Motion'],
    type: 'Web Development',
    image: saasLandingImg,
  },
  {
    id: 'social-media-content',
    title: 'Social Media Content',
    description: 'Paket konten media sosial dengan template yang konsisten dan profesional.',
    tags: ['CapCut', 'Alight Motion'],
    type: 'Video Editing',
    image: socialContentImg,
  },
  {
    id: 'dashboard-ui',
    title: 'Dashboard UI',
    description: 'Desain dashboard analytics dengan visualisasi data yang interaktif.',
    tags: ['Figma', 'React', 'Recharts'],
    type: 'UI/UX Design',
    image: dashboardImg,
  },
];
