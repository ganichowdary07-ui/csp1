import React, { useState } from 'react';
import { Droplets, Trash2, ArrowRight, ShieldCheck, Heart, Sparkles, MapPin, AlertCircle, Waves, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ECO_STATS } from '../data/mockData';

interface HeroProps {
  onOpenReportModal: () => void;
  onExploreClick: () => void;
  totalComplaints: number;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReportModal, onExploreClick, totalComplaints }) => {
  const [pledged, setPledged] = useState(false);
  const [pledgeCount, setPledgeCount] = useState(14820);

  const handlePledge = () => {
    if (!pledged) {
      setPledged(true);
      setPledgeCount(prev => prev + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#06b6d4', '#3b82f6', '#34d399']
      });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute top-0 left-1/4 -z-10 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-10 right-1/4 -z-10 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none animate-float-slow"></div>
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 -z-10 w-full max-w-5xl h-64 bg-gradient-to-r from-emerald-100/40 via-cyan-100/40 to-blue-100/40 blur-2xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline and CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>UN SDGs 6 & 12 • Clean Water & Responsible Consumption</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Preserving Every <span className="gradient-water-text">Drop</span>,<br className="hidden sm:inline" />
              Reclaiming Every <span className="gradient-eco-text">Resource</span>.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Empowering communities with smart waste segregation guidelines, proactive water conservation systems, and a <strong className="text-slate-800 font-semibold">transparent public complaint portal</strong> where civic issues are heard, tracked, and resolved in real time.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={onOpenReportModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <AlertCircle className="w-5 h-5" />
                <span>File a Public Complaint</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </button>

              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition-all hover:border-slate-300"
              >
                <span>Explore Eco Guides</span>
              </button>
            </div>

            {/* Live Citizen Ticker & Eco Pledge */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span><strong className="text-slate-900 font-bold">{totalComplaints}</strong> Community Reports Active</span>
              </div>

              <button
                onClick={handlePledge}
                disabled={pledged}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all text-xs font-semibold ${
                  pledged
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-white hover:bg-emerald-50/50 border-slate-200 text-slate-700 hover:text-emerald-700 shadow-xs'
                }`}
              >
                {pledged ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Pledged! ({pledgeCount.toLocaleString()} Citizens)</span>
                  </>
                ) : (
                  <>
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    <span>Take the 20L Water & Zero-Waste Pledge</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Glass Card Container */}
              <div className="relative z-10 bg-gradient-to-b from-white/95 to-slate-50/90 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 backdrop-blur-md">
                
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-100 text-cyan-700">
                      <Waves className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">Real-Time Community Pulse</h3>
                      <p className="text-xs text-slate-500">Live ecological response status</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    Live Feed
                  </span>
                </div>

                {/* Feature highlight items */}
                <div className="mt-5 space-y-3.5">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-slate-100 shadow-xs">
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 mt-0.5 shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-900">Segregation At Source</h4>
                        <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">4-Bin System</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Separate Organic, Dry Recyclable, Hazardous & E-Waste before disposal.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-slate-100 shadow-xs">
                    <div className="p-2 rounded-xl bg-cyan-50 text-cyan-600 mt-0.5 shrink-0">
                      <Droplets className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-900">Water Security Network</h4>
                        <span className="text-[10px] font-semibold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-md">Rain Catchment</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Harvest 100,000L+ annually per household via roof filters and recharge wells.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-slate-100 shadow-xs">
                    <div className="p-2 rounded-xl bg-rose-50 text-rose-600 mt-0.5 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-900">Public Accountability Board</h4>
                        <span className="text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">Civic Action</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">File water leaks & illegal dumps. Every complaint is visible to all citizens.</p>
                    </div>
                  </div>
                </div>

                {/* Micro CTA in card */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Need municipal resolution?</span>
                  <button
                    onClick={onOpenReportModal}
                    className="font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
                  >
                    <span>Submit Report</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

              {/* Decorative floating badge */}
              <div className="absolute -top-4 -right-4 z-20 bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-3 rounded-2xl shadow-lg flex items-center gap-2 transform rotate-2 animate-float-slow">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-bold">100% Transparent</span>
              </div>
            </div>
          </div>

        </div>

        {/* Global Statistics Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {ECO_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.unit}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {stat.trend}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {stat.value}
              </div>
              <p className="text-xs text-slate-600 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
