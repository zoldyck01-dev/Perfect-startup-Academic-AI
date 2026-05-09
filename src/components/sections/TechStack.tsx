import { translations, Language } from '../../lib/i18n';
import { motion } from 'motion/react';
import { Cpu, Database, Network, Shield, Binary, Layers, BrainCircuit } from 'lucide-react';

interface TechStackProps {
  lang: Language;
}

export default function TechStack({ lang }: TechStackProps) {
  const t = translations[lang];

  const stacks = [
    {
      category: "Frontend Architecture",
      items: ["React / Vite", "Tailwind CSS", "Motion", "Recharts"],
      icon: Layers,
      color: "blue"
    },
    {
      category: "ML Platforms",
      items: ["TensorFlow", "PyTorch", "Scikit-Learn", "HuggingFace"],
      icon: Cpu,
      color: "emerald"
    },
    {
      category: "Intelligence Core",
      items: ["Google Gemini API", "Vertex AI", "Claude 3.5 Sonnet", "OpenAI o3"],
      icon: Network,
      color: "purple"
    },
    {
      category: "Infrastructure",
      items: ["Google Cloud Run", "Firestore", "Docker", "Nginx"],
      icon: Database,
      color: "orange"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4" data-aos="fade-up">
          <h2 className="text-3xl font-display font-bold">Research Computation Stack</h2>
          <p className="text-white/40 max-w-xl mx-auto">
            The underlying technical framework powering computational scholarship and predictive intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stacks.map((stack, i) => (
            <div 
              key={i} 
              data-aos="fade-up" 
              data-aos-delay={i * 50}
              className="glass p-6 rounded-2xl border-white/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 blur-2xl group-hover:bg-brand-blue/10 transition-all"></div>
              
              <stack.icon className="text-brand-blue mb-4" size={24} />
              <h3 className="font-bold text-sm uppercase tracking-widest text-white/70 mb-4">{stack.category}</h3>
              <ul className="space-y-2">
                {stack.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-white/40">
                    <div className="w-1 h-1 rounded-full bg-brand-blue"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Machine Learning / Deep Learning Section requested by user */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="glass p-10 rounded-[2.5rem] relative overflow-hidden group" data-aos="fade-right">
            <div className="flex items-start gap-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center neon-glow shrink-0">
                <Binary size={32} className="text-blue-400" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-400">{t.ml.title}</h3>
                <p className="text-white/60 leading-relaxed italic">{t.ml.desc}</p>
                <div className="p-4 bg-black/40 rounded-xl space-y-2 border border-white/5">
                  <p className="text-xs font-bold text-white/50">{t.ml.tools}</p>
                  <p className="text-xs text-white/30">{t.ml.method}</p>
                </div>
              </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1555255707-c07966488a7b?q=80&w=600&auto=format&fit=crop" 
              alt="ML Pattern" 
              referrerPolicy="no-referrer"
              className="absolute -right-20 -bottom-20 w-80 h-80 object-cover opacity-10 grayscale group-hover:grayscale-0 transition-all duration-700 blur-sm group-hover:blur-none"
            />
          </div>

          <div className="glass p-10 rounded-[2.5rem] relative overflow-hidden group" data-aos="fade-left">
            <div className="flex items-start gap-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center neon-glow shrink-0">
                <BrainCircuit size={32} className="text-purple-400" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-purple-400">{t.dl.title}</h3>
                <p className="text-white/60 leading-relaxed italic">{t.dl.desc}</p>
                <div className="p-4 bg-black/40 rounded-xl space-y-2 border border-white/5">
                  <p className="text-xs font-bold text-white/50">{t.dl.tools}</p>
                  <p className="text-xs text-white/30">{t.dl.method}</p>
                </div>
              </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=600&auto=format&fit=crop" 
              alt="DL Pattern" 
              referrerPolicy="no-referrer"
              className="absolute -right-20 -bottom-20 w-80 h-80 object-cover opacity-10 grayscale group-hover:grayscale-0 transition-all duration-700 blur-sm group-hover:blur-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
