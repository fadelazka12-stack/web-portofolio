import { Code2, Video, Sparkles, Zap } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpeg';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const AboutSection = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.1 });
  
  const highlights = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'HTML, CSS, JavaScript & Framework modern',
    },
    {
      icon: Video,
      title: 'Video Editing',
      description: 'CapCut & Alight Motion specialist',
    },
    {
      icon: Sparkles,
      title: 'UI/UX Design',
      description: 'Desain modern dan user-friendly',
    },
    {
      icon: Zap,
      title: 'Fast Learner',
      description: 'Selalu mengikuti tren terkini',
    },
  ];

  return (
    <section 
      id="about" 
      className="py-24 relative overflow-hidden"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image/Visual */}
          <div className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Decorative elements */}
              <div className="absolute inset-0 rounded-3xl glass rotate-6 opacity-50" />
              <div className="absolute inset-0 rounded-3xl glass -rotate-3 opacity-70" />
              
              {/* Main visual container */}
              <div className="relative rounded-3xl glass overflow-hidden p-8 h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-primary/30 glow">
                    <img 
                      src={profilePhoto} 
                      alt="Foto profil FADEL" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-2">FADEL</h3>
                  <p className="text-muted-foreground">Web Designer & Developer</p>
                </div>
              </div>
              
              {/* Floating badges */}
              <div className={`absolute -top-4 -right-4 glass px-4 py-2 rounded-full transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                <span className="text-sm font-medium text-primary">🎨 Creative</span>
              </div>
              <div className={`absolute -bottom-4 -left-4 glass px-4 py-2 rounded-full transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <span className="text-sm font-medium text-primary">💻 Developer</span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <span className="inline-block px-4 py-2 rounded-full glass text-primary text-sm font-medium mb-6">
              Tentang Saya
            </span>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Passionate <span className="text-gradient">Developer</span> & Creative Mind
            </h2>
            
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed mb-8">
              <p>
                Halo! Saya Fadhel, seorang Web Designer dan Web Developer yang bersemangat dalam menciptakan pengalaman web modern, interaktif, dan ramah pengguna.
              </p>
              <p>
                Selama bertahun-tahun, saya telah mengembangkan fondasi yang kuat dalam HTML, CSS, JavaScript, dan framework yang memungkinkan saya untuk mengubah ide menjadi situs web yang berfungsi penuh.
              </p>
              <p>
                Selain web development, saya juga mahir dalam video editing menggunakan CapCut dan Alight Motion. Saya senang mengkombinasikan kreativitas dalam desain dengan kemampuan teknis untuk menghasilkan karya yang berkualitas tinggi.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className={`glass rounded-xl p-4 hover:border-primary/50 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <item.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-heading font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
