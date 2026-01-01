import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink, Github, Play, Calendar, User, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Import project images
import ecommerceImg from '@/assets/projects/ecommerce.jpg';
import portfolioImg from '@/assets/projects/portfolio.jpg';
import motionVideoImg from '@/assets/projects/motion-video.jpg';
import saasLandingImg from '@/assets/projects/saas-landing.jpg';
import socialContentImg from '@/assets/projects/social-content.jpg';
import dashboardImg from '@/assets/projects/dashboard.jpg';

const projectsData = [
  {
    id: 'e-commerce-website',
    title: 'E-Commerce Website',
    description: 'Website e-commerce modern dengan fitur keranjang belanja, pembayaran, dan dashboard admin.',
    fullDescription: 'Proyek e-commerce ini dikembangkan dengan teknologi modern untuk memberikan pengalaman belanja online yang seamless. Dilengkapi dengan sistem keranjang belanja yang intuitif, integrasi pembayaran yang aman, dan dashboard admin yang komprehensif untuk mengelola produk dan pesanan.',
    tags: ['React', 'Tailwind CSS', 'Node.js'],
    type: 'Web Development',
    image: ecommerceImg,
    features: [
      'Sistem keranjang belanja real-time',
      'Integrasi pembayaran dengan gateway populer',
      'Dashboard admin untuk manajemen produk',
      'Responsive design untuk semua perangkat',
      'Optimasi SEO untuk visibilitas tinggi',
    ],
    client: 'Toko Online XYZ',
    duration: '3 Bulan',
    year: '2024',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'Website portfolio personal dengan animasi halus dan desain minimalis yang elegan.',
    fullDescription: 'Website portfolio yang dirancang dengan fokus pada estetika minimalis dan user experience yang optimal. Menggunakan animasi halus untuk memberikan kesan profesional dan modern, serta struktur yang memudahkan pengunjung untuk melihat karya-karya yang ditampilkan.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    type: 'Web Design',
    image: portfolioImg,
    features: [
      'Desain minimalis dan elegan',
      'Animasi scroll yang halus',
      'Gallery proyek yang interaktif',
      'Form kontak terintegrasi',
      'Loading cepat dan optimized',
    ],
    client: 'Personal Project',
    duration: '2 Minggu',
    year: '2024',
  },
  {
    id: 'brand-motion-video',
    title: 'Brand Motion Video',
    description: 'Video motion graphics untuk brand awareness dengan efek visual yang menarik.',
    fullDescription: 'Video motion graphics yang dibuat untuk meningkatkan brand awareness klien. Menggabungkan elemen visual yang dinamis dengan storytelling yang engaging untuk menyampaikan pesan brand secara efektif kepada target audience.',
    tags: ['CapCut', 'Alight Motion'],
    type: 'Video Editing',
    image: motionVideoImg,
    features: [
      'Motion graphics berkualitas tinggi',
      'Color grading profesional',
      'Sound design yang engaging',
      'Transisi smooth dan kreatif',
      'Format optimized untuk berbagai platform',
    ],
    client: 'Brand ABC',
    duration: '1 Minggu',
    year: '2024',
  },
  {
    id: 'landing-page-saas',
    title: 'Landing Page SaaS',
    description: 'Landing page untuk produk SaaS dengan fokus pada konversi dan user experience.',
    fullDescription: 'Landing page yang dirancang khusus untuk produk SaaS dengan fokus utama pada konversi pengunjung menjadi pengguna. Menggunakan prinsip-prinsip UX/UI terbaik untuk memandu pengunjung melalui funnel yang efektif.',
    tags: ['React', 'TypeScript', 'Framer Motion'],
    type: 'Web Development',
    image: saasLandingImg,
    features: [
      'Desain conversion-focused',
      'Animasi interaktif dengan Framer Motion',
      'A/B testing ready',
      'Integrasi analytics',
      'CTA yang strategis dan efektif',
    ],
    client: 'Startup Tech',
    duration: '1 Bulan',
    year: '2024',
  },
  {
    id: 'social-media-content',
    title: 'Social Media Content',
    description: 'Paket konten media sosial dengan template yang konsisten dan profesional.',
    fullDescription: 'Paket lengkap konten media sosial yang mencakup video pendek, reels, dan stories. Dibuat dengan template yang konsisten untuk menjaga brand identity dan meningkatkan engagement di berbagai platform sosial media.',
    tags: ['CapCut', 'Alight Motion'],
    type: 'Video Editing',
    image: socialContentImg,
    features: [
      'Template konsisten untuk brand identity',
      'Video pendek untuk TikTok dan Reels',
      'Stories dan carousel content',
      'Trending audio dan effects',
      'Scheduling dan planning content',
    ],
    client: 'Influencer Marketing',
    duration: '2 Minggu',
    year: '2024',
  },
  {
    id: 'dashboard-ui',
    title: 'Dashboard UI',
    description: 'Desain dashboard analytics dengan visualisasi data yang interaktif.',
    fullDescription: 'Dashboard analytics yang dirancang untuk memberikan insight data yang clear dan actionable. Menggunakan visualisasi data yang interaktif dan layout yang user-friendly untuk memudahkan pengambilan keputusan berbasis data.',
    tags: ['Figma', 'React', 'Recharts'],
    type: 'UI/UX Design',
    image: dashboardImg,
    features: [
      'Visualisasi data interaktif',
      'Real-time data updates',
      'Filter dan sorting yang powerful',
      'Export data ke berbagai format',
      'Dark/Light mode support',
    ],
    client: 'Enterprise Client',
    duration: '2 Bulan',
    year: '2024',
  },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 py-32 text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Proyek Tidak Ditemukan</h1>
          <p className="text-muted-foreground mb-8">Proyek yang Anda cari tidak tersedia.</p>
          <Link to="/#projects">
            <Button variant="hero">
              <ArrowLeft className="mr-2" size={18} />
              Kembali ke Portfolio
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft size={18} />
            Kembali ke Portfolio
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Project Info */}
            <div className="animate-fade-in">
              <span className="inline-block px-4 py-2 rounded-full glass text-primary text-sm font-medium mb-4">
                {project.type}
              </span>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                {project.title}
              </h1>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {project.fullDescription}
              </p>

              {/* Project Meta */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <User className="w-5 h-5 text-primary" />
                  <span>{project.client}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{project.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Tag className="w-5 h-5 text-primary" />
                  <span>{project.year}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button variant="hero" size="lg">
                  <ExternalLink className="mr-2" size={18} />
                  Lihat Live Demo
                </Button>
                <Button variant="heroOutline" size="lg">
                  {project.type === 'Video Editing' ? <Play className="mr-2" size={18} /> : <Github className="mr-2" size={18} />}
                  {project.type === 'Video Editing' ? 'Tonton Video' : 'Lihat Kode'}
                </Button>
              </div>
            </div>

            {/* Project Image */}
            <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="glass rounded-2xl overflow-hidden glow">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="glass rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-8">
              Fitur <span className="text-gradient">Utama</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-muted-foreground">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="glass rounded-2xl p-8 md:p-12 text-center glow">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
              Tertarik dengan Proyek Serupa?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Saya siap membantu mewujudkan ide kreatif Anda menjadi kenyataan. Mari diskusikan proyek Anda!
            </p>
            <Link to="/#contact">
              <Button variant="hero" size="lg">
                Hubungi Saya
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
