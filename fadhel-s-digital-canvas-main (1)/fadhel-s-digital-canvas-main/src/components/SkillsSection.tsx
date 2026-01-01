import { useScrollReveal } from '@/hooks/useScrollReveal';

const SkillsSection = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.1 });
  
  const skillCategories = [
    {
      title: 'Web Development',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3/Tailwind', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'React', level: 80 },
        { name: 'TypeScript', level: 75 },
        { name: 'Node.js', level: 70 },
      ],
    },
    {
      title: 'Web Design',
      skills: [
        { name: 'Figma', level: 85 },
        { name: 'UI/UX Design', level: 80 },
        { name: 'Responsive Design', level: 90 },
        { name: 'Wireframing', level: 75 },
        { name: 'Prototyping', level: 80 },
        { name: 'Color Theory', level: 85 },
      ],
    },
    {
      title: 'Video Editing',
      skills: [
        { name: 'CapCut', level: 95 },
        { name: 'Alight Motion', level: 90 },
        { name: 'Motion Graphics', level: 85 },
        { name: 'Color Grading', level: 80 },
        { name: 'Sound Design', level: 75 },
        { name: 'Visual Effects', level: 80 },
      ],
    },
  ];

  const tools = [
    { name: 'VS Code', icon: '💻' },
    { name: 'Git', icon: '📦' },
    { name: 'GitHub', icon: '🐙' },
    { name: 'Figma', icon: '🎨' },
    { name: 'CapCut', icon: '🎬' },
    { name: 'Alight Motion', icon: '✨' },
    { name: 'Canva', icon: '🖼️' },
    { name: 'Chrome DevTools', icon: '🔧' },
  ];

  return (
    <section 
      id="skills" 
      className="py-24 relative overflow-hidden"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full glass text-primary text-sm font-medium mb-6">
            Keahlian
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Skill & <span className="text-gradient">Teknologi</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Teknologi dan tools yang saya kuasai untuk membangun pengalaman digital yang luar biasa
          </p>
        </div>

        {/* Skills by Category */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className={`glass rounded-2xl p-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + categoryIndex * 150}ms` }}
            >
              <h3 className="text-xl font-heading font-bold text-primary mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{skill.name}</h4>
                      <span className="text-primary font-bold text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          background: 'var(--gradient-primary)',
                          transitionDelay: `${400 + categoryIndex * 150 + skillIndex * 50}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div className={`text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-2xl font-heading font-bold mb-8">Tools yang Saya Gunakan</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className={`glass px-6 py-4 rounded-xl flex items-center gap-3 hover:border-primary/50 hover:scale-105 transition-all duration-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                style={{ transitionDelay: `${800 + index * 100}ms` }}
              >
                <span className="text-2xl">{tool.icon}</span>
                <span className="font-medium">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
