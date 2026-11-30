import React, { useState } from 'react';
import { 
  Droplets, 
  Trash2, 
  PhoneCall, 
  Mail, 
  ExternalLink, 
  ShieldCheck, 
  Heart,
  Send,
  CheckCircle2
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Emergency Hotlines Strip */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-800 to-cyan-950 rounded-3xl p-6 sm:p-8 border border-emerald-800/40 shadow-xl mb-14">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center justify-center lg:justify-start gap-1.5">
                <PhoneCall className="w-4 h-4" />
                <span>24/7 Rapid Emergency Response</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Urgent Main Burst or Hazardous Waste Leak?
              </h3>
              <p className="text-xs text-slate-300">
                Call toll-free municipal emergency dispatches directly for immediate onsite containment.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="tel:18004259283"
                className="px-4 py-2.5 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/40 border border-cyan-500/50 text-cyan-200 text-xs font-bold transition-colors flex items-center gap-2"
              >
                <Droplets className="w-4 h-4 text-cyan-400" />
                <span>Water Leak: 1800-425-WATER</span>
              </a>

              <a
                href="tel:18001122532"
                className="px-4 py-2.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/40 border border-emerald-500/50 text-emerald-200 text-xs font-bold transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4 text-emerald-400" />
                <span>Illegal Dump: 1800-112-CLEAN</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-md">
                <Trash2 className="w-4 h-4 text-emerald-100" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                Aqua<span className="text-emerald-400">Eco</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              AquaEco is a civic environmental awareness platform bridging the gap between citizen stewardship and municipal accountability. Protecting water resources and driving zero-landfill communities.
            </p>

            <div className="text-xs text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Certified under Urban Ecological Guidelines</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors">Home Overview</a></li>
              <li><a href="#waste-management" className="hover:text-emerald-400 transition-colors">Waste 5R Framework</a></li>
              <li><a href="#water-conservation" className="hover:text-emerald-400 transition-colors">Rainwater Catchment</a></li>
              <li><a href="#disposal-guide" className="hover:text-emerald-400 transition-colors">Disposal Encyclopedia</a></li>
              <li><a href="#water-tips" className="hover:text-emerald-400 transition-colors">Water Calculator</a></li>
              <li><a href="#community-reports" className="hover:text-emerald-400 transition-colors">Public Complaints</a></li>
            </ul>
          </div>

          {/* Guidelines & Policies */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Guidelines & Protocols</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">4-Color Waste Bin Color Codes</li>
              <li className="hover:text-white transition-colors cursor-pointer">Rainwater Harvesting Rebate Schemes</li>
              <li className="hover:text-white transition-colors cursor-pointer">E-Waste Drop-Off Center Directory</li>
              <li className="hover:text-white transition-colors cursor-pointer">Greywater Subsurface Plumbing Manual</li>
              <li className="hover:text-white transition-colors cursor-pointer">Citizen Whistleblower Privacy Charter</li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Eco Digest</h4>
            <p className="text-xs text-slate-400">
              Subscribe to get seasonal water conservation alerts and composting masterclasses.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Thank you! Subscribed to eco updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-3.5 py-2 rounded-l-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-r-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AquaEco Management Portal. Built for clean rivers and zero-waste cities.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Every Drop Protected</span>
            <span>•</span>
            <span>Every Resource Reclaimed</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
