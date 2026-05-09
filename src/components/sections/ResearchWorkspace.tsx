import { useState, useRef, useEffect } from 'react';
import { Language } from '../../lib/i18n';
import { askGemini } from '../../lib/gemini';
import { Send, Sparkles, SendHorizonal, Bot, User, Trash2, Maximize2, Minimize2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ResearchWorkspaceProps {
  lang: Language;
}

export default function ResearchWorkspace({ lang }: ResearchWorkspaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: lang === 'en' ? "Welcome to the **Research Intelligence Workspace**. Upload a paper or ask a technical question to begin scholarly analysis." : "Selamat datang di **Ruang Kerja Kecerdasan Riset**. Unggah makalah atau ajukan pertanyaan teknis untuk memulai analisis ilmiah." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    const response = await askGemini(userMessage);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] p-6 max-w-6xl mx-auto flex flex-col" data-aos="fade-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center">
              <Sparkles className="text-brand-blue" size={24} />
           </div>
           <div>
              <h1 className="text-2xl font-display font-bold">Research Workspace</h1>
              <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                 <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">GEMINI_INTELLIGENCE_ONLINE</span>
              </div>
           </div>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setMessages([])} className="p-2 hover:bg-white/5 rounded-lg text-white/30 hover:text-red-500 transition-colors">
              <Trash2 size={20} />
           </button>
        </div>
      </div>

      <div className="flex-1 glass rounded-3xl flex flex-col overflow-hidden relative">
        {/* Chat History */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-4 max-w-4xl",
                m.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg",
                m.role === 'assistant' ? "bg-brand-blue text-white" : "bg-white/10 text-white/70"
              )}>
                {m.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={cn(
                "p-5 rounded-3xl leading-relaxed text-sm",
                m.role === 'assistant' 
                  ? "bg-white/5 border border-white/10 text-white/80" 
                  : "bg-brand-blue text-white shadow-[0_0_15px_rgba(0,102,255,0.2)]"
              )}>
                <div className="markdown-body prose prose-invert max-w-none">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
             <div className="flex gap-4 max-w-4xl">
                <div className="w-10 h-10 rounded-full bg-brand-blue flex items-center justify-center animate-pulse">
                   <Bot size={20} />
                </div>
                <div className="p-5 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-1">
                   <div className="w-1 h-1 bg-brand-blue rounded-full animate-bounce"></div>
                   <div className="w-1 h-1 bg-brand-blue rounded-full animate-bounce [animation-delay:0.2s]"></div>
                   <div className="w-1 h-1 bg-brand-blue rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
             </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-md">
           <div className="relative group">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={lang === 'en' ? "Summarize this theory or ask a question..." : "Ringkas teori ini atau ajukan pertanyaan..."}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pr-24 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-all resize-none min-h-[60px] max-h-[200px]"
                rows={1}
              />
              <div className="absolute right-3 bottom-3 flex items-center gap-2">
                 <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="p-3 bg-brand-blue text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:grayscale transition-all shadow-lg neon-glow"
                 >
                    <SendHorizonal size={20} />
                 </button>
              </div>
           </div>
           <div className="flex items-center gap-4 mt-3 px-2">
              <div className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Research Shortcuts:</div>
              <button 
                onClick={() => setInput(lang === 'en' ? "Summarize linear regression" : "Ringkas regresi linear")}
                className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/40 hover:text-brand-blue hover:border-brand-blue/30 transition-all"
              >
                SUMMARY
              </button>
              <button 
                onClick={() => setInput(lang === 'en' ? "Generate thesis ideas for AI Ethics" : "Hasilkan ide tesis untuk Etika AI")}
                className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/40 hover:text-brand-blue hover:border-brand-blue/30 transition-all"
              >
                IDEATION
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
