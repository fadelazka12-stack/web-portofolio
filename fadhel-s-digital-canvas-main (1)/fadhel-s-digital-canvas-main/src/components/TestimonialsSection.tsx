import { Star, Quote } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const TestimonialsSection = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.1 });

  const testimonials = [
    {
      name: 'Ahmad Rizki',
      role: 'Pemilik Toko Online',
      content: 'Fadel sangat profesional dalam mengerjakan website e-commerce kami. Hasilnya melebihi ekspektasi dengan desain yang modern dan fungsional.',
      rating: 5,
      avatar: 'AR',
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Content Creator',
      content: 'Video editing yang dikerjakan Fadel sangat kreatif dan tepat waktu. Motion graphics-nya membuat konten saya lebih menarik dan engaging.',
      rating: 5,
      avatar: 'SN',
    },
    {
      name: 'Budi Santoso',
      role: 'Startup Founder',
      content: 'Landing page yang dibuat Fadel berhasil meningkatkan konversi kami hingga 40%. Sangat responsif dan mudah diajak berdiskusi.',
      rating: 5,
      avatar: 'BS',
    },
    {
      name: 'Diana Putri',
      role: 'Social Media Manager',
      content: 'Kerjasama dengan Fadel untuk konten sosial media sangat menyenangkan. Hasil editannya selalu konsisten dan berkualitas tinggi.',
      rating: 5,
      avatar: 'DP',
    },
  ];

  return (
    <section 
      id="testimonials" 
      className="py-24 relative overflow-hidden"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full glass text-primary text-sm font-medium mb-6">
            Testimonial
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Apa Kata <span className="text-gradient">Klien</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kepuasan klien adalah prioritas utama saya dalam setiap proyek
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`glass rounded-2xl p-8 relative hover:border-primary/50 transition-all duration-500 hover:scale-[1.02] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold">{testimonial.avatar}</span>
                </div>
                <div>
                  <h4 className="font-heading font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
