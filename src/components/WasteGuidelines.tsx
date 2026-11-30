import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Info, 
  AlertTriangle, 
  Clock, 
  Sparkles,
  ArrowRight,
  Filter
} from 'lucide-react';
import { WASTE_ITEMS } from '../data/mockData';
import { WasteBinType } from '../types';

export const WasteGuidelines: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBin, setSelectedBin] = useState<WasteBinType | 'all'>('all');

  const filteredItems = useMemo(() => {
    return WASTE_ITEMS.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.instructions.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesBin = selectedBin === 'all' || item.bin === selectedBin;
      return matchesSearch && matchesBin;
    });
  }, [searchQuery, selectedBin]);

  const binConfigs = [
    { type: 'all', label: 'All Waste Streams', color: 'bg-slate-800 text-white' },
    { type: 'organic', label: '🟢 Green Bin (Wet/Organic)', color: 'bg-emerald-600 text-white' },
    { type: 'recyclable', label: '🔵 Blue Bin (Dry Recyclables)', color: 'bg-blue-600 text-white' },
    { type: 'hazardous', label: '🟡 Red/Amber (Hazardous & E-Waste)', color: 'bg-amber-600 text-white' },
    { type: 'residual', label: '⚫ Grey/Black (Sanitary/Residual)', color: 'bg-slate-700 text-white' },
  ];

  const dosAndDonts = {
    dos: [
      'Rinse & air-dry milk pouches, beverage cartons, and plastic bottles before binning.',
      'Keep two separate small dustbins at home: one for wet food scraps, one for dry packaging.',
      'Flatten corrugated cardboard boxes to save space in collection vehicles.',
      'Wrap broken glass safely in thick newspaper and clearly label before handing over.',
      'Hand over lithium batteries and electronic chargers exclusively to authorized e-waste drives.'
    ],
    donts: [
      'DO NOT throw soiled sanitary napkins or baby diapers with dry paper or plastic recyclables.',
      'DO NOT mix grease-soaked pizza boxes into clean paper recycling (compost them instead).',
      'DO NOT pour expired medicines, paint thinners, or motor oils down sinks or toilets.',
      'DO NOT burn dry leaves or plastic waste in open street piles (releases carcinogenic dioxins).',
      'DO NOT bag recyclables in black opaque trash bags; collection centers may reject them as trash.'
    ]
  };

  return (
    <section id="disposal-guide" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Trash2 className="w-3.5 h-3.5" />
            <span>Interactive Sorting Encyclopedia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Waste Disposal Guidelines: <span className="text-emerald-600">"Where Does It Go?"</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Proper segregation at source is the single most critical factor in diverting waste from landfills. Search any household item to find its exact bin, decomposition timeframe, and handling rule.
          </p>
        </div>

        {/* Search & Bin Filter Bar */}
        <div className="mt-10 max-w-4xl mx-auto space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search item (e.g., 'plastic bottle', 'batteries', 'apple peel', 'medicine', 'pizza box')..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-xs text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs font-semibold text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {binConfigs.map((bin) => (
              <button
                key={bin.type}
                onClick={() => setSelectedBin(bin.type as WasteBinType | 'all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedBin === bin.type
                    ? `${bin.color} shadow-sm scale-105`
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {bin.label}
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        <div className="mt-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 max-w-lg mx-auto p-6">
              <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
              <h4 className="font-bold text-slate-900">No matching waste items found</h4>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for general terms like "paper", "battery", "peel", or "glass".
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedBin('all'); }}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredItems.map((item) => {
                const badgeColor =
                  item.bin === 'organic'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    : item.bin === 'recyclable'
                    ? 'bg-blue-100 text-blue-800 border-blue-200'
                    : item.bin === 'hazardous'
                    ? 'bg-amber-100 text-amber-900 border-amber-200'
                    : 'bg-slate-200 text-slate-800 border-slate-300';

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${badgeColor}`}>
                          {item.category}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                          <Clock className="w-3 h-3" />
                          <span>{item.decompositionTime}</span>
                        </div>
                      </div>

                      <h3 className="font-bold text-slate-900 text-base mt-2 group-hover:text-emerald-700 transition-colors">
                        {item.name}
                      </h3>

                      <p className="text-xs text-slate-600 mt-2 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                        {item.instructions}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">Target Bin:</span>
                      <span className="font-bold capitalize text-slate-800 flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.binColor}`}></span>
                        {item.bin} Bin
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Dos and Don'ts Section */}
        <div className="mt-16 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-extrabold text-slate-900">
              Universal Waste Segregation Rules: Dos & Don'ts
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Follow these ground rules every morning before handing your bins to sanitation workers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* DOs */}
            <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>The DOs of Smart Disposal</span>
              </div>
              <ul className="space-y-3">
                {dosAndDonts.dos.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-slate-700 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DONTs */}
            <div className="bg-rose-50/60 border border-rose-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-rose-800 font-bold text-base">
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>The DON'Ts to Avoid at All Costs</span>
              </div>
              <ul className="space-y-3">
                {dosAndDonts.donts.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-slate-700 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
