import { translations, Language } from '../../lib/i18n';
import { 
  FileSearch, 
  Map, 
  Lightbulb, 
  GraduationCap, 
  Target, 
  ShieldCheck, 
  FileText 
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface FeatureCardsProps {
  lang: Language;
}

export default function FeatureCards({ lang }: FeatureCardsProps) {
  const t = translations[lang];

  const features = [
    {
      title: lang === 'en' ? "AI Research Analyzer" : "Penganalisis Riset AI",
      desc: lang === 'en' ? "Automatic summarization, insight extraction, and methodology breakdown." : "Ringkasan otomatis, ekstraksi wawasan, dan perincian metodologi.",
      icon: FileSearch,
      color: "blue"
    },
    {
      title: lang === 'en' ? "Smart Learning Roadmap" : "Peta Jalan Pembelajaran Cerdas",
      desc: lang === 'en' ? "Personalized learning milestones and performance estimation." : "Milestone pembelajaran yang dipersonalisasi dan estimasi kinerja.",
      icon: Map,
      color: "purple"
    },
    {
      title: lang === 'en' ? "Concept Explainer Engine" : "Mesin Penjelas Konsep",
      desc: lang === 'en' ? "Explain concepts in adaptive depth modes: Beginner to Research-grade." : "Jelaskan konsep dalam mode kedalaman adaptif: Pemula hingga Tingkat Riset.",
      icon: Lightbulb,
      color: "amber"
    },
    {
      title: lang === 'en' ? "Academic Quiz Generator" : "Generator Kuis Akademik",
      desc: lang === 'en' ? "Generate multiple choice, essay questions, and case studies." : "Hasilkan pilihan ganda, pertanyaan esai, dan studi kasus.",
      icon: GraduationCap,
      color: "emerald"
    },
    {
      title: lang === 'en' ? "Research Gap Detector" : "Detektor Kesenjangan Riset",
      desc: lang === 'en' ? "Identify underexplored domains and novelty opportunities." : "Identifikasi domain yang kurang dieksplorasi dan peluang kebaruan.",
      icon: Target,
      color: "rose"
    },
    {
      title: lang === 'en' ? "AI Ethics Evaluation" : "Evaluasi Etika AI",
      desc: lang === 'en' ? "Evaluate bias risk, fairness, and transparency trust scores." : "Evaluasi risiko bias, keadilan, dan skor kepercayaan transparansi.",
      icon: ShieldCheck,
      color: "indigo"
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4" data-aos="fade-up">
          <div className="space-y-4">
            <h2 className="text-4xl font-display font-bold">Advanced Research Modules</h2>
            <p className="text-white/50 max-w-lg">
              Elite computational tools designed to accelerate your scholarly impact through specialized intelligence layers.
            </p>
          </div>
          <div className="text-[10px] font-bold tracking-[0.3em] text-brand-blue uppercase px-4 py-2 border border-brand-blue/20 rounded-lg bg-brand-blue/5">
            SYSTEM_CAPABILITIES_VERIFIED
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div 
              key={i}
              data-aos="fade-up" 
              data-aos-delay={i * 100}
              className="group glass p-8 rounded-3xl hover:border-brand-blue/30 transition-all relative overflow-hidden"
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-500",
                `bg-${f.color}-500/10 text-${f.color}-400`
              )}>
                <f.icon size={26} />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-brand-blue transition-colors">
                {f.title}
              </h3>
              <p className="text-white/40 leading-relaxed text-sm">
                {f.desc}
              </p>
              
              {/* Subtle hover effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
