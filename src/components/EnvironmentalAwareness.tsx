import React, { useState } from 'react';
import { 
  Globe2, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  Award, 
  RotateCcw, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Fish,
  Trees,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/mockData';

export const EnvironmentalAwareness: React.FC = () => {
  // Quiz state
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const q = QUIZ_QUESTIONS[currentQuestion];

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    if (selectedOption === q.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsQuizCompleted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#06b6d4', '#6366f1', '#f59e0b']
      });
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsQuizCompleted(false);
  };

  const sdgGoals = [
    {
      num: 'SDG 6',
      title: 'Clean Water & Sanitation',
      desc: 'Ensure universal access to safe, affordable drinking water and sanitation by halting untreated effluent discharge.',
      color: 'bg-cyan-50 border-cyan-200 text-cyan-950',
      badge: 'bg-cyan-600'
    },
    {
      num: 'SDG 11',
      title: 'Sustainable Cities & Communities',
      desc: 'Enhance urban municipal solid waste management and flood-resilient drainage systems.',
      color: 'bg-amber-50 border-amber-200 text-amber-950',
      badge: 'bg-amber-600'
    },
    {
      num: 'SDG 12',
      title: 'Responsible Consumption',
      desc: 'Substantially reduce waste generation through prevention, reduction, recycling, and reuse by 2030.',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      badge: 'bg-emerald-600'
    },
    {
      num: 'SDG 14',
      title: 'Life Below Water',
      desc: 'Prevent and significantly reduce marine plastic debris, nutrient runoff, and industrial water pollution.',
      color: 'bg-blue-50 border-blue-200 text-blue-950',
      badge: 'bg-blue-600'
    }
  ];

  return (
    <section id="eco-awareness" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Global Ecology & Civic Responsibility</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Environmental Awareness: <span className="text-emerald-600">The Planet in Numbers</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Understanding the real-world impact of daily consumer choices. Test your ecological literacy with our interactive quiz and explore global conservation goals.
          </p>
        </div>

        {/* Global Impact Infographic Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-100 text-cyan-700 flex items-center justify-center mb-4">
                <Fish className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase text-cyan-600 tracking-wider">Marine Health</span>
              <h3 className="text-3xl font-black text-slate-900 mt-1">14 Million Tons</h3>
              <p className="text-xs font-bold text-slate-500 mb-2">Of plastic enter oceans every year</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Plastic debris makes up 80% of all marine pollution. Sea turtles, fish, and birds mistake microplastics for food, leading to toxic bio-accumulation across the marine food chain.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] font-semibold text-cyan-700">
              Target: Eliminate single-use bags & cutlery
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Layers className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Atmospheric Methane</span>
              <h3 className="text-3xl font-black text-slate-900 mt-1">28x More Potent</h3>
              <p className="text-xs font-bold text-slate-500 mb-2">Methane impact compared to CO2</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                When organic food waste is dumped into oxygen-starved landfills, it rots anaerobically and produces methane gas. Composting kitchen scraps stops this dangerous release entirely.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] font-semibold text-emerald-700">
              Target: 100% home and ward-level bio composting
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Trees className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase text-blue-600 tracking-wider">Groundwater Depletion</span>
              <h3 className="text-3xl font-black text-slate-900 mt-1">21 of 37 Aquifers</h3>
              <p className="text-xs font-bold text-slate-500 mb-2">Have passed their sustainability tipping points</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                World aquifers are being pumped faster than natural rainfall can recharge them. Rainwater harvesting and permeable surfaces are essential to refill underground reservoirs.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] font-semibold text-blue-700">
              Target: Mandatory rooftop catchment for all buildings
            </div>
          </div>
        </div>

        {/* Interactive Eco Knowledge Quiz */}
        <div className="mt-16 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md max-w-4xl mx-auto">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Eco-Challenge Knowledge Quiz</h3>
                <p className="text-xs text-slate-500">Test how well you know waste segregation and water facts</p>
              </div>
            </div>
            {!isQuizCompleted && (
              <span className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
              </span>
            )}
          </div>

          {!isQuizCompleted ? (
            <div className="space-y-6">
              {/* Question */}
              <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {q.question}
              </h4>

              {/* Options */}
              <div className="space-y-3">
                {q.options.map((opt, idx) => {
                  let optStyle = 'border-slate-200 hover:border-slate-300 bg-white text-slate-800';

                  if (selectedOption === idx) {
                    optStyle = 'border-cyan-500 bg-cyan-50 text-cyan-900 font-semibold ring-1 ring-cyan-500';
                  }

                  if (isAnswerSubmitted) {
                    if (idx === q.correctAnswer) {
                      optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500';
                    } else if (selectedOption === idx) {
                      optStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      optStyle = 'border-slate-200 opacity-50 bg-slate-50 text-slate-600';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswerSubmitted}
                      className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswerSubmitted && idx === q.correctAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {isAnswerSubmitted && selectedOption === idx && idx !== q.correctAnswer && (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation box after submit */}
              {isAnswerSubmitted && (
                <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950 leading-relaxed animate-fade-in">
                  <strong className="font-bold block mb-1">💡 Scientific Fact:</strong>
                  {q.explanation}
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex justify-end">
                {!isAnswerSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-xs transition-all"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-700 flex items-center gap-2 shadow-xs transition-all"
                  >
                    <span>{currentQuestion < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'See Results'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Quiz Completed View */
            <div className="text-center py-8 space-y-5 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-2xl font-black text-slate-900">Quiz Completed!</h4>
                <p className="text-sm text-slate-600 mt-1">
                  You scored <strong className="text-emerald-600 font-bold">{score}</strong> out of <strong className="text-slate-800">{QUIZ_QUESTIONS.length}</strong>
                </p>
              </div>

              <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                {score === QUIZ_QUESTIONS.length ? (
                  <span>🏆 <strong>Flawless Eco Champion!</strong> You have exemplary knowledge of water and waste systems. Share this with your neighbors!</span>
                ) : score >= 3 ? (
                  <span>🌿 <strong>Great Job!</strong> You have a solid grasp of sustainable practices. Review the disposal guide to master all 5 streams!</span>
                ) : (
                  <span>🌱 <strong>Good Effort!</strong> Every step in ecological awareness counts. Explore the tips section to boost your eco score!</span>
                )}
              </div>

              <button
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900 shadow-xs"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>
            </div>
          )}
        </div>

        {/* UN SDGs Alignment */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-extrabold text-slate-900">
              Aligned with United Nations Global Goals
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Local grassroots action directly fuels worldwide sustainable development targets
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sdgGoals.map((g, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-5 border shadow-xs flex flex-col justify-between ${g.color}`}
              >
                <div>
                  <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-black text-white ${g.badge} mb-3`}>
                    {g.num}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">{g.title}</h4>
                  <p className="text-xs mt-2 leading-relaxed opacity-85">{g.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-black/10 text-[10px] uppercase font-bold tracking-wider opacity-70">
                  Global Action Target
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
