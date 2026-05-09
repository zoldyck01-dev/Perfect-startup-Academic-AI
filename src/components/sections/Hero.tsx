import { motion } from 'motion/react';
import { translations, Language } from '../../lib/i18n';
import { Infinity as InfinityIcon, ArrowRight } from 'lucide-react';

interface HeroProps {
  lang: Language;
  setActiveView: (view: any) => void;
}

export default function Hero({ lang, setActiveView }: HeroProps) {
  const t = translations[lang];

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-32 px-6 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[120px] -z-10"></div>
      
      {/* Neural Background Mockup */}
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <svg width="100%" height="100%" className="text-white/5">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-4xl text-center space-y-8 relative z-10" data-aos="fade-up">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-brand-blue text-sm font-semibold mb-4"
        >
          <InfinityIcon size={16} />
          <span className="tracking-widest uppercase text-[10px] text-white/70">{t.tagline}</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.1] mb-6">
          {t.hero.title}
        </h1>
        
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <button 
            onClick={() => setActiveView('dashboard')}
            className="group px-8 py-4 bg-brand-blue text-white rounded-full font-bold flex items-center gap-2 hover:bg-blue-600 transition-all neon-glow"
          >
            {t.hero.cta}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => setActiveView('workspace')}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold border border-white/10 backdrop-blur-md transition-all"
          >
            {t.hero.workspace}
          </button>
          
          <button 
            onClick={() => setActiveView('whitepaper')}
            className="px-8 py-4 text-white/70 hover:text-white transition-colors flex items-center gap-2"
          >
            {t.hero.whitepaper}
            <div className="w-1.5 h-1.5 rounded-full bg-brand-blue"></div>
          </button>
        </div>
      </div>

      {/* Floating Nodes Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%"
            }}
            animate={{ 
              y: ["-10%", "10%"],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{ 
              duration: 5 + i * 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-1 h-1 bg-brand-blue rounded-full shadow-[0_0_10px_#0066ff]"
          />
        ))}
      </div>
    </section>
  );
}
