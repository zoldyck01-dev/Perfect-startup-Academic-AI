import { Language, translations } from '../lib/i18n';
import { 
  Infinity as InfinityIcon, 
  Github, 
  Twitter, 
  Mail, 
  ExternalLink, 
  Instagram, 
  Send, 
  MessageCircle, 
  Heart,
  MessageSquare
} from 'lucide-react';

interface FooterProps {
  lang: Language;
  setActiveView: (view: any) => void;
}

export default function Footer({ lang, setActiveView }: FooterProps) {
  const t = translations[lang];

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/billikestudy?igsh=MWFkdGh6ZDRqeXhzNQ==', color: 'hover:text-pink-500' },
    { name: 'Telegram', icon: Send, href: 'https://t.me/Vxzmzxzzl', color: 'hover:text-blue-400' },
    { name: 'WhatsApp Group', icon: MessageCircle, href: 'https://chat.whatsapp.com/J947g2rCs2R1GOMFySE9ii', color: 'hover:text-green-500' },
    { name: 'Discord', icon: MessageSquare, href: 'https://discord.com/users/1339220827111161930', color: 'hover:text-indigo-400' },
  ];

  return (
    <footer className="mt-32 border-t border-white/10 pt-20 pb-10 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2 font-display text-2xl font-bold">
              <InfinityIcon className="text-brand-blue" size={32} />
              <span className="blue-gradient-text">ACADEMIA</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed">
              {t.tagline}. Engineering high-fidelity intelligence systems for the next generation of global scholarship.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/50 transition-all ${social.color} hover:bg-white/10 hover:scale-110`}
                  title={social.name}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-white/30">Intelligence Layers</h4>
            <ul className="space-y-4">
              {['Research Workspace', 'Inference Pipeline', 'Gap Detection', 'Ethics Module'].map(item => (
                <li key={item}>
                  <button onClick={() => setActiveView('workspace')} className="text-sm text-white/50 hover:text-brand-blue transition-colors">{item}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-white/30">Community & Support</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="https://www.instagram.com/billikestudy?igsh=MWFkdGh6ZDRqeXhzNQ==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-white transition-all"
                >
                  <Heart size={16} className="group-hover:fill-current" />
                  OPEN DONATION
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/6283184045899" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-white/50 hover:text-brand-blue transition-colors flex items-center gap-2"
                >
                  Contact Founder
                  <ExternalLink size={12} />
                </a>
              </li>
              {['Whitepaper v1.0', 'Research Lab'].map(item => (
                <li key={item}>
                  <button onClick={() => setActiveView('whitepaper')} className="text-sm text-white/50 hover:text-brand-blue transition-colors text-left">{item}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
             <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-white/30">Intelligence Collective</h4>
             <p className="text-sm text-white/40">Join our growing ecosystem of technical scholars and researchers.</p>
             <a 
              href="https://chat.whatsapp.com/J947g2rCs2R1GOMFySE9ii" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3 bg-brand-blue text-white text-xs font-bold rounded-xl hover:bg-blue-600 transition-all shadow-lg neon-glow flex items-center justify-center gap-2"
             >
                <MessageCircle size={16} />
                JOIN WHATSAPP GROUP
             </a>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">
            © 2026 ACADEMIA.AI SYSTEMS_CORP. ALL_RIGHTS_RESERVED.
          </div>
          <div className="flex items-center gap-8">
            <button className="text-[10px] font-bold text-white/20 hover:text-white uppercase tracking-widest flex items-center gap-1">
              PRIVACY_PROTOCOL <ExternalLink size={10} />
            </button>
            <button className="text-[10px] font-bold text-white/20 hover:text-white uppercase tracking-widest flex items-center gap-1">
              TERMS_OF_INFERENCE <ExternalLink size={10} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
