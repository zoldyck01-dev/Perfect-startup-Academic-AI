import { Language } from '../../lib/i18n';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  LineChart,
  Line
} from 'recharts';
import { TrendingUp, Users, FileText, Zap, Brain } from 'lucide-react';

const data = [
  { name: 'Mon', sessions: 24, accuracy: 88, intensity: 45 },
  { name: 'Tue', sessions: 32, accuracy: 92, intensity: 52 },
  { name: 'Wed', sessions: 28, accuracy: 91, intensity: 48 },
  { name: 'Thu', sessions: 45, accuracy: 95, intensity: 65 },
  { name: 'Fri', sessions: 38, accuracy: 93, intensity: 58 },
  { name: 'Sat', sessions: 22, accuracy: 96, intensity: 35 },
  { name: 'Sun', sessions: 25, accuracy: 94, intensity: 40 },
];

interface DashboardProps {
  lang: Language;
}

export default function Dashboard({ lang }: DashboardProps) {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-aos="fade-down">
         <div>
            <h1 className="text-3xl font-display font-bold">Academic Performance Index</h1>
            <p className="text-white/40">Real-time monitoring of scholarly throughput and AI assistance metrics.</p>
         </div>
         <div className="flex items-center gap-4">
            <div className="px-3 py-1 rounded bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-xs font-bold">v3.1.2-STABLE</div>
            <div className="text-xs text-white/30 font-mono italic">LAST_REFRESH: {new Date().toLocaleTimeString()}</div>
         </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Research Sessions", value: "128", trend: "+12%", icon: Zap },
          { label: "Concepts Learned", value: "452", trend: "+24%", icon: Brain },
          { label: "Papers Processed", value: "89", trend: "+8%", icon: FileText },
          { label: "Confidence Score", value: "98.2%", trend: "+2.1%", icon: TrendingUp },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl relative overflow-hidden group" data-aos="zoom-in" data-aos-delay={i * 50}>
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-100 transition-opacity">
              <stat.icon size={24} className="text-brand-blue" />
            </div>
            <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-2">{stat.label}</p>
            <div className="flex items-end gap-3">
              <h3 className="text-3xl font-bold">{stat.value}</h3>
              <span className="text-xs text-green-500 font-bold mb-1">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl" data-aos="fade-up">
          <h3 className="text-lg font-bold mb-8 flex items-center justify-between">
            Learning Velocity
            <span className="text-xs font-normal text-white/30">Sessions / Day</span>
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0066ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#0066ff' }}
                />
                <Area type="monotone" dataKey="sessions" stroke="#0066ff" fillOpacity={1} fill="url(#colorSessions)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl" data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-lg font-bold mb-8 flex items-center justify-between">
            AI Inference Bias Stability
            <span className="text-xs font-normal text-white/30">% Accuracy</span>
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#555" fontSize={12} domain={[80, 100]} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="accuracy" stroke="#0066ff" strokeWidth={3} dot={{ r: 4, fill: '#0066ff', strokeWidth: 2, stroke: '#000' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
         <div className="lg:col-span-1 glass p-8 rounded-3xl flex flex-col justify-between" data-aos="fade-right">
            <div className="space-y-4">
               <h3 className="text-lg font-bold">Instruction Density</h3>
               <p className="text-xs text-white/40 leading-relaxed">Complexity of queries processed by the semantic layer over the last 24 working hours.</p>
            </div>
            <div className="mt-8 space-y-4">
               {[
                 { label: "Technical", val: 85, color: "bg-blue-500" },
                 { label: "Theoretical", val: 62, color: "bg-purple-500" },
                 { label: "Applied", val: 45, color: "bg-amber-500" }
               ].map((item, i) => (
                 <div key={i} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold uppercase text-white/40">
                       <span>{item.label}</span>
                       <span>{item.val}%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.val}%` }}
                          transition={{ duration: 1, delay: i * 0.2 }}
                          className={cn("h-full", item.color)} 
                       />
                    </div>
                 </div>
               ))}
            </div>
         </div>
         
         <div className="lg:col-span-2 glass p-8 rounded-3xl flex flex-col items-center justify-center text-center space-y-4" data-aos="fade-left">
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-brand-blue/30 flex items-center justify-center animate-spin-slow">
               <Zap className="text-brand-blue" size={32} />
            </div>
            <h3 className="text-xl font-bold">Predictive Intelligence Active</h3>
            <p className="text-sm text-white/40 max-w-sm">The background heuristic engine is currently mapping potential research gaps based on your active workspace papers.</p>
            <button className="px-6 py-2 bg-brand-blue/10 border border-brand-blue/30 text-brand-blue text-xs font-bold rounded-full hover:bg-brand-blue hover:text-white transition-all">VIEW MAP DETAIL</button>
         </div>
      </div>
    </div>
  );
}
