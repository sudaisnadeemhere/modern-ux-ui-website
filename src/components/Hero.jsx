import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const tabs = [
  { id: 'App.jsx', code: `import { useState } from "react";\nimport { CodeFlow } from "@codeflow/ai";\n\nfunction App() {\n  const [code, setCode] = useState("");\n\n  const handleAICompletion = async () => {\n    const suggestion = await CodeFlow.complete(code);\n    setCode(suggestion);\n  };` },
  { id: 'Hero.jsx', code: `export default function Hero() {\n  const [isTyping, setIsTyping] = useState(false);\n\n  useEffect(() => {\n    const timer = setTimeout(() => {\n      setIsTyping(true);\n    }, 1000);\n    return () => clearTimeout(timer);\n  }, []);` },
  { id: 'Navbar.jsx', code: `const Navbar = () => {\n  return (\n    <nav className="flex justify-between">\n      <Logo />\n      <Links />\n    </nav>\n  );\n};` }
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('App.jsx');

  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-6">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" /> Introducing CodeFlow AI
        </span>
        <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
          Code Faster <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Build Better</span> <br />
          With CodeFlow AI
        </h1>
        <p className="text-slate-400 text-lg mb-10 max-w-lg">
          Accelerate your development workflow with intelligent code completion, automated testing, and smart debugging. Ship production-ready code 10x faster.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold transition-all flex items-center gap-2">
            Start Coding Free <span>→</span>
          </button>
          <button className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl font-semibold border border-slate-700 transition-all flex items-center gap-2">
            <Play size={18} fill="currentColor" /> Watch Demo
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="bg-[#0f172a] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-[#1e293b]/50 border-b border-slate-800">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs text-slate-400 ml-2">CodeFlow AI</span>
          </div>
          <div className="p-4 flex gap-2">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-md text-sm transition-all ${activeTab === tab.id ? 'bg-blue-600/20 border border-blue-500/50 text-blue-400' : 'bg-slate-800/50 text-slate-500 border border-transparent'}`}
              >
                {tab.id}
              </button>
            ))}
          </div>
          <div className="p-6 font-mono text-sm min-h-[300px] overflow-x-auto">
            <pre className="text-slate-300">
              <code>{tabs.find(t => t.id === activeTab).code}</code>
            </pre>
          </div>
        </div>
        
        {/* Floating Tooltip Mock */}
        <div className="absolute -bottom-6 -right-6 bg-blue-900/40 backdrop-blur-xl border border-blue-500/30 p-4 rounded-xl shadow-2xl max-w-[240px]">
          <div className="flex items-center gap-2 text-blue-400 mb-1">
             <span className="text-xs font-bold uppercase tracking-wider">AI Smart Completion</span>
          </div>
          <p className="text-xs text-slate-300">AI-powered code suggestions in real-time</p>
        </div>
      </motion.div>
    </section>
  );
}