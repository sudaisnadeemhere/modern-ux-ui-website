// Testimonials.jsx
const testimonials = [
  { 
    name: "Sarah Chen", 
    role: "Senior Developer", 
    quote: "This AI-powered development platform has revolutionized how we write code. The intelligent suggestions save us hours every day.",
    image:  "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200", // Put your image path here (e.g., "/images/sarah.jpg")
  },
  { 
    name: "Marcus Rodriguez", 
    role: "Tech Lead", 
    quote: "The automated testing and debugging features are game-changers. We ship code faster and with more confidence than ever before.",
    image:   "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200", // Put your image path here
  },
  { 
    name: "Emily Watson", 
    role: "CTO", 
    quote: "Our development velocity increased by 300% since adopting this platform. It's like having a senior developer pair programming.",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200", // Put your image path here
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
      <div>
        <h2 className="text-6xl font-bold mb-6 leading-tight text-white tracking-tighter">
          What developers are <br/> saying about us
        </h2>
        <p className="text-slate-400 text-lg max-w-md">
          Everything you need to build, test, and deploy applications with AI-powered development tools.
        </p>
      </div>

      <div className="space-y-6">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-[#0a0f1e] p-8 rounded-2xl border border-slate-800 flex gap-4">
            <span className="text-blue-500 text-2xl font-bold">"</span>
            <div>
              <p className="text-slate-300 text-base mb-6 leading-relaxed">
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                {/* Image Placeholder */}
                <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 overflow-hidden">
                   <img 
                     src={t.image} 
                     alt={t.name} 
                     className="w-full h-full object-cover"
                     onError={(e) => e.target.style.display='none'} // Hides the broken icon if path is empty
                   />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}