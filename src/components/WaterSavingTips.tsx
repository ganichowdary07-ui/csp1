import React, { useState, useMemo } from 'react';
import { 
  Droplets, 
  ShowerHead, 
  Sparkles, 
  Calculator, 
  Check, 
  ArrowRight,
  TrendingDown,
  Home,
  CheckCircle2,
  Sliders,
  DollarSign
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WATER_TIPS } from '../data/mockData';

export const WaterSavingTips: React.FC = () => {
  const [selectedRoom, setSelectedRoom] = useState<'all' | 'bathroom' | 'kitchen' | 'laundry' | 'garden'>('all');
  
  // Calculator state
  const [showerMinutes, setShowerMinutes] = useState(10);
  const [tapRunningBrushing, setTapRunningBrushing] = useState(true);
  const [toiletFlushes, setToiletFlushes] = useState(5);
  const [laundryLoadsPerWeek, setLaundryLoadsPerWeek] = useState(4);
  const [gardenMinutes, setGardenMinutes] = useState(15);

  // Daily action checklist state
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>({
    'h1': true,
    'h2': false,
    'h3': false,
    'h4': true,
  });

  const habitsList = [
    { id: 'h1', title: 'Turned off tap while brushing teeth', liters: 24 },
    { id: 'h2', title: 'Kept shower under 5 minutes', liters: 50 },
    { id: 'h3', title: 'Reused vegetable/rice rinse water for plants', liters: 15 },
    { id: 'h4', title: 'Ran washing machine with full load only', liters: 40 },
    { id: 'h5', title: 'Checked toilet cistern for silent leaks', liters: 100 },
  ];

  const toggleHabit = (id: string, liters: number) => {
    const next = !checkedHabits[id];
    setCheckedHabits(prev => ({ ...prev, [id]: next }));
    if (next) {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#06b6d4', '#0284c7', '#38bdf8']
      });
    }
  };

  const totalSavedToday = useMemo(() => {
    return habitsList.reduce((acc, h) => {
      return checkedHabits[h.id] ? acc + h.liters : acc;
    }, 0);
  }, [checkedHabits]);

  // Calculations
  const dailyShowerLitres = showerMinutes * 9; // 9L per min
  const dailyTapBrushingLitres = tapRunningBrushing ? 24 : 4;
  const dailyToiletLitres = toiletFlushes * 9; // 9L standard flush
  const dailyLaundryLitres = Math.round((laundryLoadsPerWeek * 60) / 7);
  const dailyGardenLitres = gardenMinutes * 12; // 12L per min hose

  const totalDailyUsage = dailyShowerLitres + dailyTapBrushingLitres + dailyToiletLitres + dailyLaundryLitres + dailyGardenLitres;
  
  // Eco optimized usage
  const ecoShowerLitres = Math.min(showerMinutes, 5) * 6; // 6L low-flow head
  const ecoTapBrushingLitres = 4;
  const ecoToiletLitres = toiletFlushes * 4.5; // dual-flush
  const ecoLaundryLitres = Math.round((Math.max(1, laundryLoadsPerWeek - 1) * 45) / 7);
  const ecoGardenLitres = gardenMinutes > 0 ? (gardenMinutes * 4) : 0; // drip irrigation
  
  const totalEcoUsage = ecoShowerLitres + ecoTapBrushingLitres + ecoToiletLitres + ecoLaundryLitres + ecoGardenLitres;
  const dailySavings = Math.max(0, totalDailyUsage - totalEcoUsage);
  const monthlySavingsLiters = dailySavings * 30;

  const filteredTips = useMemo(() => {
    if (selectedRoom === 'all') return WATER_TIPS;
    return WATER_TIPS.filter(tip => tip.room === selectedRoom);
  }, [selectedRoom]);

  const roomCategories = [
    { key: 'all', label: 'All Rooms' },
    { key: 'bathroom', label: '🚿 Bathroom' },
    { key: 'kitchen', label: '🍳 Kitchen' },
    { key: 'laundry', label: '🧺 Laundry' },
    { key: 'garden', label: '🌿 Garden & Outdoors' },
  ];

  return (
    <section id="water-tips" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            <Droplets className="w-3.5 h-3.5" />
            <span>Practical Water Conservation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Room-by-Room Tips & <span className="text-cyan-600">Personal Water Calculator</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Small daily habits compound into thousands of liters saved every month. Calculate your household consumption and explore high-impact conservation practices.
          </p>
        </div>

        {/* Interactive Water Footprint Calculator Card */}
        <div className="mt-12 bg-gradient-to-tr from-cyan-900 via-sky-900 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-700/50">
          <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
            
            {/* Left Controls */}
            <div className="w-full lg:w-7/12 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  <Calculator className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">Household Water Footprint Estimator</h3>
                  <p className="text-xs text-cyan-200">Adjust the sliders to mirror your daily lifestyle</p>
                </div>
              </div>

              {/* Slider 1: Shower */}
              <div className="space-y-1.5 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Shower Duration per person:</span>
                  <span className="font-bold text-cyan-300">{showerMinutes} minutes (~{dailyShowerLitres} L)</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="25"
                  value={showerMinutes}
                  onChange={(e) => setShowerMinutes(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-700 rounded-lg"
                />
              </div>

              {/* Toggle 2: Brushing */}
              <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10 text-xs">
                <div>
                  <span className="text-slate-200 font-semibold block">Leave tap running while brushing/shaving?</span>
                  <span className="text-slate-400 text-[11px]">Wastes up to 6 liters per minute</span>
                </div>
                <button
                  onClick={() => setTapRunningBrushing(!tapRunningBrushing)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    tapRunningBrushing
                      ? 'bg-rose-500/80 text-white'
                      : 'bg-emerald-500 text-white'
                  }`}
                >
                  {tapRunningBrushing ? 'Yes (Wasting ~24L)' : 'No (Turned Off)'}
                </button>
              </div>

              {/* Slider 3: Toilet Flushes */}
              <div className="space-y-1.5 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Daily Toilet Flushes:</span>
                  <span className="font-bold text-cyan-300">{toiletFlushes} flushes (~{dailyToiletLitres} L)</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="10"
                  value={toiletFlushes}
                  onChange={(e) => setToiletFlushes(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-700 rounded-lg"
                />
              </div>

              {/* Slider 4: Garden Watering */}
              <div className="space-y-1.5 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Garden Hose Watering:</span>
                  <span className="font-bold text-cyan-300">{gardenMinutes} minutes/day (~{dailyGardenLitres} L)</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="45"
                  step="5"
                  value={gardenMinutes}
                  onChange={(e) => setGardenMinutes(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-700 rounded-lg"
                />
              </div>
            </div>

            {/* Right Results Card */}
            <div className="w-full lg:w-5/12 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-cyan-300">Estimated Water Consumption</span>
                
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white">{totalDailyUsage}</span>
                  <span className="text-sm font-semibold text-cyan-200">Liters / day</span>
                </div>

                <div className="mt-4 pt-4 border-t border-white/15 space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Eco-Optimized Target:</span>
                    <strong className="text-emerald-400 font-bold">{totalEcoUsage} Liters / day</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Potential Water Saved:</span>
                    <strong className="text-cyan-300 font-bold">+{dailySavings} Liters / day</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Monthly Water Saved:</span>
                    <strong className="text-emerald-300 font-bold">{monthlySavingsLiters.toLocaleString()} Liters / mo</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 text-xs text-emerald-200">
                🌱 <strong>Impact:</strong> Saving {dailySavings}L daily keeps groundwater reservoirs resilient and cuts utility pumping energy!
              </div>
            </div>

          </div>
        </div>

        {/* Live Daily Habits Checklist */}
        <div className="mt-16 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Today's Water Conservation Tracker</h3>
              <p className="text-xs text-slate-500 mt-0.5">Check off habits you practiced today to celebrate your daily impact</p>
            </div>
            <div className="flex items-center gap-2 bg-cyan-100 text-cyan-900 px-4 py-2 rounded-2xl border border-cyan-200">
              <Droplets className="w-5 h-5 text-cyan-600 animate-pulse" />
              <div>
                <span className="text-xs font-semibold block">Saved Today:</span>
                <span className="text-lg font-black text-cyan-800">{totalSavedToday} Liters</span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {habitsList.map((habit) => (
              <button
                key={habit.id}
                onClick={() => toggleHabit(habit.id, habit.liters)}
                className={`p-3.5 rounded-2xl text-left border transition-all flex items-start gap-3 ${
                  checkedHabits[habit.id]
                    ? 'bg-emerald-50 border-emerald-300 shadow-xs'
                    : 'bg-white hover:bg-slate-100 border-slate-200'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                    checkedHabits[habit.id]
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {checkedHabits[habit.id] && <Check className="w-3.5 h-3.5" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{habit.title}</h4>
                  <span className="text-[11px] font-semibold text-emerald-600">+{habit.liters}L Saved</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Room-by-room filterable Tips Grid */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">Room-by-Room Practical Tips</h3>
              <p className="text-xs text-slate-500">Targeted strategies tailored to each area of your residence</p>
            </div>

            {/* Room Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {roomCategories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedRoom(cat.key as any)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedRoom === cat.key
                      ? 'bg-cyan-700 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredTips.map((tip) => (
              <div
                key={tip.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-700 border border-cyan-100">
                      {tip.room}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      tip.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-800' :
                      tip.difficulty === 'Moderate' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {tip.difficulty}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-sm">{tip.title}</h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{tip.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-bold text-cyan-700">{tip.impact}</span>
                  <span className="font-bold text-slate-800">~{tip.litersSavedPerDay}L / day</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
