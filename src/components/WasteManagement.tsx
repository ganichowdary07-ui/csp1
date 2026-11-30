import React, { useState } from 'react';
import { 
  Recycle, 
  RotateCcw, 
  Trash2, 
  ShieldAlert, 
  Layers, 
  Sparkles, 
  Leaf, 
  Check, 
  ArrowRight,
  TrendingDown,
  RefreshCw,
  Box
} from 'lucide-react';

export const WasteManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'5r' | 'circular' | 'compost'>('5r');

  const fiveRs = [
    {
      title: 'Refuse',
      subtitle: 'The 1st & Most Powerful Step',
      desc: 'Decline single-use plastics, excessive packaging, disposable cutlery, and promotional freebies that end up in landfills.',
      icon: <TrendingDown className="w-6 h-6 text-emerald-600" />,
      color: 'border-emerald-200 bg-emerald-50/60 text-emerald-950',
      action: 'Carry reusable cotton tote bags, stainless steel bottles, and refuse plastic bags at checkout.'
    },
    {
      title: 'Reduce',
      subtitle: 'Curb Overconsumption',
      desc: 'Buy only what is needed, choose products with minimal packaging, and prioritize durable, repairable items over short-lived goods.',
      icon: <Layers className="w-6 h-6 text-teal-600" />,
      color: 'border-teal-200 bg-teal-50/60 text-teal-950',
      action: 'Audit household consumption, plan weekly meal menus to cut food spoilage by 40%.'
    },
    {
      title: 'Reuse',
      subtitle: 'Extend Product Lifespan',
      desc: 'Give items a second life. Use sturdy glass jars for pantry storage, refill containers, and donate clothes and books.',
      icon: <RotateCcw className="w-6 h-6 text-cyan-600" />,
      color: 'border-cyan-200 bg-cyan-50/60 text-cyan-950',
      action: 'Repurpose sauce bottles into spice jars; share and borrow tools instead of buying new.'
    },
    {
      title: 'Repurpose',
      subtitle: 'Upcycle With Creativity',
      desc: 'Transform discarded items into functional home or garden items before treating them as municipal refuse.',
      icon: <Sparkles className="w-6 h-6 text-amber-600" />,
      color: 'border-amber-200 bg-amber-50/60 text-amber-950',
      action: 'Turn plastic soda bottles into self-watering seed planters; turn old t-shirts into cleaning rags.'
    },
    {
      title: 'Recycle',
      subtitle: 'Close The Loop Properly',
      desc: 'Segregate dry recyclables (paper, metals, rigid plastics, clean glass) so municipal facilities can remanufacture them.',
      icon: <Recycle className="w-6 h-6 text-blue-600" />,
      color: 'border-blue-200 bg-blue-50/60 text-blue-950',
      action: 'Clean and dry items before tossing into the blue recycling bin. Greasy or soiled materials spoil whole batches.'
    }
  ];

  return (
    <section id="waste-management" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative background accents */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Recycle className="w-3.5 h-3.5" />
            <span>Sustainable Waste Management</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Rethinking Waste: From Linear Disposal to <span className="text-emerald-600">Zero-Waste Living</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Over 2 billion tons of municipal solid waste are generated globally every year. By shifting toward the 5R framework and circular resource loops, we can eliminate 80% of landfill burdens.
          </p>

          {/* Tab Selector */}
          <div className="pt-4 flex items-center justify-center">
            <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <button
                onClick={() => setActiveTab('5r')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === '5r'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                The 5R Hierarchy
              </button>
              <button
                onClick={() => setActiveTab('circular')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'circular'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Linear vs Circular Economy
              </button>
              <button
                onClick={() => setActiveTab('compost')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'compost'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Home Composting Guide
              </button>
            </div>
          </div>
        </div>

        {/* Tab 1: The 5R Hierarchy */}
        {activeTab === '5r' && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 animate-fade-in">
            {fiveRs.map((r, i) => (
              <div
                key={i}
                className={`relative rounded-3xl p-6 border shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between ${r.color}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-xs flex items-center justify-center">
                      {r.icon}
                    </div>
                    <span className="text-2xl font-black opacity-30">0{i + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">{r.title}</h3>
                  <p className="text-xs font-semibold opacity-75 mt-0.5">{r.subtitle}</p>
                  <p className="text-xs mt-3 leading-relaxed opacity-90">{r.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10">
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-75 block mb-1">
                    Daily Habit:
                  </span>
                  <p className="text-xs font-medium leading-snug">{r.action}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Linear vs Circular Economy Comparison */}
        {activeTab === 'circular' && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch animate-fade-in">
            {/* Linear Model */}
            <div className="bg-rose-50/70 border border-rose-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase mb-4">
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>The Obsolete Linear Model</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">Take → Make → Dump</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Raw natural resources are extracted, processed into disposable items with minimal lifespan, and dumped into open landfills or oceans, polluting soils and water reservoirs.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="p-3 bg-white/80 rounded-2xl border border-rose-100 text-xs flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0"></span>
                    <span className="text-slate-700">Depletes non-renewable ores, minerals, and fossil fuels.</span>
                  </div>
                  <div className="p-3 bg-white/80 rounded-2xl border border-rose-100 text-xs flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0"></span>
                    <span className="text-slate-700">Generates toxic leachate that contaminates urban aquifers.</span>
                  </div>
                  <div className="p-3 bg-white/80 rounded-2xl border border-rose-100 text-xs flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0"></span>
                    <span className="text-slate-700">Landfill methane emissions accelerate climate destabilization.</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-rose-100/70 text-rose-900 text-xs font-semibold">
                ⚠️ Result: Overwhelmed municipal dumping yards, health hazards, and microplastic infiltration.
              </div>
            </div>

            {/* Circular Model */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase mb-4">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>The Regenerative Circular Model</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">Design → Use → Return → Remanufacture</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Materials are kept in perpetual circulation through modular design, repair, industrial upcycling, and closed-loop biological and technical recycling cycles.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="p-3 bg-white/80 rounded-2xl border border-emerald-100 text-xs flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-slate-700">Cuts virgin raw material extraction by up to 70%.</span>
                  </div>
                  <div className="p-3 bg-white/80 rounded-2xl border border-emerald-100 text-xs flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-slate-700">Recovers valuable gold, copper, and rare earths from e-waste.</span>
                  </div>
                  <div className="p-3 bg-white/80 rounded-2xl border border-emerald-100 text-xs flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-slate-700">Converts organic bio-waste into organic manure and biogas.</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-emerald-100/70 text-emerald-900 text-xs font-semibold">
                🌱 Result: Zero-landfill cities, lower carbon emissions, and green economic circularity.
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Home Composting Guide */}
        {activeTab === 'compost' && (
          <div className="mt-12 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>The 2:1 Golden Rule</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Turn Kitchen Scraps Into Black Gold for Soil
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Wet organic kitchen waste comprises up to 60% of household garbage. Composting diverts it from rotting anaerobically in landfills (which emits methane) into rich humus.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200">
                    <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
                      🍂 Browns (Carbon Rich - 2 Parts)
                    </span>
                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                      <li>Dry leaves & shredded twigs</li>
                      <li>Plain shredded cardboard & paper</li>
                      <li>Sawdust & coconut coir</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200">
                    <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                      🥦 Greens (Nitrogen Rich - 1 Part)
                    </span>
                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                      <li>Fruit & vegetable peels</li>
                      <li>Coffee grounds & used tea leaves</li>
                      <li>Fresh grass clippings</li>
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                  <span><strong>Never compost at home:</strong> Dairy, cooked meat, bones, or diseased plant clippings.</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-gradient-to-tr from-emerald-900 to-teal-800 text-white rounded-3xl p-6 sm:p-8 space-y-4">
                  <h4 className="text-lg font-bold flex items-center gap-2">
                    <Box className="w-5 h-5 text-emerald-300" />
                    <span>3-Step Simple Aerobic Bin Setup</span>
                  </h4>
                  
                  <div className="space-y-3 text-xs">
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-emerald-200 shrink-0">1</span>
                      <div>
                        <strong className="text-emerald-100 block">Drill Aeration Holes:</strong>
                        <span className="text-slate-300">Take a 20L plastic bucket and drill small holes all around the sides and lid for oxygen flow.</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-emerald-200 shrink-0">2</span>
                      <div>
                        <strong className="text-emerald-100 block">Layer Base & Scraps:</strong>
                        <span className="text-slate-300">Start with 3 inches of dry leaves/coco peat at the bottom. Add chopped kitchen waste and top with dry leaves.</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-emerald-200 shrink-0">3</span>
                      <div>
                        <strong className="text-emerald-100 block">Turn Weekly:</strong>
                        <span className="text-slate-300">Stir once a week with a garden trowel to keep it aerated. In 6 to 8 weeks, you will have sweet-smelling compost!</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="bg-white/10 rounded-xl p-3 text-center text-xs font-semibold text-emerald-200">
                      ⚡ Diverts up to 250 kg of waste per family every single year!
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
