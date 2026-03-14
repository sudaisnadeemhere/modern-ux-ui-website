import React from 'react';
import { Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Security', 'Roadmap', 'Changelog'],
    Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
    Resources: ['Documentation', 'Help Center', 'Community', 'API Reference', 'Status'],
    Legal: ['Privacy', 'Terms', 'Cookie Policy', 'Licenses', 'Compliance']
  };

  return (
    <footer className="bg-[#020617] pt-20 pb-10 border-t border-slate-800 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-500 rounded-lg" />
              <span className="text-xl font-bold">CodeFlow</span>
            </div>
            <p className="text-slate-400 max-w-xs mb-8">
              Transform your workflow with AI-powered tools and automation. Built for modern teams.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-slate-800/50 hover:bg-slate-800 rounded-lg border border-slate-700 transition-all text-slate-400 hover:text-white">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold mb-6">{title}</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                {links.map(link => <li key={link} className="hover:text-blue-400 cursor-pointer">{link}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2026 CodeFlow. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;