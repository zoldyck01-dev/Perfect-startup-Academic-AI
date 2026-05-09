/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Lightbulb, 
  Cpu, 
  Globe, 
  FileText, 
  Menu, 
  X, 
  Search, 
  FileSearch, 
  BookOpen, 
  FlaskConical, 
  ShieldCheck, 
  BarChart3, 
  BrainCircuit,
  Workflow,
  ChevronRight,
  Database,
  Layers,
  Sparkles,
  Github,
  Twitter,
  Mail,
  Infinity as InfinityIcon
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { cn } from './lib/utils';
import { Language, translations } from './lib/i18n';

// Sections (will be moved to separate files later if needed)
import Hero from './components/sections/Hero';
import FeatureCards from './components/sections/FeatureCards';
import Dashboard from './components/sections/Dashboard';
import ResearchWorkspace from './components/sections/ResearchWorkspace';
import ArchitecturePipeline from './components/sections/ArchitecturePipeline';
import Whitepaper from './components/sections/Whitepaper';
import TechStack from './components/sections/TechStack';
import Footer from './components/Footer';

type View = 'hero' | 'dashboard' | 'workspace' | 'architecture' | 'whitepaper' | 'about';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeView, setActiveView] = useState<View>('hero');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  const toggleLang = () => setLang(l => l === 'en' ? 'id' : 'en');
  
  const navItems = [
    { id: 'hero', label: t.nav.about, icon: globeIcon }, // Using icons defined below
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'workspace', label: t.nav.workspace, icon: Sparkles },
    { id: 'architecture', label: t.nav.architecture, icon: Layers },
    { id: 'whitepaper', label: t.nav.whitepaper, icon: FileText },
  ];

  return (
    <div className="flex h-screen bg-black overflow-hidden font-sans">
      {/* Sidebar - Desktop */}
      <aside 
        className={cn(
          "hidden md:flex flex-col border-r border-white/10 bg-black/50 backdrop-blur-xl transition-all duration-300",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-blue flex items-center justify-center neon-glow">
                <InfinityIcon size={20} className="text-white" />
              </div>
              <span className="blue-gradient-text">ACADEMIA</span>
            </motion.div>
          )}
          {!isSidebarOpen && (
            <InfinityIcon size={24} className="text-brand-blue mx-auto" />
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1 hover:bg-white/5 rounded-md text-white/50 hover:text-white"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative",
                activeView === item.id 
                  ? "bg-brand-blue/10 text-brand-blue" 
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-colors",
                activeView === item.id ? "text-brand-blue" : "group-hover:text-white"
              )} />
              {isSidebarOpen && (
                <span className="font-medium text-sm tracking-wide">{item.label}</span>
              )}
              {activeView === item.id && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-brand-blue rounded-r-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-4">
          <button 
            onClick={toggleLang}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all"
          >
            <Globe size={18} />
            {isSidebarOpen && <span className="text-sm font-medium">{lang === 'en' ? 'Bahasa Indonesia' : 'English'}</span>}
          </button>
          {isSidebarOpen && (
             <div className="px-3">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold mb-2">Systems Status</div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                  <span className="text-xs text-green-500/80 font-mono">NEURAL_LINK_ACTIVE</span>
                </div>
             </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto scroll-smooth">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-black/80 backdrop-blur-md sticky top-0 z-50 border-bottom border-white/10">
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            <InfinityIcon size={24} className="text-brand-blue" />
            <span className="blue-gradient-text">ACADEMIA</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-40 bg-black flex flex-col p-8 md:hidden"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white">
                  <X size={32} />
                </button>
              </div>
              <nav className="space-y-6">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveView(item.id as View);
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-4 text-2xl font-display font-medium text-white/70 hover:text-white"
                  >
                    <item.icon size={28} />
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-6">
                <button 
                  onClick={toggleLang}
                  className="flex items-center gap-4 text-xl text-white/70"
                >
                  <Globe size={24} />
                  {lang === 'en' ? 'Bahasa Indonesia' : 'English'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic View Content */}
        <div className="max-w-[1600px] mx-auto min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeView === 'hero' && (
                <>
                  <Hero lang={lang} setActiveView={setActiveView} />
                  <FeatureCards lang={lang} />
                  <TechStack lang={lang} />
                </>
              )}
              {activeView === 'dashboard' && <Dashboard lang={lang} />}
              {activeView === 'workspace' && <ResearchWorkspace lang={lang} />}
              {activeView === 'architecture' && <ArchitecturePipeline lang={lang} />}
              {activeView === 'whitepaper' && <Whitepaper lang={lang} />}
            </motion.div>
          </AnimatePresence>
          
          <Footer lang={lang} setActiveView={setActiveView} />
        </div>

        {/* Global Particles / Background Glow */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_-20%,rgba(0,102,255,0.15),transparent_50%)]"></div>
      </main>
    </div>
  );
}

// Icon helper
const globeIcon = (props: any) => <Globe {...props} />;

