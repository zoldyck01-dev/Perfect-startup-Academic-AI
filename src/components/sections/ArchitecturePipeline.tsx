import { useState } from 'react';
import { Language } from '../../lib/i18n';
import { motion } from 'motion/react';
import { 
  Database, 
  Layers, 
  Cpu, 
  Network, 
  BrainCircuit, 
  Zap, 
  ArrowDown,
  Info
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface ArchitecturePipelineProps {
  lang: Language;
}

export default function ArchitecturePipeline({ lang }: ArchitecturePipelineProps) {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    { title: "Data Input", desc: "Ingestion of raw academic papers, PDF documents, and research data.", icon: Database },
    { title: "Preprocessing", desc: "Tokenization, cleaning, and normalization of scholarly text.", icon: Layers },
    { title: "Embedding Layer", desc: "Transformation of text into high-dimensional vector representations.", icon: Cpu },
    { title: "Semantic Vectorization", desc: "Mapping concepts into a structured latent space.", icon: Network },
    { title: "Inference Engine", desc: "Gemini-powered reasoning over the processed knowledge base.", icon: BrainCircuit },
    { title: "Knowledge Graph Integration", desc: "Connecting insights with existing scientific ontological frameworks.", icon: Zap },
    { title: "Reasoning Layer", desc: "Multi-step logic checking and academic validation.", icon: Info },
    { title: "Academic Output", desc: "Synthesis of research-grade observations and reports.", icon: Layers }
  ];

  return (
    <div className="py-24 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-20 space-y-4" data-aos="fade-up">
        <h1 className="text-4xl font-display font-bold">Inference Pipeline Architecture</h1>
        <p className="text-white/40 max-w-xl mx-auto">
          The sequence of computational transformations that convert raw information into verified scholarly intelligence.
        </p>
      </div>

      <div className="space-y-12 relative">
        {/* Connection Line */}
        <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-brand-blue/50 via-brand-blue/10 to-transparent -z-10"></div>

        {steps.map((step, i) => (
          <div 
            key={i} 
            data-aos="fade-left" 
            data-aos-delay={i * 100}
            className="flex items-start gap-8 group"
            onMouseEnter={() => setHoveredStep(i)}
            onMouseLeave={() => setHoveredStep(null)}
          >
            <div className={cn(
              "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500",
              hoveredStep === i 
                ? "bg-brand-blue text-white shadow-[0_0_20px_rgba(0,102,255,0.4)] scale-110" 
                : "bg-white/5 text-white/30 border border-white/5 group-hover:border-white/20"
            )}>
              <step.icon size={28} />
            </div>

            <div className="flex-1 pt-2">
              <div className="flex items-center justify-between mb-2">
                 <h3 className={cn(
                   "text-xl font-bold transition-colors",
                   hoveredStep === i ? "text-brand-blue" : "text-white/80"
                 )}>{step.title}</h3>
                 <span className="text-[10px] font-mono text-white/10 uppercase font-bold tracking-[0.3em]">STAGE_0{i+1}</span>
              </div>
              <p className={cn(
                "text-sm transition-opacity duration-500",
                hoveredStep === i ? "text-white/70" : "text-white/30"
              )}>
                {step.desc}
              </p>
              
              {i < steps.length - 1 && (
                <div className="mt-8 flex justify-center w-fit">
                   <ArrowDown className="text-white/10 group-hover:text-brand-blue transition-colors" size={20} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Schematic Footer */}
      <div className="mt-32 p-12 glass rounded-[3rem] border-brand-blue/20 bg-brand-blue/5 text-center space-y-6" data-aos="zoom-in">
         <div className="inline-block px-4 py-1.5 rounded-full bg-brand-blue text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-4 shadow-lg neon-glow">TECHNICAL_SUMMARY</div>
         <h2 className="text-2xl font-display font-bold">End-to-End Scholarly Verification</h2>
         <p className="text-sm text-white/50 max-w-lg mx-auto leading-relaxed">
            Every inference task is routed through a secondary verification layer that checks for hallucination, bias, and adherence to established academic conventions.
         </p>
         <div className="grid grid-cols-3 gap-4 pt-8">
            {[
              { label: "Latency", val: "142ms" },
              { label: "Stability", val: "99.98%" },
              { label: "Accuracy", val: "92.4%" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                 <div className="text-[10px] font-bold text-white/30 uppercase mb-1 tracking-widest">{stat.label}</div>
                 <div className="text-lg font-mono text-brand-blue font-bold tracking-tighter">{stat.val}</div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
