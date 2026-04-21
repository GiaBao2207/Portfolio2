import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Download, 
  ChevronRight, 
  Code2, 
  Smartphone, 
  Globe, 
  Database,
  Menu,
  X,
  Send,
  Briefcase
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Introduction', href: '#home' },
    { name: 'Architecture', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Connect', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-8 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-[11px] font-bold tracking-[0.4em] uppercase">GiaBao<span className="text-white/40">.Dev</span></span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="nav-link"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white/60 hover:text-white transition-colors">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-widest font-medium text-white/50"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-32 pb-20 px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto h-full grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Main Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="md:col-span-12 lg:col-span-7 relative bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 rounded-[40px] p-12 flex flex-col justify-end overflow-hidden min-h-[500px]"
        >
          {/* Decorative Avatar Section */}
          <div className="absolute top-6 right-6 sm:top-10 sm:right-10 md:top-12 md:right-12 z-20">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="w-32 h-32 md:w-40 md:h-40 rounded-full border border-white/20 p-2 group overflow-hidden"
            >
              <div className="w-full h-full rounded-full bg-linear-to-tr from-zinc-800 to-zinc-600 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.1)] relative overflow-hidden">
                <img 
                  src="/giabao.jpg" 
                  alt="Truong Nguyen Gia Bao" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>

          <div className="relative z-10 max-w-full lg:max-w-[70%] xl:max-w-[65%]">
            <span className="inline-block px-3 py-1 rounded-full border border-white/20 text-[10px] uppercase tracking-[0.3em] text-white/60 mb-8">
              Available for Hire
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1] tracking-tighter mb-6 italic">
              Truong Nguyen <br/>
              <span className="font-bold not-italic">Gia Bao</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 font-serif italic mb-8">
              Full-stack Developer
            </p>
            <p className="text-sm text-white/40 leading-relaxed max-w-lg font-light mb-10">
              Computer Science student at Nam Can Tho University (DNC). 
              Dedicated to mastering software architecture and crafting 
              sophisticated user experiences. I focus on building high-precision, 
              scalable full-stack applications that solve real-world challenges 
              through modern engineering principles.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-sophisticated bg-white text-black hover:bg-zinc-200"
              >
                Xem Dự Án
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-sophisticated border border-white/20 text-white hover:bg-white/5"
              >
                Tải CV (PDF)
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Side Stats Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="md:col-span-12 lg:col-span-5 flex flex-col gap-8"
        >
          <div className="flex-1 sophisticated-card p-12 flex flex-col justify-center gap-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-4xl font-bold mb-1">12+</div>
                <div className="micro-label">Projects Completed</div>
              </div>
              <div className="w-12 h-[1px] bg-white/10" />
              <div>
                <div className="text-4xl font-bold mb-1">03/26</div>
                <div className="micro-label">Launch Date</div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between group cursor-pointer border-b border-white/5 pb-4">
                <span className="text-xs uppercase tracking-widest text-white/40">GitHub Repos</span>
                <span className="text-sm font-mono">+24</span>
              </div>
              <div className="flex items-center justify-between group cursor-pointer border-b border-white/5 pb-4">
                <span className="text-xs uppercase tracking-widest text-white/40">Focused Field</span>
                <span className="text-sm font-mono italic uppercase">Computer Science</span>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 cursor-pointer text-sm font-bold">𝕏</div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 cursor-pointer text-sm font-bold">GH</div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 cursor-pointer text-sm font-bold">IN</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillCategories = [
    { title: 'Languages', items: 'Java, C#, Python, C++', proficiency: 85 },
    { title: 'Backend', items: 'ASP.NET Core, WebForm', proficiency: 78 },
    { title: 'Database', items: 'SQL Server, Firebase', proficiency: 82 },
    { title: 'Platforms', items: 'Android Mobile', proficiency: 74 }
  ];

  return (
    <section id="skills" className="py-24 px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="sophisticated-card p-12"
        >
          <h3 className="micro-label mb-10">Technical Architecture</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="flex flex-col gap-4">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">{cat.title}</span>
                  <span className="text-[10px] font-mono text-white/40">{cat.proficiency}%</span>
                </div>
                <div className="space-y-3">
                  <span className="text-sm font-medium text-white/80 block leading-tight">{cat.items}</span>
                  <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${cat.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-white/40 rounded-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectModal = ({ project, onClose }: { project: any, onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar bg-zinc-950 border border-white/10 rounded-[32px] p-8 md:p-12 relative"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors">
          <X size={24} />
        </button>
        
        <div className="mb-12">
          <span className="micro-label mb-4 opacity-50">{project.platform}</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">{project.title}</h2>
          <p className="text-white/40 leading-relaxed max-w-2xl text-sm md:text-base">{project.desc}</p>
        </div>

        <div className="space-y-16">
          {project.details?.sections.map((section: any) => (
            <div key={section.name}>
              <h4 className="micro-label mb-8 border-l-2 border-white pl-4 text-white/60">{section.name}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {section.images.map((img: string, i: number) => (
                  <div key={i} className="aspect-video md:aspect-square bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 group shadow-2xl relative">
                    <img 
                      src={img} 
                      alt={`${section.name} ${i + 1}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 flex justify-center">
          <button 
            onClick={onClose}
            className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/20 hover:text-white transition-colors"
          >
            Close Project
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  
  const projects = [
    {
      title: 'Quản lý Mầm non',
      platform: 'C# WinForms + SQL',
      category: 'WinForm',
      icon: '🏫',
      desc: 'Software system for facility management.'
    },
    {
      title: 'Web Bán Game',
      platform: 'React + Node.js',
      category: 'Web',
      icon: '🎮',
      desc: 'Digital storefront for gaming experiences.'
    },
    {
      title: 'Design Identity',
      platform: 'Visual Branding',
      category: 'Graphic',
      icon: '🎨',
      desc: 'Visual system for modern enterprises focusing on logo design and photography.',
      details: {
        sections: [
          {
            name: 'Thiết kế Logo',
            images: ['/logo.jpg', '/phacthao.jpg']
          },
          {
            name: 'Chụp ảnh',
            images: ['/anh1.jpg', '/anh2.jpg']
          }
        ]
      }
    },
    {
      title: 'App Quản lý Trọ',
      platform: 'Android + Firebase',
      category: 'Mobile',
      icon: '🏠',
      desc: 'Real-time property management tool.'
    }
  ];

  const categories = ['All', 'Web', 'Mobile', 'WinForm', 'Graphic'];
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="sophisticated-card p-12"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
            <div>
              <h3 className="micro-label mb-4">Selected Works</h3>
              <div className="flex flex-wrap gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                      activeFilter === cat 
                        ? 'text-white font-bold border-b border-white pb-1' 
                        : 'text-white/20 hover:text-white/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <span className="font-mono text-[10px] text-white/20 uppercase tracking-widest self-end md:self-auto">
              Showing {filteredProjects.length} — {projects.length}
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.div 
                  layout
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -5 }}
                  onClick={() => project.details && setSelectedProject(project)}
                  className={`group ${project.details ? 'cursor-zoom-in' : 'cursor-default'}`}
                >
                  <div className="h-40 bg-white/[0.03] border border-white/5 rounded-[24px] mb-6 group-hover:bg-white group-hover:border-white transition-all duration-500 flex items-center justify-center relative overflow-hidden">
                    <span className="text-4xl group-hover:invert transition-all duration-500 relative z-10">{project.icon}</span>
                    {project.details && (
                      <div className="absolute top-4 right-4 text-[8px] uppercase tracking-widest text-white/20 group-hover:text-black/40 transition-colors">
                        Click to view
                      </div>
                    )}
                  </div>
                  <h4 className="text-sm font-bold mb-1 group-hover:translate-x-2 transition-transform duration-500">{project.title}</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-medium mb-3">{project.platform}</p>
                  <p className="text-xs text-white/30 font-light leading-relaxed">{project.desc}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 sophisticated-card p-12 flex flex-col justify-between"
          >
            <div>
              <h2 className="micro-label mb-10">Connection Point</h2>
              <h3 className="text-6xl font-light tracking-tighter leading-none mb-10">
                Let's Build the <br/>
                <span className="font-bold">Next Prototype.</span>
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col gap-2">
                <span className="micro-label opacity-50">Primary Channel</span>
                <span className="text-lg font-serif">giabaovtavl@gmail.com</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="micro-label opacity-50">Local Intelligence</span>
                <span className="text-lg font-serif">Nam Can Tho University</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 sophisticated-card p-12"
          >
            <form className="space-y-8">
              <div className="space-y-2 group">
                <label className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Identity</label>
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="w-full bg-white/[0.03] border-b border-white/10 p-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/10 text-sm"
                />
              </div>
              <div className="space-y-2 group">
                <label className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Communication</label>
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-white/[0.03] border-b border-white/10 p-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/10 text-sm"
                />
              </div>
              <div className="space-y-2 group">
                <label className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Manifesto</label>
                <textarea 
                  rows={3}
                  placeholder="Briefly state your vision"
                  className="w-full bg-white/[0.03] border-b border-white/10 p-2 focus:outline-none focus:border-white transition-colors placeholder:text-white/10 text-sm resize-none"
                ></textarea>
              </div>
              <button className="w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.5em] hover:scale-[1.02] transition-transform duration-500 rounded-full mt-4">
                Execute Transmission
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="p-12 px-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-white/20 border-t border-white/5 mt-10">
      <span>© 2026 Truong Nguyen Gia Bao</span>
      <span className="hidden md:inline">Full-stack Developer Portfolio</span>
      <span>Built with Precision</span>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-white selection:text-black selection:bg-opacity-90">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
