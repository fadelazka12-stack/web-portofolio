import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MapPin, Phone, Send, Github, Linkedin, Instagram, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { supabase } from '@/integrations/supabase/client';

const ContactSection = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.1 });
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (error) {
        console.error('Error sending message:', error);
        toast.error('Gagal mengirim pesan. Silakan coba lagi.');
        return;
      }

      console.log('Message sent successfully:', data);
      toast.success('Pesan terkirim! Saya akan segera menghubungi Anda.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error:', error);
      toast.error('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'islamyfadel@gmail.com', href: 'mailto:islamyfadel@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+62 851 6586 8864', href: 'tel:+6285165868864' },
    { icon: MapPin, label: 'Location', value: 'Indonesia, Central Java, Tegal', href: '#' },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/Fadelazka/user-hub-plus' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/fadel-azka-7bb6b137a' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/dellozzz_/' },
  ];

  return (
    <section 
      id="contact" 
      className="py-24 relative overflow-hidden"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full glass text-primary text-sm font-medium mb-6">
            Hubungi Saya
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Mari <span className="text-gradient">Berkolaborasi</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Punya proyek menarik? Saya siap membantu mewujudkan ide kreatif Anda
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className={`space-y-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div>
              <h3 className="text-2xl font-heading font-bold mb-6">Informasi Kontak</h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className={`flex items-center gap-4 glass rounded-xl p-4 hover:border-primary/50 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-xl font-heading font-bold mb-4">Ikuti Saya</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-500 hover:scale-110 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
                    style={{ transitionDelay: `${600 + index * 100}ms` }}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div className={`glass rounded-2xl p-8 glow transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-xl font-heading font-bold mb-3">Siap Memulai Proyek?</h3>
              <p className="text-muted-foreground mb-6">
                Saya selalu bersemangat untuk belajar teknologi baru dan mengikuti tren terkini dalam dunia digital. Mari berkolaborasi!
              </p>
              <a href="mailto:islamyfadel@gmail.com">
                <Button variant="hero" size="lg" className="w-full">
                  <Mail className="mr-2" size={18} />
                  Kirim Email Langsung
                </Button>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`glass rounded-2xl p-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <h3 className="text-2xl font-heading font-bold mb-6">Kirim Pesan</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className={`transition-all duration-500 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Nama Lengkap
                </label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Masukkan nama Anda"
                  className="bg-muted/50 border-border focus:border-primary"
                  required
                  disabled={isLoading}
                />
              </div>

              <div className={`transition-all duration-500 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  className="bg-muted/50 border-border focus:border-primary"
                  required
                  disabled={isLoading}
                />
              </div>

              <div className={`transition-all duration-500 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Pesan
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ceritakan tentang proyek Anda..."
                  rows={5}
                  className="bg-muted/50 border-border focus:border-primary resize-none"
                  required
                  disabled={isLoading}
                />
              </div>

              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className={`w-full transition-all duration-500 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 animate-spin" size={18} />
                    Mengirim...
                  </>
                ) : (
                  <>
                    <Send className="mr-2" size={18} />
                    Kirim Pesan
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
