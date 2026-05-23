import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Award,
  BookOpen,
  Send,
  Zap,
  TrendingUp,
  Activity,
  CheckCircle,
  HelpCircle,
  LogOut,
  Sparkles,
  Share2,
  Users,
  Clock,
  DownloadCloud,
  FileText,
  Smartphone,
  Check,
} from 'lucide-react';
import { sounds } from '../utils/audio';

interface ParentDashboardProps {
  onLogout: () => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({ onLogout }) => {
  const [parentAnxiety, setParentAnxiety] = useState<string>('anxiety');
  const [boosterText, setBoosterText] = useState<string>('');
  const [successSent, setSuccessSent] = useState<boolean>(false);
  const [activeMssgs, setActiveMssgs] = useState<string[]>([]);

  // Share report state
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [triggerCopied, setTriggerCopied] = useState<boolean>(false);

  // Weak subjects list
  const weakSubjects = [
    { name: 'Mathematics (Algebra)', readiness: '58%', status: 'Requires Support' },
    { name: 'Physics (Mechanics)', readiness: '64%', status: 'Average Acceleration' },
  ];

  // Weekly score change
  const scoreEvolution = [
    { subject: 'Chemistry', progress: '+12% accuracy gain', score: '78%' },
    { subject: 'Biology', progress: '+8% time speedup', score: '82%' },
    { subject: 'English Language', progress: 'Stable baseline', score: '85%' },
  ];

  useEffect(() => {
    // Read previous sent boosters from localStorage.
    try {
      const raw = localStorage.getItem('somi_parent_encouragements');
      if (raw) {
        setActiveMssgs(JSON.parse(raw));
      } else {
        const defaultBooster = "We are incredibly proud of your study effort today. Just study 15 mins daily and enjoy the revision! ❤️";
        setActiveMssgs([defaultBooster]);
        localStorage.setItem('somi_parent_encouragements', JSON.stringify([defaultBooster]));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const sendBooster = () => {
    if (!boosterText.trim()) return;
    try {
      const updated = [...activeMssgs, boosterText.trim()];
      localStorage.setItem('somi_parent_encouragements', JSON.stringify(updated));
      setActiveMssgs(updated);
      setBoosterText('');
      setSuccessSent(true);
      sounds.playSuccess();
      setTimeout(() => setSuccessSent(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCopyShareLink = () => {
    setTriggerCopied(true);
    sounds.playStreakLevelUp();
    setTimeout(() => setTriggerCopied(false), 2000);
  };

  return (
    <div id="parent_mobile_view_layout" className="min-h-screen bg-slate-950 font-sans flex flex-col justify-center items-center py-6 px-4">
      {/* Dynamic Background decor */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-550/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Responsive unified phone container bezel */}
      <div className="w-full max-w-[430px] h-[860px] bg-neutral-bg rounded-[48px] border-[10px] border-slate-900 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col relative text-left">
        
        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-full z-50 flex items-center justify-center gap-1.5 px-3">
          <div className="w-12 h-1 bg-slate-800 rounded-full" />
          <div className="w-2 h-2 bg-slate-800 rounded-full" />
        </div>

        {/* Header toolbar */}
        <header className="pt-11 px-5 pb-3 border-b border-gray-100 bg-white/75 backdrop-blur-md flex justify-between items-center z-40 sticky top-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-display font-black text-xs shadow-sm">
              SH
            </div>
            <div>
              <span className="font-display font-extrabold text-[#101828] text-xs leading-none block">Somi Parent Hub</span>
              <span className="text-[9px] text-gray-400 font-mono">Encouragement Engine</span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="p-1.5 px-2.5 border border-gray-150 hover:bg-gray-50 text-gray-400 rounded-xl transition-all flex items-center gap-1 text-[10px] font-bold"
          >
            <LogOut className="w-3.5 h-3.5 text-royal-blue-600" />
            <span>Switch Role</span>
          </button>
        </header>

        {/* Viewport for statistics scroll */}
        <div className="flex-1 overflow-y-auto no-scrollbar pt-3 px-5 pb-20 space-y-4">
          
          {/* Heart Affirmative card */}
          <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-2">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" />
              <span className="text-[10px] text-pink-600 font-mono font-bold uppercase block">SUPPORTIVE AFFIRMATION</span>
            </div>
            <h3 className="text-sm font-sans font-bold text-gray-900 leading-snug">
              "When pressure stops, absolute self-belief begins."
            </h3>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              We translate academic anxiety indicators into constructive study guidance routines. Pushing reassurance letters empowers high retention rates.
            </p>
          </div>

          {/* Core tracking indicators */}
          <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3.5">
            <span className="text-[9px] text-gray-400 font-mono font-bold uppercase block mb-1">Weekly progress indicators</span>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 bg-slate-50 border border-gray-100 rounded-2xl">
                <span className="text-[8px] text-gray-400 block font-mono">CHILD STUDY STREAK</span>
                <span className="font-display font-bold text-xs text-gray-900 block mt-0.5">4 Days Active</span>
              </div>
              <div className="p-3 bg-slate-50 border border-gray-100 rounded-2xl">
                <span className="text-[8px] text-gray-400 block font-mono">ESTIMATED EXAM READINESS</span>
                <span className="font-display font-bold text-xs text-emerald-600 block mt-0.5">78% Readiness</span>
              </div>
            </div>

            {/* Score Evolution week chart */}
            <div className="space-y-1">
              <span className="text-[9px] text-gray-400 block font-mono uppercase text-center pb-1">CBT Readiness Progress chart</span>
              <div className="flex items-end justify-between gap-1 h-18 border-b border-gray-100 px-6 pt-2">
                <div className="w-8 bg-gray-200 h-[38%] rounded-t-xs" />
                <div className="w-8 bg-gray-200 h-[50%] rounded-t-xs" />
                <div className="w-8 bg-indigo-600 h-[78%] rounded-t-xs animate-pulse" style={{ animationDuration: '3s' }} />
              </div>
              <div className="flex justify-between text-[8px] text-gray-400 font-mono px-3 pt-1">
                <span>Week 1 (Diagnostic)</span>
                <span>Week 2</span>
                <span>Week 3 (Current)</span>
              </div>
            </div>
          </div>

          {/* Weak subjects breakdown */}
          <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-2.5">
            <span className="text-[9px] text-gray-400 font-mono font-bold uppercase block">Weak subject performance indicators:</span>
            
            <div className="space-y-2">
              {weakSubjects.map((sub, sIdx) => (
                <div key={sIdx} className="p-2.5 bg-red-50/20 border border-red-100 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-gray-900 block leading-tight">{sub.name}</span>
                    <span className="text-[9px] text-red-650 font-mono font-semibold mt-0.5 block">{sub.status}</span>
                  </div>
                  <span className="text-xs font-mono font-black text-red-500 bg-red-50 px-2 py-0.5 rounded-full">{sub.readiness}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Evolutionary Score Increases */}
          <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-2.5">
            <span className="text-[9px] text-gray-400 font-mono font-bold uppercase block">Weekly Score changes index:</span>
            
            <div className="space-y-2">
              {scoreEvolution.map((sc, sIdx) => (
                <div key={sIdx} className="p-2.5 bg-emerald-50/20 border border-emerald-100 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-gray-900 block leading-tight">{sc.subject}</span>
                    <span className="text-[9px] text-emerald-600 font-sans mt-0.5 block">{sc.progress}</span>
                  </div>
                  <span className="text-xs font-mono font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">{sc.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Letter Builder tool to erash study friction */}
          <div className="bg-white border-2 border-indigo-600 p-4 rounded-3xl shadow-md space-y-3.5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-mono text-[9px] font-bold uppercase">
                <Sparkles className="w-3" /> Live Booster Bridge
              </span>
              <h3 className="font-display font-extrabold text-[#101828] text-sm mt-1">Erase study anxiety instantly</h3>
              <p className="text-[9px] text-gray-400 font-sans mt-0.5">Write supportive reminders or advice. It pushes instantly in their home workspace dashboard!</p>
            </div>

            <div className="space-y-2.5">
              <textarea
                rows={3}
                value={boosterText}
                onChange={(e) => setBoosterText(e.target.value)}
                placeholder="e.g. Do not panic about Mathematics, sweetie. You solved complex formulas in seconds today! Study 15 mins daily..."
                className="w-full p-3.5 bg-slate-50 border border-gray-200 text-xs rounded-2xl focus:outline-none focus:ring-1 focus:ring-indigo-600 font-sans leading-relaxed"
              />

              <button
                disabled={!boosterText.trim()}
                onClick={sendBooster}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-750 disabled:bg-gray-100 disabled:text-gray-400 text-white font-sans text-xs font-bold rounded-xl flex justify-center items-center gap-1 transition-colors"
              >
                <span>Push Booster to Candidate</span>
                <Send className="w-3.5 h-3.5" />
              </button>

              {successSent && (
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] text-center font-bold animate-pulse font-mono">
                  SUPPORT COMPLETED. Pushed letter live!
                </div>
              )}
            </div>

            {/* list previously sent items */}
            <div className="space-y-1.5 pt-1.5 border-t border-gray-100 text-left">
              <span className="text-[9px] text-gray-400 font-mono uppercase block">Recent Supportive letters:</span>
              <div className="space-y-2 max-h-24 overflow-y-auto pr-1 no-scrollbar">
                {activeMssgs.map((letter, iIdx) => (
                  <div key={iIdx} className="bg-slate-50 p-2 border border-gray-150 rounded-xl text-[10px] text-gray-500 font-sans italic">
                    "{letter}"
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SHARE SYSTEM (Weekly Report PDF/WhatsApp mockup trigger) */}
          <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3">
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="text-[9px] text-gray-400 font-mono block">WEEKLY PDF/WHATSAPP REPORT</span>
                <h4 className="font-bold text-gray-950 mt-0.5">Share Progress with Sponsors</h4>
              </div>
              <button
                onClick={() => { setShowShareModal(true); sounds.playSuccess(); }}
                className="px-3.5 py-1.5 bg-slate-50 border border-gray-200 hover:border-indigo-600 text-gray-500 rounded-xl text-[10px] font-bold transition-all"
              >
                Share Report
              </button>
            </div>

            {showShareModal && (
              <div className="bg-slate-100 p-3.5 border border-indigo-100 rounded-2xl text-left animate-fade-in space-y-3">
                <div className="flex justify-between items-center border-b border-gray-200 pb-1.5">
                  <span className="text-[10px] text-indigo-700 font-mono font-bold">MOCK SHARE SCREEN</span>
                  <button onClick={() => setShowShareModal(false)} className="text-red-500 text-[10px] font-bold">Close</button>
                </div>

                <div className="bg-white p-3 border border-gray-200 rounded-xl text-[10px] leading-relaxed font-sans text-gray-600 space-y-2">
                  <p className="font-bold text-gray-800">📋 Somi Academic Progress Report (Week 3)</p>
                  <p>• Candidate: Afolabi S.</p>
                  <p>• Current Accuracy: 78% (Estimated High Clearance)</p>
                  <p>• Focus Target: WAEC Chemistry (+12%) & English (+8%)</p>
                  <p>• Recommended action: Continuous daily 25 mins practice.</p>
                </div>

                <div className="flex gap-2 font-sans pt-1">
                  <button
                    onClick={handleCopyShareLink}
                    className="flex-1 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded text-[10px] font-bold"
                  >
                    {triggerCopied ? 'Copied WhatsApp Report Link ✓' : 'Copy WhatsApp Link'}
                  </button>
                  <button
                    onClick={() => { sounds.playSuccess(); alert('Simulated PDF Download complete. Report successfully formatted to local directories!'); }}
                    className="px-3 bg-white border border-gray-200 text-gray-600 rounded text-[10px] font-bold flex items-center justify-center"
                    title="Download Report as PDF"
                  >
                    <DownloadCloud className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Navigation pill marker */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-900 rounded-full z-50 pointer-events-none" />

      </div>
    </div>
  );
};
