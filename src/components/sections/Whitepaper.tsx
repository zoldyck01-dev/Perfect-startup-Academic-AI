import { Language } from '../../lib/i18n';
import { FileText, Download, Shield, Globe, Award } from 'lucide-react';

interface WhitepaperProps {
  lang: Language;
}

export default function Whitepaper({ lang }: WhitepaperProps) {
  return (
    <div className="py-24 px-6 max-w-4xl mx-auto bg-black text-white selection:bg-brand-blue selection:text-white">
      <div className="mb-20 text-center" data-aos="fade-up">
        <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl mx-auto flex items-center justify-center mb-6">
           <FileText className="text-brand-blue" size={32} />
        </div>
        <h1 className="text-5xl md:text-6xl font-display font-medium tracking-tight mb-6">ACADEMIA.AI Whitepaper</h1>
        <p className="text-xl text-white/40 uppercase tracking-[0.2em] font-light">Computational Scholar Framework v1.0</p>
      </div>

      <div className="space-y-24 font-light text-white/80 leading-[1.8] text-lg">
        {/* Abstract */}
        <section className="space-y-8" data-aos="fade-up">
           <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-blue border-b border-brand-blue/20 pb-4">01. Abstract</h2>
           <p className="indent-12 first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-brand-blue">
             This paper presents ACADEMIA.AI, a specialized intelligence architecture designed for the rigorous demands of academic research. As LLM capabilities expand, the need for domain-specific scholarly reasoning becomes paramount. Our framework integrates latent semantic indexing with multi-agent verification protocols to ensure high-fidelity research outputs.
           </p>
        </section>

        {/* Objectives */}
        <section className="space-y-8" data-aos="fade-up">
           <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-blue border-b border-brand-blue/20 pb-4">02. Objectives</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                 <h3 className="font-bold text-white">Democratization</h3>
                 <p className="text-base text-white/50">Reducing the barriers to high-level scholarship by providing elite intelligence tools to students and researchers globally.</p>
              </div>
              <div className="space-y-4">
                 <h3 className="font-bold text-white">Integrity</h3>
                 <p className="text-base text-white/50">Establishing a trust layer through transparent reasoning pathways and citation intelligence.</p>
              </div>
           </div>
        </section>

        {/* Framework */}
        <section className="space-y-8" data-aos="fade-up">
           <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-blue border-b border-brand-blue/20 pb-4">03. Computational Framework</h2>
           <p className="text-base">
             Our core utilizes a three-tier inference system:
           </p>
           <ul className="space-y-6 text-base">
              <li className="flex gap-4">
                 <span className="text-brand-blue font-mono">3.1</span>
                 <div>
                    <span className="font-bold block mb-1">Knowledge Retrievability</span>
                    High-speed embedding search across millions of open-source research parameters.
                 </div>
              </li>
              <li className="flex gap-4">
                 <span className="text-brand-blue font-mono">3.2</span>
                 <div>
                    <span className="font-bold block mb-1">Semantic Decomposition</span>
                    Breaking down complex queries into manageable technical sub-atoms.
                 </div>
              </li>
           </ul>
        </section>

        {/* Ethics */}
        <section className="p-12 glass rounded-3xl border-white/10 space-y-8" data-aos="zoom-in">
           <div className="flex items-center gap-4 mb-4">
              <Shield className="text-brand-blue" size={32} />
              <h2 className="text-2xl font-display font-bold">04. Ethical Safeguards</h2>
           </div>
           <p className="text-base text-white/60 leading-relax">
             ACADEMIA.AI implements an active Bias-Detection-Loop (BDL) that identifies normative assumptions and encourages objective inquiry. We adhere to the highest standards of academic honesty and data privacy.
           </p>
           <div className="flex items-center gap-8 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold text-white/30">
                 <Award size={16} /> ISO_CERTIFIED_AI
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-white/30">
                 <Globe size={16} /> GLOBAL_COMPLIANT
              </div>
           </div>
        </section>

        {/* CTA */}
        <div className="text-center pt-24 pb-12">
            <button className="px-12 py-5 bg-white text-black font-bold rounded-full hover:bg-brand-blue hover:text-white transition-all flex items-center gap-4 mx-auto shadow-[0_30px_60px_rgba(0,102,255,0.1)]">
               <Download size={24} />
               DOWNLOAD FULL PDF
            </button>
            <p className="mt-8 text-[10px] font-bold text-white/20 uppercase tracking-[0.5em]">Academic Journal Entry #88219-B</p>
        </div>
      </div>
    </div>
  );
}
