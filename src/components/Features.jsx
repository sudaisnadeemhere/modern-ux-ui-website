import React from 'react';
import { motion } from 'framer-motion';

export default function Features() {
  const workflowSteps = [
    {
      title: "AI Code Completion",
      desc: "Intelligent code suggestions powered by advanced AI that learns from your coding patterns. Get real-time assistance with syntax, logic, and best practices.",
      code: "function handleSubmit() {\n  // AI suggests next line\n  const data = await fetch(\"/api/submit\")\n  // Auto-completed by AI\n}",
      side: 'left'
    },
    {
      title: "Automated Testing",
      desc: "Generate comprehensive test suites automatically. Our AI analyzes your code and creates unit tests, integration tests, and edge case coverage.",
      code: "describe(\"User Authentication\", () => {\n  it(\"should login successfully\", () => {\n    // Test implementation\n  })\n})",
      side: 'right'
    }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Your Complete Development</h2>
        <h2 className="text-4xl md:text-5xl font-bold text-blue-400">Workflow</h2>
      </div>

      <div className="space-y-32">
        {workflowSteps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex flex-col ${step.side === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}
          >
            <div className="flex-1 bg-[#0f172a] p-8 rounded-2xl border border-slate-800 w-full font-mono text-sm text-blue-300/80 shadow-inner">
               <pre><code>{step.code}</code></pre>
            </div>
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
              <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}