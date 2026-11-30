import React, { useState } from 'react';
import { 
  Droplets, 
  CloudRain, 
  Filter, 
  Layers, 
  ArrowDownCircle, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck,
  Waves,
  SunMedium
} from 'lucide-react';

export const WaterConservation: React.FC = () => {
  const [activeSystem, setActiveSystem] = useState<'rainwater' | 'greywater' | 'aquifer'>('rainwater');

  const rwhSteps = [
    {
      step: '01',
      title: 'Catchment Roof Surface',
      desc: 'Clean concrete, metal, or tiled roof collects unpolluted precipitation during heavy monsoon showers.',
      icon: <CloudRain className="w-5 h-5 text-cyan-600" />
    },
    {
      step: '02',
      title: 'Gutter & First Flush Diverter',
      desc: 'Initial 10-15 minutes of rainfall carrying rooftop dust, pollen, and debris is diverted away automatically.',
      icon: <Layers className="w-5 h-5 text-blue-600" />
    },
    {
      step: '03',
      title: 'Multi-Stage Mechanical Filter',
      desc: 'Passes through graduated gravel, coarse sand, and activated charcoal to remove suspended particulates.',
      icon: <Filter className="w-5 h-5 text-teal-600" />
    },
    {
      step: '04',
      title: 'Storage & Percolation Recharge Well',
      desc: 'Stores treated rainwater in covered sumps or injects it deep into subsoil aquifers via slotted borewell recharge pipes.',
      icon: <ArrowDownCircle className="w-5 h-5 text-emerald-600" />
    }
  ];

  return (
    <section id="water-conservation" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative blue gradients */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-cyan-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            <Droplets className="w-3.5 h-3.5" />
            <span>Water Security & Preservation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Protecting Earth’s Most Precious Liquid: <span className="text-cyan-600">Smart Water Stewardship</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Freshwater represents less than 1% of all water on Earth. Through rainwater harvesting, decentralized greywater reuse, and aquifer restoration, we can guarantee water security for future generations.
          </p>

          {/* System Mode Switcher */}
          <div className="pt-4 flex items-center justify-center">
            <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200 shadow-inner">
              <button
                onClick={() => setActiveSystem('rainwater')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeSystem === 'rainwater'
                    ? 'bg-white text-cyan-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Rainwater Harvesting (RWH)
              </button>
              <button
                onClick={() => setActiveSystem('greywater')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeSystem === 'greywater'
                    ? 'bg-white text-cyan-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Greywater Recycling
              </button>
              <button
                onClick={() => setActiveSystem('aquifer')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeSystem === 'aquifer'
                    ? 'bg-white text-cyan-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Aquifer Recharge
              </button>
            </div>
          </div>
        </div>

        {/* System 1: Rainwater Harvesting Blueprint */}
        {activeSystem === 'rainwater' && (
          <div className="mt-12 bg-gradient-to-b from-cyan-50/50 to-blue-50/30 rounded-3xl p-6 sm:p-10 border border-cyan-100 animate-fade-in">
            <div className="flex flex-col lg:flex-row gap-8 items-center justify-between mb-10 pb-8 border-b border-cyan-200/60">
              <div className="space-y-2">
                <span className="text-xs font-bold text-cyan-700 uppercase tracking-wider">Blueprint & Workflow</span>
                <h3 className="text-2xl font-extrabold text-slate-900">Rooftop Catchment & Filtration Architecture</h3>
                <p className="text-sm text-slate-600 max-w-2xl">
                  A typical 1,000 sq.ft roof in a region with 800mm annual rainfall can capture over <strong className="text-cyan-700">75,000 liters of pure water</strong> each season!
                </p>
              </div>
              <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-cyan-200 shadow-xs shrink-0">
                <Droplets className="w-6 h-6 text-cyan-500 animate-bounce" />
                <div>
                  <div className="text-lg font-bold text-slate-900">100,000+ Liters</div>
                  <div className="text-[11px] text-slate-500 font-medium">Average Annual Household Yield</div>
                </div>
              </div>
            </div>

            {/* 4 Steps Interactive Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rwhSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-cyan-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-cyan-50">{step.icon}</div>
                      <span className="text-xs font-black text-cyan-600 bg-cyan-50 px-2 py-1 rounded-md">
                        STAGE {step.step}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-base">{step.title}</h4>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-cyan-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Low-maintenance mechanism</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Practical Impact Banner */}
            <div className="mt-8 p-5 bg-white rounded-2xl border border-cyan-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-700">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  <strong>Potable Quality:</strong> After boiling or UV filtration, harvested rain is naturally soft, free from total dissolved solids (TDS) and ideal for cooking and drinking.
                </span>
              </div>
              <div className="text-cyan-700 font-bold shrink-0">
                SDG 6.1 Clean Water Target
              </div>
            </div>
          </div>
        )}

        {/* System 2: Greywater Recycling */}
        {activeSystem === 'greywater' && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase">
                <Waves className="w-3.5 h-3.5" />
                <span>Circular Domestic Water</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Greywater vs Blackwater: Reclaim 60% of Indoor Water
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Greywater comes from showers, baths, washing machines, and bathroom sinks. It contains negligible pathogens compared to blackwater (toilet waste) and can be safely reused for toilet flushing and garden irrigation.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs">
                  <strong className="text-emerald-900 block font-bold mb-1">
                    ✅ Safe for Greywater Recycling:
                  </strong>
                  <p className="text-emerald-800">
                    Shower & bathtub drain water, bathroom sink rinse, laundry wash cycle (with eco-friendly, biodegradable detergents).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs">
                  <strong className="text-rose-900 block font-bold mb-1">
                    ❌ Blackwater (Never Mix Into Greywater):
                  </strong>
                  <p className="text-rose-800">
                    Toilet effluent and kitchen sink drains containing grease, animal fats, or raw meat juices (harbor bacteria).
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-5">
              <h4 className="text-lg font-bold text-teal-300">Simple Gravity Greywater System</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                A simple reed-bed filter or mechanical surge drum redirects shower runoff to sub-surface garden mulch basins, preventing puddle formation and mosquito breeding.
              </p>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                  <span className="text-slate-300">Daily greywater generated per person:</span>
                  <strong className="text-teal-400 font-bold">~60 - 80 Liters</strong>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                  <span className="text-slate-300">Garden drinking water saved:</span>
                  <strong className="text-emerald-400 font-bold">Up to 100%</strong>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                  <span className="text-slate-300">Municipal sewer load reduction:</span>
                  <strong className="text-cyan-400 font-bold">50% lower burden</strong>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-teal-500/20 border border-teal-500/40 text-[11px] text-teal-200">
                💡 <strong>Eco-Tip:</strong> Use plant-friendly low-sodium, boron-free laundry powders so recycled greywater acts as mild nourishment for garden soil.
              </div>
            </div>
          </div>
        )}

        {/* System 3: Aquifer & Groundwater Recharge */}
        {activeSystem === 'aquifer' && (
          <div className="mt-12 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase">
                  <ArrowDownCircle className="w-3.5 h-3.5" />
                  <span>Groundwater Table Restoration</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Recharging the Underground Reservoirs
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Urban concrete jungles prevent rainwater from naturally soaking into subsoil aquifers. By implementing percolation pits and permeable pavements, we stop urban flash floods and revitalize sinking water tables.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <h5 className="font-bold text-slate-900 mb-1">Percolation Recharge Pits</h5>
                    <p className="text-slate-600">
                      Excavated pits filled with pebbles and boulders that capture storm runoff and inject moisture 15–20 feet underground.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <h5 className="font-bold text-slate-900 mb-1">Permeable Pavers</h5>
                    <p className="text-slate-600">
                      Porous interlocking driveway blocks allowing 80% of rainwater to seep naturally into surrounding soil rather than storm drains.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-gradient-to-br from-blue-900 to-cyan-950 text-white rounded-3xl p-6 sm:p-8 space-y-4">
                <h4 className="font-bold text-cyan-200 text-base">The Crisis of Sinking Borewells</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  In rapidly expanding cities, water tables have fallen by over 150 meters due to unregulated extraction. Deep borewells frequently pump heavy metal contaminants (arsenic, fluorides) once depleted.
                </p>

                <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md space-y-2 text-xs">
                  <div className="flex justify-between text-slate-200">
                    <span>Community Borewell Recovery Rate:</span>
                    <strong className="text-emerald-300">+2.4 meters/yr</strong>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full w-3/4 rounded-full"></div>
                  </div>
                  <p className="text-[10px] text-slate-300">Achievable when at least 30% of properties install active recharge shafts.</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
