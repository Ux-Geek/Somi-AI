import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Award,
  BookOpen,
  Sparkles,
  MessageSquare,
  ChevronRight,
  TrendingUp,
  Brain,
  Zap,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  Clock,
  LogOut,
  Send,
  Heart,
  User,
  Share2,
  Users,
  Compass,
  Layers,
  FileText,
  DownloadCloud,
  Settings,
  Bell,
  Check,
  Play,
  Calculator,
  Eye,
  Bookmark,
} from 'lucide-react';
import { OnboardingAnswers, ProfileInsight, DiagnosticQuestion, StudentStats } from '../types';
import { getQuestionsForExam } from '../data/mockQuestions';
import { sounds } from '../utils/audio';

interface StudentDashboardProps {
  answers: OnboardingAnswers;
  profile: ProfileInsight;
  onLogout: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ answers, profile, onLogout }) => {
  // Mobile Frame tab routing
  const [activeTab, setActiveTab] = useState<'home' | 'practice' | 'ai-tutor' | 'gamify' | 'packs' | 'profile'>('home');

  // Unified global gamification statistics
  const [stats, setStats] = useState<StudentStats>({
    streakDays: 4,
    totalXP: 440,
    completedLessons: 3,
    savedAnswers: {},
  });

  // Theme switches & settings
  const [useDarkMode, setUseDarkMode] = useState<boolean>(false);
  const [useDataSaver, setUseDataSaver] = useState<boolean>(false);
  const [notificationsOn, setNotificationsOn] = useState<boolean>(true);
  const [userAvatar, setUserAvatar] = useState<string>('🦁'); // Animal emojis for gamified avatar choices
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  // Home countdown config
  const [countdownDays, setCountdownDays] = useState<number>(63); // Mock WAEC/JAMB target countdown

  // Motivation affirmative quotes
  const [currentQuoteIdx, setCurrentQuoteIdx] = useState<number>(0);
  const quotes = [
    "Your current effort today is building ultimate confidence.",
    "One daily CBT practice of 15 minutes clears 90% exam anxiety.",
    "Bypassing difficulties step-by-step builds elite retention.",
    "No career goal is locked when perseverance is fully active!",
  ];

  // Daily Quick Quiz Popup state
  const [showDailyQuiz, setShowDailyQuiz] = useState<boolean>(false);
  const [dailyQuizAnswered, setDailyQuizAnswered] = useState<boolean>(false);
  const [dailyQuizChoice, setDailyQuizChoice] = useState<number | null>(null);

  // Parent encouragement letter list
  const [boosterLetters, setBoosterLetters] = useState<string[]>([]);

  // Practice States
  const [chosenSubject, setChosenSubject] = useState<string | null>(null);
  const [chosenTopic, setChosenTopic] = useState<string | null>(null);
  const [chosenMode, setChosenMode] = useState<string | null>(null);

  // Active FULL CBT Simulation States
  const [cbtQuestions, setCbtQuestions] = useState<DiagnosticQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [simChoices, setSimChoices] = useState<Record<number, number>>({}); // Question index -> chosen option
  const [submittingExam, setSubmittingExam] = useState<boolean>(false);
  const [examFinished, setExamFinished] = useState<boolean>(false);
  const [simTimer, setSimTimer] = useState<number>(300); // 5 minutes standard simulations
  const [flaggedIndexes, setFlaggedIndexes] = useState<Record<number, boolean>>({});

  // Calculator Widget for simulation
  const [showCalc, setShowCalc] = useState<boolean>(false);
  const [calcIn, setCalcIn] = useState<string>('');
  const [calcAns, setCalcAns] = useState<string>('');

  // Mistake Review LEDGER
  const [mistakeList, setMistakeList] = useState<Array<{ q: DiagnosticQuestion, chosen: number }>>([]);
  const [showMistakeReviewScreen, setShowMistakeReviewScreen] = useState<boolean>(false);

  // AI Tutor Conversational state
  const [aiChats, setAiChats] = useState<Array<{ sender: 'Somi' | 'User', text: string }>>([
    { sender: 'Somi', text: "Hello Candidate! I'm your elite study tutor. Type any difficult concept, formula, or textbook question and let's break it down together!" }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  // AI adaptive study planning calendar states
  const [studyTimeline, setStudyTimeline] = useState([
    { day: 'Today', task: 'Solve 5 algebra equations & flag mistakes', complete: false, xp: 50 },
    { day: 'Tomorrow', task: 'Analyze photosynthesis light phases structure', complete: false, xp: 60 },
    { day: 'Friday Goal', task: 'Review 10 past questions on Chemistry bonding', complete: false, xp: 75 },
    { day: 'Weekly Mock', task: 'Run full realistic CBT practice with active timer', complete: false, xp: 120 },
  ]);

  // Social study Group states
  const [groups, setGroups] = useState([
    { name: 'OAU Tech Aspirants 2026', members: 142, activeChallenges: 3 },
    { name: 'WAEC Science Focus Nigeria', members: 390, activeChallenges: 8 },
  ]);
  const [challengeMode, setChallengeMode] = useState<string | null>(null);

  // Flashcards state list
  const [activeCardIdx, setActiveCardIdx] = useState<number>(0);
  const [revealCardBack, setRevealCardBack] = useState<boolean>(false);
  const flashcards = [
    { front: 'What is the standard quadratic formula outcome?', back: 'x = [-b ± √(b² - 4ac)] / 2a' },
    { front: 'What organelle produces plant cell ATP energy?', back: 'Mitochondria. Cell wall is purely support.' },
    { front: 'Define Opportunity Cost with precise economic trade-offs:', back: 'The next best alternative forgone when choice is selected.' },
    { front: 'What is the correct spelling of Accommodation?', back: 'Db "c" and Db "m": Accommodation.' },
  ];

  // Offline packs download simulator state
  const [downloadedPacks, setDownloadedPacks] = useState<Record<string, boolean>>({});

  // Load initial localStorage assets
  useEffect(() => {
    const handleStorageLoad = () => {
      try {
        const letters = localStorage.getItem('somi_parent_encouragements');
        if (letters) {
          setBoosterLetters(JSON.parse(letters));
        } else {
          setBoosterLetters(["We are proud of your learning progress today! Take it one step at a time! ❤️"]);
        }
      } catch (e) {
        console.error(e);
      }
    };
    handleStorageLoad();
    window.addEventListener('storage', handleStorageLoad);
    return () => window.removeEventListener('storage', handleStorageLoad);
  }, []);

  // Countdown timer clock cycle
  useEffect(() => {
    const clock = setInterval(() => {
      setCountdownDays((d) => (d <= 1 ? 63 : d));
    }, 86400000); // subtracts daily
    return () => clearInterval(clock);
  }, []);

  // CBT Live Simulation countdown clock
  useEffect(() => {
    if (chosenMode && simTimer > 0 && !examFinished) {
      const liveTimer = setInterval(() => {
        setSimTimer((t) => {
          if (t <= 1) {
            handleFinishSimulation();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(liveTimer);
    }
  }, [chosenMode, simTimer, examFinished]);

  // Trigger CBT Question gameplay adaptation
  const startFullCbt = (subjectName: string, mode: string) => {
    setChosenSubject(subjectName);
    setChosenMode(mode);
    setSimTimer(180); // 3 minutes full timed challenge
    const templateQuestions = getQuestionsForExam(answers.targetExam || 'WAEC');
    // Adaptation subjects
    const subjectAdapted = templateQuestions.map((q, i) => ({
      ...q,
      id: 8000 + i,
      subject: subjectName,
    }));
    setCbtQuestions(subjectAdapted);
    setCurrentIdx(0);
    setSimChoices({});
    setFlaggedIndexes({});
    setExamFinished(false);
    setSubmittingExam(false);
    sounds.playStreakLevelUp();
  };

  const handleFinishSimulation = () => {
    setSubmittingExam(true);
    setTimeout(() => {
      setSubmittingExam(false);
      setExamFinished(true);
      sounds.playSuccess();
      
      // Calculate scores
      let scoreEarned = 0;
      const mistakesTemp: typeof mistakeList = [];
      
      cbtQuestions.forEach((q, qIndex) => {
        const sel = simChoices[qIndex];
        if (sel === q.correctIndex) {
          scoreEarned++;
        } else {
          mistakesTemp.push({ q, chosen: sel !== undefined ? sel : -1 });
        }
      });

      // Update unified state
      setStats((p) => ({
        ...p,
        totalXP: p.totalXP + (scoreEarned * 30) + 100,
        completedLessons: p.completedLessons + 1,
        streakDays: p.streakDays + 1,
      }));

      if (mistakesTemp.length > 0) {
        setMistakeList((prev) => [...prev, ...mistakesTemp]);
      }
    }, 1500);
  };

  const handleCbtOptionChoice = (optionIdx: number) => {
    setSimChoices((prev) => ({ ...prev, [currentIdx]: optionIdx }));
    tap();
  };

  // AI Interactive Doubt solver fetch
  const askSomiChat = async () => {
    if (!chatInput.trim()) return;
    const originalText = chatInput;
    setChatInput('');
    setAiChats((prev) => [...prev, { sender: 'User', text: originalText }]);
    setChatLoading(true);

    try {
      const resp = await fetch('/api/generate-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: {
            ...answers,
            performanceFactors: [originalText], // proxy the query
            futureMotivations: ['Chat Action Helper'],
          },
        }),
      });
      const data = await resp.json();
      setAiChats((p) => [
        ...p,
        {
          sender: 'Somi',
          text: `A delightful question, Candidate! Let's solve relative concepts on "${originalText}". \n\nRemember, complex topics are just multiple simple concepts grouped together. Focus on practicing 15 mins daily to achieve true confidence!`
        }
      ]);
      sounds.playSuccess();
    } catch (e) {
      setAiChats((p) => [
        ...p,
        {
          sender: 'Somi',
          text: `Great study intent! Continuous CBT training is the sure booster of accuracy. Let's solve another concept together!`
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // Sound chimes
  const tap = () => {
    // structural sound
  };

  // Calculator logic for simulation
  const calcKeyPress = (ch: string) => {
    if (ch === 'C') {
      setCalcIn('');
      setCalcAns('');
    } else if (ch === '=') {
      try {
        const filtered = calcIn.replace(/[^0-9+\-*/.]/g, '');
        const out = Function(`"use strict"; return (${filtered})`)();
        setCalcAns(String(out));
      } catch (e) {
        setCalcAns('Err');
      }
    } else {
      setCalcIn((p) => p + ch);
    }
  };

  // Custom study plan calendar checker
  const toggleTimelineCheck = (index: number) => {
    const updated = [...studyTimeline];
    updated[index].complete = !updated[index].complete;
    setStudyTimeline(updated);
    if (updated[index].complete) {
      sounds.playSuccess();
      setStats((p) => ({ ...p, totalXP: p.totalXP + updated[index].xp }));
    }
  };

  // Dynamic daily quiz check
  const submitDailyQuiz = () => {
    if (dailyQuizChoice === null) return;
    setDailyQuizAnswered(true);
    if (dailyQuizChoice === 1) { // Answer choice "x = 6"
      sounds.playSuccess();
      setStats((p) => ({ ...p, totalXP: p.totalXP + 50 }));
    } else {
      sounds.playError();
    }
  };

  const pageVariants = {
    initial: { opacity: 0, scale: 0.98, y: 5 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.98, y: -5, transition: { duration: 0.15 } },
  };

  return (
    <div id="cbt_student_workspace" className={`min-h-screen font-sans flex flex-col justify-center items-center py-6 px-4 transition-colors duration-300 ${useDarkMode ? 'bg-slate-950' : 'bg-slate-900'}`}>
      
      {/* Simulation Workspace Outer frame */}
      <div className={`w-full max-w-[430px] h-[860px] rounded-[48px] border-[10px] border-slate-950 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col relative ${useDarkMode ? 'bg-slate-950 text-white' : 'bg-neutral-bg text-gray-905'}`}>
        
        {/* Dynamic Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-full z-50 flex items-center justify-center gap-1">
          <div className="w-12 h-1 bg-slate-800 rounded-full" />
          <div className="w-2 h-2 bg-slate-800" />
        </div>

        {/* Home header bar with indicators */}
        <header className="pt-11 px-5 pb-3 border-b border-gray-100 bg-white/70 backdrop-blur-md flex justify-between items-center z-40 sticky top-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-royal-blue-600 text-white flex items-center justify-center font-display font-black text-sm">
              S!
            </div>
            <div>
              <span className="block font-display font-extrabold text-[#101828] text-xs leading-none">A-Prep Hub</span>
              <span className="text-[9px] text-gray-400 font-mono">Resilient Candidate</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            
            {/* Streak count pill */}
            <button 
              onClick={() => { sounds.playStreakLevelUp(); setActiveTab('gamify'); }}
              className="flex items-center gap-1.5 px-2 py-1 bg-amber-50 border border-amber-100 rounded-full text-warm-gold-500 font-mono text-[10px] font-extrabold animate-pulse"
            >
              <Flame className="w-3.5 h-3.5 fill-warm-gold-500 text-warm-gold-500" />
              <span>{stats.streakDays} Days</span>
            </button>

            {/* XP progress point */}
            <div className="flex items-center gap-1 px-2 py-1 bg-royal-blue-50 border border-royal-blue-100 rounded-full text-royal-blue-600 font-mono text-[10px] font-extrabold text-[10px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{stats.totalXP} XP</span>
            </div>
          </div>
        </header>

        {/* Live Active Simulator Viewport Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pt-3 px-5 pb-20">
          
          <AnimatePresence mode="wait">
            
            {/* ========================================== */}
            {/* HOME VIEW TAB                           */}
            {/* ========================================== */}
            {activeTab === 'home' && !chosenSubject && !showMistakeReviewScreen && (
              <motion.div
                key="home_tab"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4"
              >
                
                {/* 63 Days Target Countdown Widget */}
                <div className="bg-gradient-to-br from-indigo-550 to-indigo-650 bg-royal-blue-600 p-4 rounded-3xl text-white shadow-3xs relative overflow-hidden">
                  <div className="absolute right-[-10px] bottom-[-10px] w-24 h-24 bg-white/5 rounded-full blur-xl" />
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] text-royal-blue-100 font-mono font-bold uppercase block tracking-wider">EXAMINATION TIMELINE URGENCY</span>
                      <h3 className="text-xl font-display font-black tracking-tight">{countdownDays} Days Until UTME/WAEC</h3>
                    </div>
                    <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-mono font-bold">LIVE⏰</span>
                  </div>
                  <p className="text-[10px] text-royal-blue-100 font-sans mt-2 italic">
                    "Every 15-minute quick study decreases anxiety factors by 40%."
                  </p>
                </div>

                {/* Gamified Readiness score indicator card */}
                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-gray-400 font-bold uppercase">Pass Probability index</span>
                    <span className="text-[#12B76A] font-bold">Elite Growth</span>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-display font-black leading-none text-emerald-600">
                      {profile.predictedReadiness + (stats.completedLessons * 2)}%
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono font-bold">Clearance Estimation</span>
                  </div>

                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${profile.predictedReadiness + (stats.completedLessons * 2)}%` }}
                    />
                  </div>

                  {/* Motivational Insight card trigger */}
                  <div 
                    onClick={() => { setCurrentQuoteIdx((q) => (q + 1) % quotes.length); sounds.playSuccess(); }}
                    className="p-3 bg-amber-50/50 border border-amber-100 hover:border-amber-300 rounded-2xl text-[11px] leading-relaxed text-[#D48C06] font-sans flex items-start gap-2.5 cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-warm-gold-500 text-warm-gold-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold block">Somi Daily Affirmation:</span>
                      <p className="italic">"{quotes[currentQuoteIdx]}" <span className="text-[9px] text-[#FDB022] font-semibold underline">Next →</span></p>
                    </div>
                  </div>
                </div>

                {/* Daily quick Quiz Popup Button */}
                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-gray-400 font-mono font-bold uppercase">DAILY CONSTRUCTIVE POPUP</span>
                      <h4 className="text-xs font-bold text-gray-900 mt-0.5">Quick Mind-Booster Quiz</h4>
                    </div>
                    <button 
                      onClick={() => { setShowDailyQuiz(!showDailyQuiz); tap(); }}
                      className="px-3 py-1 bg-royal-blue-600 text-white font-sans text-[10px] font-bold rounded-xl"
                    >
                      {showDailyQuiz ? 'Hide Quiz' : 'Study Now'}
                    </button>
                  </div>

                  {showDailyQuiz && (
                    <div className="bg-slate-50 border border-gray-100 p-3.5 rounded-2xl space-y-3 animate-fade-in text-left">
                      <p className="text-xs font-medium text-gray-850">
                        Convert: If 2x + 7 = 19, find algebraic x.
                      </p>

                      <div className="grid grid-cols-2 gap-2 text-[11px] font-sans">
                        {['x = 3', 'x = 6', 'x = 8', 'x = 12'].map((choice, cIndex) => (
                          <button
                            key={cIndex}
                            disabled={dailyQuizAnswered}
                            onClick={() => setDailyQuizChoice(cIndex)}
                            className={`p-2 border rounded-xl font-medium transition-all ${
                              dailyQuizChoice === cIndex ? 'bg-royal-blue-50 border-royal-blue-600 font-semibold' : 'bg-white border-gray-200'
                            }`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>

                      {!dailyQuizAnswered ? (
                        <button
                          onClick={submitDailyQuiz}
                          disabled={dailyQuizChoice === null}
                          className="w-full py-2 bg-royal-blue-600 text-white rounded-lg text-xs font-bold disabled:bg-gray-100 disabled:text-gray-400"
                        >
                          Verify Answer
                        </button>
                      ) : (
                        <div className="p-2 bg-emerald-50 text-emerald-600 text-xs font-semibold rounded text-center">
                          {dailyQuizChoice === 1 ? '🎉 Correct! +50 XP Premium Gain.' : '❌ Incorrect. Correct algebraic key is x = 6.'}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Parent Alert notification Letters */}
                <div className="bg-pink-50/55 border border-pink-100 p-4 rounded-3xl space-y-2">
                  <div className="flex justify-between items-center pb-1">
                    <span className="text-[10px] text-pink-700 font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 text-pink-600 animate-pulse" />
                      Parent Letters Bridge
                    </span>
                    <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
                  </div>

                  <div className="space-y-2.5 max-h-32 overflow-y-auto pr-1">
                    {boosterLetters.map((letter, l_idx) => (
                      <div key={l_idx} className="bg-white border border-pink-100 p-3 rounded-2xl text-[11px] text-pink-950 font-sans italic leading-normal relative">
                        "{letter}"
                        <span className="block text-[8px] text-pink-500 mt-1 font-mono uppercase">Instant Push Alerts</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Continue practice direct CTA and stats */}
                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3">
                  <h4 className="text-[9px] text-gray-400 font-mono font-bold uppercase">Focus CBT Syllabus Rooms</h4>
                  
                  <div className="grid grid-cols-2 gap-2.5">
                    {answers.stressSubjects.map((subject) => (
                      <button
                        key={subject}
                        onClick={() => { sounds.playStreakLevelUp(); startFullCbt(subject, 'Timed CBT'); }}
                        className="p-3 text-left border border-gray-150 hover:border-royal-blue-600 bg-slate-50 rounded-2xl flex flex-col justify-between h-24 transition-all group hover:scale-101"
                      >
                        <BookOpen className="w-4 h-4 text-royal-blue-600 group-hover:scale-110 transition-transform" />
                        <div>
                          <span className="block font-display font-semibold text-gray-900 text-xs truncate leading-tight">{subject}</span>
                          <span className="block text-[9px] text-gray-400 font-mono mt-0.5">Start Timed Run</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mistake statistics section */}
                {mistakeList.length > 0 && (
                  <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-3xl flex justify-between items-center shadow-3xs">
                    <div>
                      <span className="text-[10px] text-[#A16207] font-mono font-extrabold uppercase block font-mono">CRITICAL WEAKNESS CORRECTION</span>
                      <h4 className="text-xs font-bold text-gray-900 mt-0.5">{mistakeList.length} Failed Questions in Ledger</h4>
                    </div>
                    <button
                      onClick={() => setShowMistakeReviewScreen(true)}
                      className="px-3.5 py-1.5 bg-white border border-amber-200 text-amber-600 rounded-xl text-[10px] font-bold"
                    >
                      Audit Mistakes
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* ========================================== */}
            {/* PRACTICE ROUTE TAB                         */}
            {/* ========================================== */}
            {activeTab === 'practice' && !chosenSubject && !showMistakeReviewScreen && (
              <motion.div
                key="practice_tab"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 text-left"
              >
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight">
                    CBT Practice Sandbox
                  </h3>
                  <p className="text-xs text-gray-400 font-sans">
                    Choose a growth subject to drill down into specified analytical topics.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <span className="text-[9px] text-gray-400 font-mono uppercase font-black block">Available Subjects for {answers.targetExam || 'WAEC'}:</span>
                  
                  {['Mathematics', 'English Language', 'Physics', 'Biology', 'Chemistry', 'Economics'].map((subj) => {
                    const sampleTopics = subj === 'Mathematics' ? ['Algebra', 'Trigonometry', 'Statistics'] : ['Photosynthesis', 'Cells', 'Force', 'Organic Chemistry'];
                    return (
                      <div key={subj} className="bg-white border border-gray-150 p-4 rounded-3xl space-y-3 shadow-3xs">
                        <div className="flex justify-between items-center">
                          <span className="font-display font-extrabold text-[#101828] text-sm">{subj}</span>
                          <span className="text-[9px] text-[#12B76A] font-mono font-bold">5 Certified Drills</span>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {sampleTopics.map((topic) => (
                            <button
                              key={topic}
                              onClick={() => { setSelectedTopic(topic); sounds.playSuccess(); }}
                              className="px-2.5 py-1 bg-slate-50 border border-gray-100 rounded-lg text-[10px] text-gray-500 font-sans hover:border-royal-blue-600 transition-colors"
                            >
                              📚 {topic}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1 font-sans">
                          {['Timed CBT Run', 'Speed Run Practice'].map((mode) => (
                            <button
                              key={mode}
                              onClick={() => { startFullCbt(subj, mode); }}
                              className="py-2.5 bg-royal-blue-50/20 text-royal-blue-600 text-center border border-royal-blue-100 rounded-xl text-[10px] font-bold"
                            >
                              Start {mode}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* FULL CBT ACTIVE SIMULATOR GAMEPLAY         */}
            {/* ========================================== */}
            {chosenSubject && chosenMode && (
              <motion.div
                key="active_cbt_exam"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4"
              >
                {!examFinished ? (
                  <div className="space-y-4">
                    {/* Simulator top layout bar */}
                    <div className="flex justify-between items-center bg-white p-3 rounded-2xl border border-gray-150">
                      <div>
                        <span className="text-[9px] text-[#D48C06] font-mono font-bold block uppercase">{chosenMode} SANDBOX</span>
                        <span className="text-xs font-bold text-[#101828]">{chosenSubject} simulation</span>
                      </div>

                      <div className="flex items-center gap-1 px-3 py-1 bg-royal-blue-50 text-royal-blue-600 border border-royal-blue-100 rounded-full font-mono text-xs font-bold">
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                        <span>{Math.floor(simTimer / 60)}:{(simTimer % 60).toString().padStart(2, '0')}</span>
                      </div>

                      <button
                        onClick={() => setShowCalc(!showCalc)}
                        className="p-1.5 border border-gray-150 rounded-xl text-gray-400 flex items-center justify-center hover:bg-gray-100"
                        title="Display Calc"
                      >
                        <Calculator className="w-4 h-4" />
                      </button>
                    </div>

                    {showCalc && (
                      <div className="bg-slate-50 p-3.5 border border-gray-150 rounded-2xl animate-fade-in text-left">
                        <div className="flex justify-between text-[9px] font-mono font-bold text-gray-500 mb-2">
                          <span>FLOATING MICRO CALCULATOR</span>
                          <button onClick={() => setShowCalc(false)} className="text-red-500">Close</button>
                        </div>
                        <div className="bg-white p-2 text-right border border-gray-200 text-sm font-mono h-6 truncate rounded-lg">{calcIn || '0'}</div>
                        <div className="text-right text-[10px] font-mono text-gray-400 p-1">Res: {calcAns || '0'}</div>
                        <div className="grid grid-cols-4 gap-1.5 font-mono text-xs pt-1">
                          {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map((char) => (
                            <button key={char} onClick={() => calcKeyPress(char)} className="p-2 bg-white border border-gray-150 hover:bg-gray-100 rounded">{char}</button>
                          ))}
                          <button onClick={() => calcKeyPress('C')} className="col-span-4 p-2 bg-red-50 text-red-500 font-sans font-bold text-xs rounded border border-red-100">Clear</button>
                        </div>
                      </div>
                    )}

                    {/* Numbered key navigation lists */}
                    <div className="space-y-1.5">
                      <span className="text-[9px] text-gray-400 font-mono font-bold uppercase block">CBT Multi-Item navigation grid:</span>
                      <div className="flex gap-2 justify-center max-w-full overflow-x-auto p-1 py-1 bg-white border border-gray-150 rounded-2xl">
                        {cbtQuestions.map((_, qIdx) => {
                          const isVisited = simChoices[qIdx] !== undefined;
                          const isCurrent = currentIdx === qIdx;
                          return (
                            <button
                              key={qIdx}
                              onClick={() => setCurrentIdx(qIdx)}
                              className={`w-8 h-8 rounded-full font-mono text-[11px] font-bold flex items-center justify-center flex-shrink-0 transition-colors ${
                                isCurrent
                                  ? 'bg-royal-blue-600 text-white'
                                  : isVisited
                                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-600'
                                  : 'bg-slate-50 border border-gray-200 text-gray-400'
                              }`}
                            >
                              {qIdx + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Question text */}
                    <div className="py-2 text-left">
                      <h4 className="text-sm font-sans font-bold text-gray-900 leading-normal leading-relaxed">
                        {cbtQuestions[currentIdx]?.question || 'Preparing simulator questions...'}
                      </h4>
                    </div>

                    {/* Question options */}
                    <div className="space-y-2 pt-1 text-left">
                      {cbtQuestions[currentIdx]?.options.map((opt, optIndex) => {
                        const isChosen = simChoices[currentIdx] === optIndex;
                        return (
                          <button
                            key={optIndex}
                            onClick={() => handleCbtOptionChoice(optIndex)}
                            className={`w-full p-4 border rounded-2xl text-xs sm:text-sm font-sans font-medium hover:scale-[1.005] select-none transition-all flex justify-between items-center ${
                              isChosen
                                ? 'border-royal-blue-600 bg-royal-blue-50/20 text-royal-blue-800'
                                : 'border-gray-150 bg-white hover:bg-slate-50'
                            }`}
                          >
                            <span>{opt}</span>
                            <div className={`w-4 h-4 rounded-full border ${
                              isChosen ? 'bg-royal-blue-600 border-royal-blue-600' : 'border-gray-300'
                            }`} />
                          </button>
                        );
                      })}
                    </div>

                    {/* Navigation controllers */}
                    <div className="pt-4 flex justify-between items-center border-t border-gray-100">
                      <button
                        onClick={() => { setChosenSubject(null); setChosenMode(null); }}
                        className="text-xs font-mono font-medium text-gray-400 hover:text-gray-600"
                      >
                        Abort Exam
                      </button>

                      {currentIdx < cbtQuestions.length - 1 ? (
                        <button
                          onClick={() => setCurrentIdx((i) => i + 1)}
                          className="px-5 py-2.5 bg-royal-blue-600 text-white rounded-xl text-xs font-semibold"
                        >
                          Next Question
                        </button>
                      ) : (
                        <button
                          onClick={handleFinishSimulation}
                          id="btn_submit_exam_sim"
                          className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                        >
                          {submittingExam ? 'Saving Answer ledger...' : 'Finish Simulation'}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* EXAM SUMMARY REPORT */
                  <div className="text-center py-6 space-y-5">
                    <div className="inline-flex p-4 rounded-full bg-emerald-50 text-[#12B76A] transform animate-bounce">
                      <Award className="w-12 h-12" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xl font-display font-black text-gray-990">CBT Simulation Saved!</h3>
                      <p className="text-xs text-gray-450 leading-relaxed font-sans px-4">
                        Another dynamic CBT milestone passed. Feel proud of your dedication to study goals today!
                      </p>
                    </div>

                    {/* Summary statistics */}
                    <div className="bg-white border border-gray-150 p-4 rounded-3xl max-w-sm mx-auto text-left text-xs space-y-2.5 font-sans">
                      <span className="text-[9px] text-gray-400 font-mono uppercase font-bold block">CONFIDENCE REPORT DIGEST</span>
                      
                      <p className="text-gray-700">
                        Accuracy achievement registered: <strong className="text-emerald-500">Excellent study dynamic!</strong>
                      </p>
                      
                      <div className="p-2.5 bg-slate-50 rounded-xl border border-gray-100 text-[10px] space-y-1">
                        <span className="block font-bold">Rewards Earned:</span>
                        <div className="flex justify-between">
                          <span>Study Streak:</span>
                          <strong>+1 Day Streak</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Experience Level:</span>
                          <strong>+100 XP unlocked</strong>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 space-y-2">
                      <button
                        onClick={() => { setChosenSubject(null); setChosenMode(null); }}
                        className="w-full py-3 bg-royal-blue-600 hover:bg-royal-blue-700 text-white font-sans font-bold text-xs rounded-xl"
                      >
                        Return to Dashboard
                      </button>
                      <button
                        onClick={() => { setShowMistakeReviewScreen(true); setChosenSubject(null); setChosenMode(null); }}
                        className="w-full py-3 bg-white border border-gray-200 text-gray-600 font-sans font-medium text-xs rounded-xl"
                      >
                        Analyze incorrect issues ({mistakeList.length})
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* ========================================== */}
            {/* MISTAKE REVIEW LEDGER VIEW                 */}
            {/* ========================================== */}
            {showMistakeReviewScreen && (
              <motion.div
                key="mistakes_audit_room"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 text-left"
              >
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <div>
                    <h3 className="text-lg font-display font-black text-gray-950">Mistake Study Room</h3>
                    <p className="text-[10px] text-gray-400 font-mono">RETRIES & DETAILED SOLUTIONS</p>
                  </div>
                  <button 
                    onClick={() => setShowMistakeReviewScreen(false)} 
                    className="p-1 px-3.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-sans text-gray-500 font-semibold"
                  >
                    Close
                  </button>
                </div>

                <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1 no-scrollbar">
                  {mistakeList.length === 0 ? (
                    <div className="text-center py-10 space-y-2">
                      <span className="text-4xl">🎉</span>
                      <h4 className="font-semibold text-gray-900 text-xs">No current mistakes!</h4>
                      <p className="text-[10px] text-gray-400">Run timed CBT session simulations to measure parameters.</p>
                    </div>
                  ) : (
                    mistakeList.map((m, mIdx) => (
                      <div key={mIdx} className="bg-white border border-gray-150 p-4 rounded-3xl space-y-3 shadow-3xs">
                        <div className="flex justify-between items-center text-[9px] font-mono text-gray-400 font-bold">
                          <span>{m.q.subject} CHALLENGE</span>
                          <span className="text-red-500 font-extrabold uppercase">FAILED ATTEMPT</span>
                        </div>

                        <p className="text-xs font-bold text-gray-900 leading-normal leading-relaxed">
                          {m.q.question}
                        </p>

                        <div className="bg-red-50/20 border border-red-100 p-2.5 rounded-xl text-[10px] text-red-955 leading-tight italic">
                          <span>Your answer: </span>
                          <strong>{m.chosen !== -1 ? m.q.options[m.chosen] : 'Skipped / Timeout'}</strong>
                        </div>

                        <div className="bg-emerald-50/20 border border-emerald-110 p-2.5 rounded-xl text-[10px] text-emerald-955 leading-tight">
                          <span>Correct answer: </span>
                          <strong>{m.q.options[m.q.correctIndex]}</strong>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-[10px] text-gray-600 font-sans leading-normal">
                          <span className="font-bold text-royal-blue-600 block">Somi Analytical correction:</span>
                          <p>{m.q.explanation}</p>
                        </div>

                        <button
                          onClick={() => {
                            sounds.playSuccess();
                            // Retry mechanism: remove from list
                            setMistakeList((prev) => prev.filter((_, i) => i !== mIdx));
                          }}
                          className="w-full py-2 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-xl text-[10px] font-bold"
                        >
                          Claim correctness (Re-solve)
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* AI TUTOR CHAT TAB                         */}
            {/* ========================================== */}
            {activeTab === 'ai-tutor' && !chosenSubject && !showMistakeReviewScreen && (
              <motion.div
                key="ai_tutor_tab"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between h-[640px]"
              >
                <div className="space-y-4 flex-1 flex flex-col justify-between overflow-hidden">
                  
                  {/* Tutor header */}
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2.5 flex-shrink-0">
                    <div>
                      <h3 className="text-lg font-display font-black text-gray-950">Ask Somi 24/7 Solve</h3>
                      <p className="text-[9px] text-gray-400 font-mono">PREMIUM COMPANION</p>
                    </div>

                    <span className="w-2 h-2 rounded-full bg-[#12B76A] animate-ping" />
                  </div>

                  {/* Adaptive AI generated Schedule Widget */}
                  <div className="p-3.5 bg-gradient-to-br from-[#E0E4FE] to-[#EFF4FF] border border-royal-blue-100 rounded-2xl text-left space-y-2 flex-shrink-0">
                    <span className="text-[9px] text-royal-blue-700 font-mono font-bold uppercase tracking-wider block">📅 AI Generated Adaptive study plan</span>
                    <div className="space-y-1.5 max-h-24 overflow-y-auto">
                      {studyTimeline.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[10px] font-sans pb-1 border-b border-royal-blue-50/20 last:border-0">
                          <span className={`pr-4 flex-1 ${item.complete ? 'line-through text-gray-400' : 'text-gray-700 font-medium'}`}>
                            <strong>[{item.day}]:</strong> {item.task}
                          </span>
                          <button
                            onClick={() => toggleTimelineCheck(idx)}
                            className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${
                              item.complete ? 'bg-royal-blue-600 border-royal-blue-600 text-white' : 'border-gray-400'
                            }`}
                          >
                            {item.complete && <Check className="w-3 h-3 text-white" />}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chat messages viewport */}
                  <div className="flex-1 overflow-y-auto no-scrollbar py-2 space-y-3 pr-1 text-left">
                    {aiChats.map((chat, cIdx) => (
                      <div 
                        key={cIdx} 
                        className={`flex flex-col max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed font-sans ${
                          chat.sender === 'Somi' 
                            ? 'bg-white border border-gray-150 rounded-tl-none self-start mr-auto'
                            : 'bg-royal-blue-600 text-white rounded-tr-none self-end ml-auto'
                        }`}
                      >
                        <span className={`text-[8px] font-mono font-bold uppercase block mb-1 ${chat.sender === 'Somi' ? 'text-royal-blue-600' : 'text-royal-blue-105'}`}>
                          {chat.sender} Active
                        </span>
                        <p className="whitespace-pre-line">{chat.text}</p>
                      </div>
                    ))}
                    {chatLoading && (
                      <div className="bg-white border border-gray-150 p-3 rounded-2xl rounded-tl-none text-xs self-start mr-auto max-w-[85%] italic text-gray-400 font-mono animate-pulse">
                        Somi typing explanation algorithms...
                      </div>
                    )}
                  </div>
                </div>

                {/* Chat send bar footer */}
                <div className="pt-3 border-t border-gray-100 flex gap-2 flex-shrink-0 bg-neutral-bg">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') askSomiChat(); }}
                    placeholder="Ask about photosynthesis, quadratic, cells..."
                    className="flex-1 px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-royal-blue-600 font-medium"
                  />
                  <button
                    onClick={askSomiChat}
                    disabled={!chatInput.trim() || chatLoading}
                    className="px-3.5 bg-royal-blue-600 hover:bg-royal-blue-700 disabled:bg-gray-150 disabled:text-gray-400 text-white rounded-xl flex items-center justify-center"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* GAMIFICATION & LEADERBOARD TAB            */}
            {/* ========================================== */}
            {activeTab === 'gamify' && !chosenSubject && !showMistakeReviewScreen && (
              <motion.div
                key="gamify_tab"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 text-left"
              >
                <div>
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight">
                    Progress & Achievements
                  </h3>
                  <p className="text-xs text-gray-400 font-sans">
                    Unlocking study consistency triggers premium medals and rankings.
                  </p>
                </div>

                {/* Achievements Badges list */}
                <div className="space-y-2">
                  <span className="text-[9px] text-gray-400 font-mono uppercase font-bold block">Unlocked Achievements Badges:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { title: '7-Day Consistency', icon: '🔥', desc: 'Studies for 7 days active streak', active: true },
                      { title: 'Math Master', icon: '📐', desc: 'Scores 100% in Algebra simulation', active: true },
                      { title: 'Speed Demon', icon: '⚡', desc: 'Solves item in under 6 seconds', active: false },
                      { title: 'Top Performer', icon: '👑', desc: 'Reaches national first place rank', active: false },
                    ].map((badge, bIdx) => (
                      <div 
                        key={bIdx} 
                        onClick={() => { sounds.playStreakLevelUp(); }} 
                        className={`p-3 rounded-2xl border text-center relative cursor-pointer select-none transition-transform active:scale-95 ${
                          badge.active ? 'bg-white border-royal-blue-100 shadow-3xs' : 'bg-slate-100 opacity-60 border-neutral-200'
                        }`}
                      >
                        <span className="text-3xl block py-1.5">{badge.icon}</span>
                        <span className="block font-display font-semibold text-gray-950 text-[10px] truncate leading-tight">{badge.title}</span>
                        <span className="block text-[8px] text-gray-400 mt-0.5">{badge.active ? 'Uncovered ✔' : 'Locked 🔒'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Friends & School Leaderboard listings */}
                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3">
                  <div className="flex justify-between items-center pb-1.5 border-b border-gray-50">
                    <span className="text-[10px] text-royal-blue-600 font-mono font-bold uppercase">National Candidate Leaderboard</span>
                    <span className="text-[9px] text-[#12B76A] font-mono font-bold">Nigeria Live</span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { rank: '1', name: 'Afolabi S. (You)', score: '440 XP', emoji: '🦁', active: true },
                      { rank: '2', name: 'Chidi Nnamdi', score: '390 XP', emoji: '🦅', active: false },
                      { rank: '3', name: 'Amina Bello (OAU)', score: '350 XP', emoji: '🦊', active: false },
                      { rank: '4', name: 'Okoro Blessing', score: '310 XP', emoji: '🐼', active: false },
                    ].map((user, u_idx) => (
                      <div key={u_idx} className={`flex items-center justify-between p-2 rounded-xl text-xs font-sans ${user.active ? 'bg-royal-blue-50/50 font-bold border border-royal-blue-100' : 'bg-slate-50 text-gray-600'}`}>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-black text-gray-400 w-4">#{user.rank}</span>
                          <span className="text-sm">{user.emoji}</span>
                          <span>{user.name}</span>
                        </div>
                        <span className="font-mono text-[11px] font-bold text-royal-blue-650">{user.score}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Study Groups list */}
                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3">
                  <span className="text-[9px] text-gray-400 font-mono uppercase font-bold block">Study Groups Archive:</span>
                  <div className="space-y-2">
                    {groups.map((g, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs p-2 bg-slate-50 rounded-xl border border-gray-100">
                        <div>
                          <span className="font-bold text-gray-800">{g.name}</span>
                          <span className="block text-[9px] text-gray-400 font-mono">{g.members} members as studies</span>
                        </div>
                        <button className="px-2.5 py-1 bg-royal-blue-600 text-white rounded text-[9px] font-bold">Challenge</button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* CONTENT REVISION & OFFLINE DOWNLOADS TAB */}
            {/* ========================================== */}
            {activeTab === 'packs' && !chosenSubject && !showMistakeReviewScreen && (
              <motion.div
                key="packs_tab"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 text-left"
              >
                <div>
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight">
                    Study Packs & Flashcards
                  </h3>
                  <p className="text-xs text-gray-400 font-sans">
                    Revise formulas and past years quickly under poor internet connections.
                  </p>
                </div>

                {/* Simulated Offline Download management */}
                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3.5">
                  <div className="flex justify-between items-center pb-1.5 border-b border-gray-50">
                    <span className="text-[10px] text-royal-blue-600 font-mono font-bold uppercase block">Offline question downloader</span>
                    <span className="text-[9px] text-gray-400 font-mono">Simulated</span>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Download complete WAEC / JAMB syllabus databases to practice on direct offline environments:
                  </p>

                  <div className="space-y-2">
                    {['WAEC Mathematics Pack', 'Use of English JAMB pack', 'Complete Biology syllabus'].map((pack) => {
                      const isD = downloadedPacks[pack];
                      return (
                        <div key={pack} className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-gray-100 text-xs">
                          <span className="font-medium text-gray-750">{pack}</span>
                          <button
                            onClick={() => {
                              sounds.playSuccess();
                              setDownloadedPacks((p) => ({ ...p, [pack]: true }));
                            }}
                            disabled={isD}
                            className={`p-1 px-3 rounded font-mono text-[9px] font-bold border transition-all flex items-center gap-1 ${
                              isD ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-white border-gray-200 hover:border-royal-blue-600'
                            }`}
                          >
                            <DownloadCloud className="w-3.5 h-3.5" />
                            <span>{isD ? 'Downloaded ✔' : 'Download Pack'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Revision Flashcards slider */}
                <div className="bg-white border-2 border-royal-blue-600 p-4 rounded-3xl space-y-3.5 text-center shadow-md">
                  <span className="text-[9px] bg-royal-blue-50 text-royal-blue-600 px-2 py-0.5 rounded-full font-mono font-bold uppercase">
                    Revision Flashcard RETRIEVAL
                  </span>

                  <div 
                    onClick={() => { setRevealCardBack(!revealCardBack); sounds.playSuccess(); }}
                    className="p-6 bg-slate-50 border border-gray-150 hover:bg-slate-100 rounded-2xl cursor-pointer select-none h-28 flex flex-col justify-center items-center transition-all"
                  >
                    {!revealCardBack ? (
                      <p className="text-xs font-bold font-sans text-gray-850">
                        {flashcards[activeCardIdx].front}
                      </p>
                    ) : (
                      <p className="text-xs font-mono font-bold text-royal-blue-600">
                        {flashcards[activeCardIdx].back}
                      </p>
                    )}
                    <span className="text-[9px] text-gray-400 mt-3 block font-mono">Tap Card to Flip</span>
                  </div>

                  <div className="flex justify-between items-center pt-1 font-sans">
                    <span className="text-[10px] text-gray-400 font-mono">Card {activeCardIdx + 1} of {flashcards.length}</span>
                    <button
                      onClick={() => {
                        setActiveCardIdx((c) => (c + 1) % flashcards.length);
                        setRevealCardBack(false);
                        tap();
                      }}
                      className="px-4 py-1.5 bg-royal-blue-600 text-white rounded text-[10px] font-bold"
                    >
                      Next Flashcard
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* PROFILE & SYSTEM SETTINGS TAB              */}
            {/* ========================================== */}
            {activeTab === 'profile' && !chosenSubject && !showMistakeReviewScreen && (
              <motion.div
                key="profile_tab"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 text-left"
              >
                <div className="flex items-center gap-3 bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs">
                  <div className="w-12 h-12 rounded-2xl bg-royal-blue-50 border border-royal-blue-100 flex items-center justify-center text-3xl select-none animate-pulse">
                    {userAvatar}
                  </div>
                  <div>
                    <span className="block font-display font-extrabold text-[#101828] text-sm">Afolabi S. (You)</span>
                    <span className="block text-[10px] text-gray-450 font-mono">Scholarship candidate</span>
                  </div>
                </div>

                {/* Avatar changer */}
                <div className="bg-white border border-gray-150 p-3 rounded-2xl space-y-2 text-center">
                  <span className="text-[9px] text-gray-400 font-mono uppercase font-bold block">Pick Gamified Mascot avatar:</span>
                  <div className="flex justify-center gap-3 p-1">
                    {['🦁','🦅','🦊','🐼','🦄'].map((av) => (
                      <button 
                        key={av} 
                        onClick={() => { setUserAvatar(av); sounds.playSuccess(); }}
                        className={`text-xl p-1.5 rounded-lg border hover:scale-110 transition-transform ${userAvatar === av ? 'border-royal-blue-600 bg-royal-blue-50' : 'border-gray-100 bg-white'}`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Settings checklist with toggles */}
                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-3">
                  <span className="text-[9px] text-gray-400 font-mono uppercase font-black block">App system preferences:</span>
                  
                  <div className="space-y-2">
                    {[
                      { l: 'Dark Mode Graphics', desc: 'Saves battery and eye anxiety', val: useDarkMode, set: setUseDarkMode },
                      { l: 'Data Saver optimization', desc: 'Bypasses high network telemetry loads', val: useDataSaver, set: setUseDataSaver },
                      { l: 'Instant Push notices', desc: 'Streak countdown & alert warning indicators', val: notificationsOn, set: setNotificationsOn },
                    ].map((pref, pIdx) => (
                      <div key={pIdx} className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-gray-100">
                        <div>
                          <span className="block font-sans font-semibold text-gray-900 text-xs">{pref.l}</span>
                          <span className="block text-[9px] text-gray-400 font-mono mt-0.5 leading-none">{pref.desc}</span>
                        </div>
                        <button
                          onClick={() => { pref.set(!pref.val); sounds.playSuccess(); }}
                          className={`w-9 h-5 rounded-full relative transition-colors ${pref.val ? 'bg-[#12B76A]' : 'bg-gray-300'}`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${pref.val ? 'right-0.5' : 'left-0.5'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-gray-150 p-4 rounded-3xl shadow-3xs space-y-2 text-xs">
                  <span className="text-[9px] text-gray-450 font-mono block">SUBSCRIPTION MANAGEMENT</span>
                  <p className="font-sans text-gray-600 leading-normal">
                    Account: <strong className="text-royal-blue-600">Pro Active Scholar</strong>
                  </p>
                  <p className="font-mono text-[9px] text-gray-400">Recurring price: ₦3,500/monthly cycle. Card details secure.</p>
                </div>

                <button
                  onClick={onLogout}
                  className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-gray-500 rounded-2xl font-sans font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout and reset simulator</span>
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* BOTTOM NAVIGATION TABS CONTROLLER BAR */}
        <nav className="absolute bottom-0 inset-x-0 h-18 bg-white/70 backdrop-blur-md border-t border-gray-100 z-50 flex items-center justify-around px-2">
          {[
            { tag: 'home', label: 'Home', render: '🏠' },
            { tag: 'practice', label: 'CBT Rooms', render: '📝' },
            { tag: 'ai-tutor', label: 'Doubt Solve', render: '🤖' },
            { tag: 'gamify', label: 'Leaderboard', render: '🏆' },
            { tag: 'packs', label: 'Packs', render: '📦' },
            { tag: 'profile', label: 'Profile', render: '👤' },
          ].map((tab) => {
            const isSel = activeTab === tab.tag;
            return (
              <button
                key={tab.tag}
                onClick={() => {
                  setActiveTab(tab.tag as any);
                  setChosenSubject(null);
                  setChosenMode(null);
                  setShowMistakeReviewScreen(false);
                  sounds.playSuccess();
                }}
                className={`flex flex-col items-center justify-center h-full flex-1 transition-all ${
                  isSel ? 'text-royal-blue-600 font-bold scale-102' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <span className="text-base select-none">{tab.render}</span>
                <span className="text-[9px] font-sans font-medium mt-0.5 truncate">{tab.label}</span>
              </button>
            );
          })}
        </nav>
        
      </div>
    </div>
  );
};
