import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-heading font-bold text-gradient">FADEL</span>
          </div>
          
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            © {currentYear} Dibuat dengan <Heart size={14} className="text-primary" /> oleh FADEL
          </p>

          <div className="flex items-center gap-6">
            <a href="#home" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              Beranda
            </a>
            <a href="#about" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              Tentang
            </a>
            <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              Proyek
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
