import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ChevronRight,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Award,
  BookOpen,
  Zap,
  Lock,
  Sparkles,
  Heart,
  Clock,
  Target,
  Brain,
  MessageSquare,
  ShieldAlert,
  Calculator,
  RefreshCw,
} from 'lucide-react';
import { OnboardingAnswers, DiagnosticQuestion, ProfileInsight, ExamType, EmotionalState, StudyFrequency } from '../types';
import { getQuestionsForExam, EXAM_SUBJECTS } from '../data/mockQuestions';
import { ParticleCanvas, LiquidBackground } from './Gradients';
import { sounds } from '../utils/audio';

interface OnboardingFlowProps {
  onComplete: (answers: OnboardingAnswers, profile: ProfileInsight) => void;
  onParentComplete: () => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete, onParentComplete }) => {
  // Screens state: 1 to 16
  const [screen, setScreen] = useState<number>(1);
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    stressSubjects: [],
    performanceFactors: [],
    futureMotivations: [],
  });

  // Splash Screen automatic transition
  useEffect(() => {
    if (screen === 1) {
      const timer = setTimeout(() => {
        sounds.playStreakLevelUp();
        setScreen(2);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Secondary details
  const [userSelection, setUserSelection] = useState<string>('SSCE Student');
  const [selectedLevel, setSelectedLevel] = useState<string>('SS3');
  const [confidenceRate, setConfidenceRate] = useState<string>('Average');
  const [chosenGoal, setChosenGoal] = useState<string>('Pass WAEC');

  // Diagnostic CBT Gameplay
  const [diagnosticQuestions, setDiagnosticQuestions] = useState<DiagnosticQuestion[]>([]);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const [isCbtSubmitted, setIsCbtSubmitted] = useState<boolean>(false);
  const [cbtScore, setCbtScore] = useState<number>(0);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [cbtTimeLeft, setCbtTimeLeft] = useState<number>(60); // 60 seconds speed training

  // Custom Calc Mini Widget state
  const [showCalc, setShowCalc] = useState<boolean>(false);
  const [calcInput, setCalcInput] = useState<string>('');
  const [calcResult, setCalcResult] = useState<string>('');

  // Paywall states
  const [checkoutGateway, setCheckoutGateway] = useState<string | null>(null);
  const [paymentPhone, setPaymentPhone] = useState<string>('');
  const [paymentPin, setPaymentPin] = useState<string>('');
  const [processingPayment, setProcessingPayment] = useState<boolean>(false);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  // Diagnostic Loader
  const [loaderProgress, setLoaderProgress] = useState<number>(0);
  const [analysisText, setAnalysisText] = useState<string>('Mapping examination targets...');

  useEffect(() => {
    if (screen === 9) {
      const texts = [
        'Mapping examination syllabus...',
        'Analyzing learning comfort metrics...',
        'Predicting confidence velocity...',
        'Simulating WAEC/JAMB CBT paths...',
        'Success! Study plan unlocked.',
      ];
      let tIdx = 0;
      const progressInterval = setInterval(() => {
        setLoaderProgress((p) => {
          if (p >= 100) {
            clearInterval(progressInterval);
            sounds.playStreakLevelUp();
            setScreen(10);
            return 100;
          }
          tIdx = Math.min(texts.length - 1, Math.floor(p / 25));
          setAnalysisText(texts[tIdx]);
          return p + 1.25;
        });
      }, 50);
      return () => clearInterval(progressInterval);
    }
  }, [screen]);

  // CBT Gameplay Timer
  useEffect(() => {
    if (screen === 12 && cbtTimeLeft > 0 && !isCbtSubmitted) {
      const timer = setInterval(() => {
        setCbtTimeLeft((t) => {
          if (t <= 1) {
            sounds.playError();
            setIsCbtSubmitted(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [screen, cbtTimeLeft, isCbtSubmitted]);

  // Initialize Diagnostic questions when subjects or exam is updated
  const initializeCbt = () => {
    const exam = answers.targetExam || 'WAEC';
    const originalQuestions = getQuestionsForExam(exam);
    // Adapted dynamic question subject injects
    const prepped = originalQuestions.map((q, idx) => ({
      ...q,
      subject: answers.stressSubjects[idx % answers.stressSubjects.length] || q.subject,
    }));
    setDiagnosticQuestions(prepped);
    setActiveIdx(0);
    setChosenOpt(null);
    setIsCbtSubmitted(false);
    setCbtScore(0);
    setCbtTimeLeft(90); // 90 seconds
    setScreen(12);
  };

  // Sound feedback for selections
  const tapSelect = () => {
    // Quick structural click chime
  };

  const handleCbtSubmit = () => {
    if (chosenOpt === null || isCbtSubmitted) return;
    const isCorrect = chosenOpt === diagnosticQuestions[activeIdx].correctIndex;
    setIsCbtSubmitted(true);
    if (isCorrect) {
      sounds.playSuccess();
      setCbtScore((s) => s + 1);
    } else {
      sounds.playError();
    }
    setScreen(13); // direct to answer explanation screen after submit!
  };

  const handleCbtNext = () => {
    setChosenOpt(null);
    setIsCbtSubmitted(false);
    if (activeIdx < diagnosticQuestions.length - 1) {
      setActiveIdx((a) => a + 1);
      setCbtTimeLeft(90);
      setScreen(12);
    } else {
      sounds.playStreakLevelUp();
      setScreen(14); // results screen
    }
  };

  // Custom Quick Calculator logic
  const pressCalcKey = (k: string) => {
    if (k === 'C') {
      setCalcInput('');
      setCalcResult('');
    } else if (k === '=') {
      try {
        // Safe evaluation simulation
        const clean = calcInput.replace(/[^0-9+\-*/.]/g, '');
        const res = Function(`"use strict"; return (${clean})`)();
        setCalcResult(String(res));
      } catch (e) {
        setCalcResult('Error');
      }
    } else {
      setCalcInput((p) => p + k);
    }
  };

  // Mock Stripe/Flutterwave checkout trigger
  const processMockPayment = () => {
    if (!paymentPhone.trim()) return;
    setProcessingPayment(true);
    setTimeout(() => {
      setProcessingPayment(false);
      setPaymentSuccess(true);
      sounds.playSuccess();
      setTimeout(() => {
        // Successful payment completion
        const completedAnswers: OnboardingAnswers = {
          ...answers,
          role: 'student',
          targetExam: answers.targetExam || 'WAEC',
          granularPath: { level: selectedLevel },
          emotionalState: 'somewhat-confident',
        };
        const insight: ProfileInsight = {
          headline: 'A-Prep Pro Active Scholar Status Unlocked',
          encouragement: 'With ₦3,500/month dynamic subscription, you now enjoy direct AI advice, real CBT mock simulations, and infinite questions!',
          strengths: ['Continuous full-course access', 'Personalized learning analytics', 'Parent reassurance alerts'],
          growthAreas: ['Weakness targeting model activated', 'Full time density management'],
          estimatedImprovement: 'Exceptional (Estimated +34% Score Booster)',
          recommendedDailyMins: 30,
          predictedReadiness: 78,
        };
        localStorage.setItem('somi_pro_scholar', 'true');
        onComplete(completedAnswers, insight);
      }, 1500);
    }, 2000);
  };

  // Fast animation variants
  const pageVariants = {
    initial: { opacity: 0, scale: 0.98, y: 5 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.98, y: -5, transition: { duration: 0.15 } },
  };

  return (
    <div id="a_prep_phone_simulator_layout" className="min-h-screen bg-slate-950 font-sans flex flex-col justify-center items-center py-6 px-4">
      {/* Background decoration elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-royal-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-soft-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Simulator view frame - Duolingo/Headway design wrapper */}
      <div className="w-full max-w-[430px] h-[860px] bg-neutral-bg rounded-[48px] border-[10px] border-slate-900 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col relative">
        
        {/* Phone Speaker Notch bar */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-full z-50 flex items-center justify-center gap-1.5 px-3">
          <div className="w-12 h-1 bg-slate-800 rounded-full" />
          <div className="w-2 h-2 bg-slate-800 rounded-full" />
        </div>

        {/* Dynamic Canvas Floating background inside phone */}
        <LiquidBackground />

        {/* Global Sound Checkbox utility */}
        <div className="absolute top-14 right-4 z-40">
          <button 
            onClick={() => { sounds.playStreakLevelUp(); }} 
            className="p-1 px-2.5 bg-white/85 shadow-3xs rounded-full border border-gray-150 text-[10px] font-mono text-gray-500 font-bold hover:scale-105 transition-transform flex items-center gap-1"
          >
            <Zap className="w-3 h-3 text-warm-gold-500 fill-warm-gold-500 animate-pulse" />
            <span>TEST AUDIO</span>
          </button>
        </div>

        {/* Live Simulator Viewport */}
        <div className="flex-1 pt-12 pb-6 px-5 sm:px-6 overflow-y-auto no-scrollbar flex flex-col">
          
          {/* Top Progress Bar indicator for steps 3 to 10 */}
          {screen >= 3 && screen <= 10 && (
            <div className="mb-5">
              <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono mb-1.5">
                <span className="uppercase tracking-wider text-royal-blue-600 font-bold">Step {screen - 2} of 8</span>
                <span>{Math.round(((screen - 2) / 8) * 100)}% Done</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden flex">
                <div 
                  className="bg-royal-blue-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${((screen - 2) / 8) * 100}%` }}
                />
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            
            {/* ========================================== */}
            {/* SCREEN 1: SPLASH SCREEN                    */}
            {/* ========================================== */}
            {screen === 1 && (
              <motion.div
                key="splash"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-20 h-20 bg-royal-blue-600 rounded-[28px] shadow-[0_12px_24px_rgba(21,94,239,0.3)] flex items-center justify-center text-white font-display font-black text-4xl transform animate-bounce duration-1000">
                  AP
                </div>
                <div className="space-y-2">
                  <h1 className="text-2xl font-display font-extrabold text-[#101828] tracking-tight">
                    Somi Academic Prep
                  </h1>
                  <p className="text-xs text-[#12B76A] font-mono font-bold uppercase tracking-wider">
                    Pass CBT Exams with Confidence
                  </p>
                </div>

                <div className="w-36 bg-gray-100 h-1.5 rounded-full overflow-hidden mt-8 relative">
                  <div className="bg-royal-blue-600 h-full w-2/3 rounded-full animate-pulse" style={{ animationDuration: '1.5s' }} />
                </div>
                <p className="text-[10px] text-gray-400 font-mono">Loading dynamic Nigerian syllabus...</p>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 2: WELCOME / INTRO SCREEN           */}
            {/* ========================================== */}
            {screen === 2 && (
              <motion.div
                key="welcome"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="my-auto space-y-6 text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal-blue-50 text-royal-blue-600 font-mono text-[10px] font-bold">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    Confidence Engine Activated
                  </div>
                  
                  <h1 className="text-3xl font-display font-black text-[#101828] leading-[1.15] tracking-tight">
                    Your True Potential Is <span className="text-royal-blue-600 underline decoration-[#FDB022] decoration-wavy underline-offset-6">Infinite</span>.
                  </h1>

                  <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                    Crash past anxiety. Connect your preparation to real-time micro achievements for WAEC, JAMB, Post-UTME and IELTS exams.
                  </p>

                  {/* University of Ilorin Proof Point Card */}
                  <div className="bg-white/90 border border-gray-150 p-3.5 rounded-2xl text-left shadow-3xs space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-emerald-100 text-[#12B76A] flex items-center justify-center font-bold text-xs">U</div>
                      <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">UNILORIN ADMISSION METRICS</span>
                    </div>
                    <p className="text-xs font-semibold text-[#101828] leading-tight">
                      A-Prep Student rate: <strong className="text-[#12B76A]">94.6% confidence clearance</strong> on university CBTs!
                    </p>
                  </div>

                  {/* Social Proof Stats Banner */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-b border-gray-100 py-3">
                    <div>
                      <span className="block text-lg font-black text-[#101828]">45K+</span>
                      <span className="text-[9px] text-gray-400 font-medium">Students</span>
                    </div>
                    <div>
                      <span className="block text-lg font-black text-[#101828]">1.2M+</span>
                      <span className="text-[9px] text-gray-400 font-medium">Drills Done</span>
                    </div>
                    <div>
                      <span className="block text-lg font-black text-[#101828]">98%</span>
                      <span className="text-[9px] text-gray-400 font-medium">Accuracy Lift</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <button
                    id="btn_start_free"
                    onClick={() => { setAnswers({ ...answers, role: 'student' }); setScreen(3); }}
                    className="w-full py-4 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-2xl font-sans font-bold text-xs select-none shadow-md hover:scale-[1.01] transition-transform flex items-center justify-center gap-1.5"
                  >
                    <span>Start Free Learning</span>
                    <ArrowRight className="w-4 h-4 animate-pulse" />
                  </button>

                  <button
                    id="btn_welcome_parent"
                    onClick={() => { onParentComplete(); }}
                    className="w-full py-3.5 bg-white border border-gray-150 text-gray-600 rounded-2xl font-sans font-semibold text-xs hover:border-royal-blue-600 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                    <span>I’m a parent / Check Progress</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 3: USER TYPE SELECTION            */}
            {/* ========================================== */}
            {screen === 3 && (
              <motion.div
                key="select_user_type"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight leading-tight">
                    Tell us who you are
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    A-Prep shapes your practice room dynamically based on your classroom focus.
                  </p>

                  <div className="space-y-2.5 pt-2">
                    {[
                      { key: 'SSCE Student', title: 'SSCE Student', detail: 'WAEC, NECO, GCE study tracks' },
                      { key: 'JAMB Student', title: 'JAMB Student', detail: 'DE candidate/Direct UTME entry' },
                      { key: 'University Student', title: 'University Undergrad', detail: 'GST courses and department clearance' },
                      { key: 'Parent Indicator', title: 'Parent / Sponsor', detail: 'Direct confidence & emotional backup' },
                    ].map((card) => {
                      const isActive = userSelection === card.key;
                      return (
                        <button
                          key={card.key}
                          onClick={() => { setUserSelection(card.key); tapSelect(); }}
                          className={`w-full p-4 border rounded-2xl text-left select-none transition-all flex justify-between items-center ${
                            isActive
                              ? 'border-royal-blue-600 bg-royal-blue-50/20 shadow-3xs scale-[1.01]'
                              : 'border-gray-150 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div>
                            <span className="block font-display font-medium text-gray-900 text-xs sm:text-sm">
                              {card.title}
                            </span>
                            <span className="block text-[10px] text-gray-400 font-mono mt-0.5">{card.detail}</span>
                          </div>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                            isActive ? 'border-royal-blue-600 bg-royal-blue-600 text-white' : 'border-gray-300'
                          }`}>
                            {isActive && <span className="text-[10px]">✓</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setScreen(2)} className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-sans text-xs font-semibold">
                    Back
                  </button>
                  <button
                    onClick={() => {
                      if (userSelection === 'Parent Indicator') {
                        onParentComplete();
                      } else {
                        setScreen(4);
                      }
                    }}
                    className="flex-1 py-3 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-xl font-sans text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 4: EXAM TYPE SCREEN                */}
            {/* ========================================== */}
            {screen === 4 && (
              <motion.div
                key="select_exam_type"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <span className="text-[10px] bg-royal-blue-50 text-royal-blue-600 px-2 py-0.5 rounded-full font-mono font-bold uppercase">
                    DYNAMIC SELECTION
                  </span>
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight leading-tight">
                    Select your focus exam
                  </h3>
                  <p className="text-xs text-gray-400">
                    Your questions are aligned from our certified CBT archive list.
                  </p>

                  <div className="space-y-2.5 pt-2">
                    {/* Generates exam choices dynamically base on previous selection */}
                    {(userSelection === 'SSCE Student' 
                      ? ['WAEC', 'NECO', 'GCE'] 
                      : userSelection === 'JAMB Student' 
                      ? ['JAMB', 'Post-UTME'] 
                      : ['GST Courses', 'Departmental Courses', 'University General']
                    ).map((ex) => {
                      const isChosen = answers.targetExam === ex;
                      return (
                        <button
                          key={ex}
                          onClick={() => { setAnswers({ ...answers, targetExam: ex as ExamType }); tapSelect(); }}
                          className={`w-full p-4 border rounded-2xl text-left transition-all flex items-center justify-between ${
                            isChosen
                              ? 'border-royal-blue-600 bg-royal-blue-50/20'
                              : 'border-gray-150 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div>
                            <span className="block font-display font-semibold text-gray-900 text-sm">
                              {ex} Mode
                            </span>
                            <span className="block text-[9px] text-gray-400 font-mono">Simulations, timing & syllabus targets</span>
                          </div>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                            isChosen ? 'border-royal-blue-600 bg-royal-blue-600 text-white' : 'border-gray-300'
                          }`}>
                            {isChosen && <span className="text-[10px]">✓</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setScreen(3)} className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-sans text-xs font-semibold">
                    Back
                  </button>
                  <button
                    disabled={!answers.targetExam}
                    onClick={() => setScreen(5)}
                    className="flex-1 py-3 disabled:bg-gray-100 disabled:text-gray-400 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-xl font-sans text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 5: ACADEMIC LEVEL SCREEN           */}
            {/* ========================================== */}
            {screen === 5 && (
              <motion.div
                key="select_academic_level"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight leading-tight">
                    Where are you currently?
                  </h3>
                  <p className="text-xs text-gray-400">
                    Helps map difficulty level to match your classroom growth index.
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 pt-2">
                    {['SS1 Candidate', 'SS2 candidate', 'SS3 Final Year Class', '100 Level Undergrad', '200 Level Undergrad', 'Final Year / Post Grad'].map((lvl) => {
                      const isAct = selectedLevel === lvl;
                      return (
                        <button
                          key={lvl}
                          onClick={() => { setSelectedLevel(lvl); tapSelect(); }}
                          className={`p-4 border rounded-2xl text-left font-display font-medium text-xs sm:text-sm transition-all flex items-center justify-between ${
                            isAct
                              ? 'border-royal-blue-600 bg-royal-blue-50/20 text-royal-blue-800'
                              : 'border-gray-150 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <span>{lvl}</span>
                          {isAct && <CheckCircle className="w-4 h-4 text-royal-blue-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setScreen(4)} className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-sans text-xs font-semibold">
                    Back
                  </button>
                  <button
                    onClick={() => setScreen(6)}
                    className="flex-1 py-3 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-xl font-sans text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 6: SUBJECT SELECTION SCREEN       */}
            {/* ========================================== */}
            {screen === 6 && (
              <motion.div
                key="select_subjects"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight leading-tight">
                    Focus Growth Areas
                  </h3>
                  <p className="text-xs text-gray-400">
                    Pick target subjects you wish to practice. We will reinforce these dynamically.
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-2 justify-center max-h-96 overflow-y-auto p-1">
                    {['Mathematics', 'English Language', 'Physics', 'Biology', 'Chemistry', 'Accounting', 'Economics', 'Government', 'General Studies', 'Literature'].map((sub) => {
                      const isPicked = answers.stressSubjects.includes(sub);
                      return (
                        <button
                          key={sub}
                          onClick={() => {
                            setAnswers((prev) => {
                              const list = prev.stressSubjects.includes(sub)
                                ? prev.stressSubjects.filter((s) => s !== sub)
                                : [...prev.stressSubjects, sub];
                              return { ...prev, stressSubjects: list };
                            });
                            tapSelect();
                          }}
                          className={`px-3.5 py-2.5 rounded-full border text-xs font-sans font-semibold transition-all ${
                            isPicked
                              ? 'bg-royal-blue-600 text-white border-royal-blue-600 scale-102 font-bold'
                              : 'bg-white border-gray-150 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {sub} {isPicked && '✓'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setScreen(5)} className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-sans text-xs font-semibold">
                    Back
                  </button>
                  <button
                    disabled={answers.stressSubjects.length === 0}
                    onClick={() => setScreen(7)}
                    className="flex-1 py-3 disabled:bg-gray-100 disabled:text-gray-400 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-xl font-sans text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <span>Next ({answers.stressSubjects.length})</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 7: DIFFICULTY & CONFIDENCE        */}
            {/* ========================================== */}
            {screen === 7 && (
              <motion.div
                key="select_confidence"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight leading-tight">
                    Current Confidence Rating
                  </h3>
                  <p className="text-xs text-gray-400">
                    How is your preparation temperature on scale levels right now? Be strictly honest.
                  </p>

                  <div className="bg-white/80 border border-gray-150 p-5 rounded-3xl text-center shadow-3xs space-y-4">
                    
                    {/* Visual Animated Face feedback */}
                    <div className="text-5xl py-2 animate-bounce" style={{ animationDuration: '3s' }}>
                      {confidenceRate === 'Very scared' && '😢'}
                      {confidenceRate === 'Not ready' && '😟'}
                      {confidenceRate === 'Average' && '😐'}
                      {confidenceRate === 'Confident' && '😎'}
                    </div>

                    <div className="font-display font-bold text-gray-900 text-sm">
                      {confidenceRate}
                    </div>

                    <div className="space-y-2 pt-2">
                      {['Very scared', 'Not ready', 'Average', 'Confident'].map((rt) => {
                        const isS = confidenceRate === rt;
                        return (
                          <button
                            key={rt}
                            onClick={() => { setConfidenceRate(rt); tapSelect(); }}
                            className={`w-full py-2.5 rounded-xl text-xs font-sans font-medium border ${
                              isS ? 'bg-royal-blue-50/50 border-royal-blue-600 font-bold text-royal-blue-800' : 'border-gray-100 bg-white hover:bg-gray-50'
                            }`}
                          >
                            {rt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setScreen(6)} className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-sans text-xs font-semibold">
                    Back
                  </button>
                  <button
                    onClick={() => setScreen(8)}
                    className="flex-1 py-3 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-xl font-sans text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 8: STUDY GOAL SCREEN               */}
            {/* ========================================== */}
            {screen === 8 && (
              <motion.div
                key="select_goal"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight leading-tight">
                    What is your ultimate target?
                  </h3>
                  <p className="text-xs text-gray-400">
                    What changes for you when you hit your clearance mark?
                  </p>

                  <div className="space-y-2.5 pt-2">
                    {[
                      { key: 'Pass WAEC', term: 'Clear WAEC / NECO fully', exp: 'Bypassing GCE retake delays completely' },
                      { key: 'Score 300+ in JAMB', term: 'Score 300+ in JAMB', exp: 'Instant merit list clearance to top-tier universities' },
                      { key: 'Improve GPA', term: 'Boost GPA & avoid Carryover', exp: 'Confidence in exams and assignments' },
                      { key: 'Scholarship Preparation', term: 'Earn full scholarship grants', exp: 'Lifting academic finances off your sponsor' },
                    ].map((gl) => {
                      const isS = chosenGoal === gl.key;
                      return (
                        <button
                          key={gl.key}
                          onClick={() => { setChosenGoal(gl.key); tapSelect(); }}
                          className={`w-full p-4 border rounded-2xl text-left select-none transition-all flex items-start gap-4 ${
                            isS
                              ? 'border-royal-blue-600 bg-royal-blue-50/20'
                              : 'border-gray-150 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full border mt-0.5 flex-shrink-0 flex items-center justify-center ${
                            isS ? 'border-royal-blue-600 bg-royal-blue-600 text-white' : 'border-gray-300'
                          }`}>
                            {isS && <span className="text-[10px]">✓</span>}
                          </div>
                          <div>
                            <span className="block font-display font-semibold text-gray-900 text-xs sm:text-sm">{gl.term}</span>
                            <span className="block text-[10px] text-gray-400 italic mt-0.5">{gl.exp}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setScreen(7)} className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-sans text-xs font-semibold">
                    Back
                  </button>
                  <button
                    onClick={() => { 
                      setAnswers((prev) => ({
                        ...prev,
                        futureMotivations: [chosenGoal],
                      }));
                      setScreen(9); 
                    }}
                    className="flex-1 py-3 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-xl font-sans text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <span>Compile Blueprint</span>
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 9: AI DIAGNOSTIC LOADING SCREEN     */}
            {/* ========================================== */}
            {screen === 9 && (
              <motion.div
                key="ai_diagnostic_loader"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 rounded-full border-4 border-royal-blue-50" />
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-royal-blue-600 animate-spin" style={{ animationDuration: '1s' }} />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-royal-blue-600 animate-pulse">
                    <Brain className="w-9 h-9" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-display font-extrabold text-[#101828]">
                    Somi AI Synthesizing...
                  </h3>
                  <div className="text-xs text-gray-400 h-10 flex items-center justify-center italic font-sans max-w-sm px-4">
                    "{analysisText}"
                  </div>
                </div>

                <div className="w-48 bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#12B76A] h-full rounded-full transition-all duration-100"
                    style={{ width: `${loaderProgress}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-400 font-mono">{Math.round(loaderProgress)}% Calculated</span>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 10: PERSONALIZED STUDY PATH REVEAL */}
            {/* ========================================== */}
            {screen === 10 && (
              <motion.div
                key="blueprint_reveal"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-mono text-[10px] font-bold">
                    <CheckCircle className="w-3 h-3" /> ANALYTICS PREPARED
                  </div>

                  <h3 className="text-xl font-display font-black text-gray-950 tracking-tight leading-none">
                    Your Personalized Study Plan
                  </h3>
                  
                  <p className="text-xs text-gray-550 leading-relaxed font-sans">
                    Target {answers.targetExam || 'WAEC'} exam blueprint unlocked. Here are your estimated launch indexes:
                  </p>

                  {/* Study parameters layout cards */}
                  <div className="space-y-3 pt-1">
                    
                    {/* Estimated score projection dial */}
                    <div className="bg-white/90 border border-gray-150 p-4 rounded-2xl flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-gray-400 font-mono uppercase font-bold block">Current Score Projection</span>
                        <span className="text-2xl font-display font-black text-[#12B76A]">72% Potential</span>
                      </div>
                      <div className="w-10 h-10 bg-[#E8F8F0] text-[#12B76A] rounded-full flex items-center justify-center font-display font-black text-[13px]">
                        +14%
                      </div>
                    </div>

                    <div className="bg-white/90 border border-gray-150 p-4 rounded-2xl space-y-2">
                      <span className="text-[9px] text-gray-400 font-mono uppercase font-bold block">Identified Weakness Targets</span>
                      <div className="flex flex-wrap gap-1.5">
                        {answers.stressSubjects.length > 0 ? (
                          answers.stressSubjects.map((s) => (
                            <span key={s} className="px-2.5 py-1 text-[10px] font-medium bg-red-50 text-red-600 rounded-full border border-red-100">
                              ⚠️ Low Confidence in {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-400 font-sans italic">No subjects selected. Focusing on core general math/vocab.</span>
                        )}
                      </div>
                    </div>

                    {/* Routine metrics */}
                    <div className="bg-white/80 border border-gray-150 p-4 rounded-2xl grid grid-cols-2 gap-2">
                      <div className="p-3 bg-slate-50 rounded-xl border border-gray-100">
                        <span className="text-[9px] text-gray-400 font-mono block">RECOMMENDED WORKTIME</span>
                        <span className="font-display font-bold text-xs text-gray-900">25 Mins Daily</span>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-gray-100">
                        <span className="text-[9px] text-gray-400 font-mono block">CONSISTENCY GOAL</span>
                        <span className="font-display font-bold text-xs text-gray-900">7-Day Streak</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={initializeCbt}
                    className="w-full py-4 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-2xl font-sans font-extrabold text-xs shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span>Begin Speed CBT Diagnostic</span>
                    <ArrowRight className="w-4.5 h-4.5 animate-pulse" />
                  </button>
                  <span className="block text-[10px] text-center text-gray-400 italic mt-2">
                    Let’s capture your active speed baseline with 5 quick drills first!
                  </span>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 11: MINI CBT CHALLENGE INTRO        */}
            {/* ========================================== */}
            {screen === 11 && (
              <motion.div
                key="cbt_intro"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="text-center my-auto space-y-6">
                  <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-[#FDB022] mx-auto shadow-sm animate-pulse">
                    <Zap className="w-10 h-10 fill-[#FDB022]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-black text-[#101828]">
                      Free Diagnostic Arena
                    </h3>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                      5 custom questions designed by Somi AI. No pressure, just quick answers to establish your study starting points.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-gray-150 p-4 rounded-2xl max-w-sm mx-auto text-left text-xs space-y-2.5">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-royal-blue-600" />
                      <span><strong>90 Seconds</strong> Total Duration</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#12B76A]" />
                      <span><strong>Confidence Chime</strong> plays instantly after submission</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={initializeCbt}
                    className="w-full py-4 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-2xl font-sans font-bold text-xs shadow-md"
                  >
                    Start Free Mini Test
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 12: CBT QUESTION SCREEN             */}
            {/* ========================================== */}
            {screen === 12 && (
              <motion.div
                key="cbt_drills"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  
                  {/* CBT Top metadata widgets */}
                  <div className="flex justify-between items-center bg-white/90 p-3 rounded-2xl border border-gray-150">
                    <div>
                      <span className="text-[9px] text-gray-450 block font-mono font-bold uppercase">DIAGNOSTIC CRASH</span>
                      <span className="text-xs font-bold text-royal-blue-600">
                        Item {activeIdx + 1} of {diagnosticQuestions.length || 5}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-red-50 text-red-600 font-mono text-[10px] font-bold">
                      <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                      <span>{cbtTimeLeft}s left</span>
                    </div>

                    <button
                      onClick={() => setShowCalc(!showCalc)}
                      className="p-1.5 border border-gray-150 rounded-xl hover:bg-gray-100 text-gray-400 flex items-center justify-center"
                      title="Open CBT Calculator"
                    >
                      <Calculator className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Calculator Inline Panel Floating representation */}
                  {showCalc && (
                    <div className="bg-slate-100 border border-gray-150 p-3.5 rounded-2xl animate-fade-in relative shadow-md">
                      <div className="flex justify-between items-center text-[10px] font-mono font-bold text-gray-500 mb-2">
                        <span>CBT SYSTEM CALCULATOR</span>
                        <button onClick={() => setShowCalc(false)} className="text-red-500">Close</button>
                      </div>

                      <div className="bg-white p-2 border border-gray-200 text-right font-mono text-sm leading-none h-6 truncate rounded-lg mb-2">
                        {calcInput || '0'}
                      </div>
                      <div className="text-right text-[10px] text-gray-400 font-mono font-bold p-1">
                        Result: {calcResult || '0'}
                      </div>

                      <div className="grid grid-cols-4 gap-1.5 text-xs font-mono pt-1">
                        {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map((char) => (
                          <button
                            key={char}
                            onClick={() => pressCalcKey(char)}
                            className="p-2 bg-white hover:bg-gray-50 border border-gray-200 font-semibold rounded"
                          >
                            {char}
                          </button>
                        ))}
                        <button
                          onClick={() => pressCalcKey('C')}
                          className="col-span-4 p-2 bg-red-50 text-red-500 font-sans font-bold text-center rounded border border-red-100 hover:bg-red-100 transition-colors"
                        >
                          Clear Register
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Flag / Skip Controls */}
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => {
                        setFlaggedQuestions((prev) => ({ ...prev, [activeIdx]: !prev[activeIdx] }));
                        tapSelect();
                      }}
                      className={`text-[10px] font-mono font-bold flex items-center gap-1 px-2 py-1 rounded bg-slate-50 border transition-colors ${
                        flaggedQuestions[activeIdx] ? 'text-red-600 border-red-200 bg-red-50' : 'text-gray-400 border-gray-200'
                      }`}
                    >
                      <ShieldAlert className="w-3.1 h-3.1" />
                      <span>{flaggedQuestions[activeIdx] ? 'Flagged Question' : 'Flag Question'}</span>
                    </button>

                    <button
                      onClick={() => {
                        sounds.playError();
                        setChosenOpt(null);
                        handleCbtNext();
                      }}
                      className="text-[10px] font-mono hover:text-[#101828] text-gray-400 font-bold"
                    >
                      Skip For Now
                    </button>
                  </div>

                  {/* Active Question Title */}
                  <div className="py-2">
                    <h4 className="text-gray-900 font-display font-bold text-sm sm:text-base leading-normal leading-relaxed">
                      {diagnosticQuestions[activeIdx]?.question || 'Loading assessment question...'}
                    </h4>
                  </div>

                  {/* Active Answer options list */}
                  <div className="space-y-2 pt-2">
                    {diagnosticQuestions[activeIdx]?.options.map((opt, oIdx) => {
                      const isSelected = chosenOpt === oIdx;
                      return (
                        <button
                          key={oIdx}
                          onClick={() => { setChosenOpt(oIdx); tapSelect(); }}
                          className={`w-full p-4 border rounded-2xl text-left text-xs sm:text-sm font-sans font-medium hover:scale-[1.005] select-none transition-all flex justify-between items-center ${
                            isSelected
                              ? 'border-royal-blue-600 bg-royal-blue-50/20 text-royal-blue-800'
                              : 'border-gray-150 bg-white hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt}</span>
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'bg-royal-blue-600 border-royal-blue-600' : 'border-gray-300'
                          }`} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center border-t border-gray-100">
                  <span className="text-[10px] bg-[#FCFCFD] text-gray-400 font-mono font-medium">Auto-Saving progression metrics</span>
                  <button
                    disabled={chosenOpt === null}
                    id="btn_submit_cbt"
                    onClick={handleCbtSubmit}
                    className={`px-6 py-3 rounded-xl font-sans text-xs font-semibold select-none transition-all ${
                      chosenOpt !== null
                        ? 'bg-royal-blue-600 hover:bg-royal-blue-700 text-white shadow-md'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed border-0'
                    }`}
                  >
                    Submit Answer
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 13: ANSWER EXPLANATION SCREEN       */}
            {/* ========================================== */}
            {screen === 13 && (
              <motion.div
                key="answer_critique"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-mono font-bold">
                      CORRECTION ANALYSIS
                    </span>
                    <span className="text-xs text-gray-400 font-mono font-medium">Question {activeIdx + 1} Done</span>
                  </div>

                  <div className="bg-emerald-50/20 border border-emerald-100 p-4 rounded-2xl">
                    <dt className="text-[10px] text-emerald-700 font-mono font-extrabold uppercase mb-1">Correct Key Solution:</dt>
                    <dd className="text-xs font-sans text-emerald-950 font-medium">
                      {diagnosticQuestions[activeIdx]?.options[diagnosticQuestions[activeIdx]?.correctIndex]}
                    </dd>
                  </div>

                  <div className="p-4 bg-white border border-gray-150 rounded-2xl space-y-3 shadow-3xs">
                    <h4 className="text-xs font-mono font-bold text-royal-blue-600">Somi Explanation Guide:</h4>
                    <p className="text-xs text-gray-700 leading-relaxed font-sans whitespace-pre-line">
                      {diagnosticQuestions[activeIdx]?.explanation}
                    </p>
                  </div>

                  {/* Gaming style Shortcuts layout */}
                  <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl space-y-1">
                    <span className="text-[9px] text-[#D48C06] font-mono uppercase font-bold block">💡 Shortcut Speed Method:</span>
                    <p className="text-xs text-gray-600 leading-normal italic font-sans">
                      Under severe exam anxiety, isolate equations or check grammatical context first to save 40% CBT ticking time!
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleCbtNext}
                    id="btn_continue_cbt_flow"
                    className="w-full py-3.5 bg-royal-blue-600 text-white hover:bg-royal-blue-700 font-sans font-semibold text-xs rounded-xl shadow-md"
                  >
                    Next Question
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 14: MINI TEST RESULT SCREEN        */}
            {/* ========================================== */}
            {screen === 14 && (
              <motion.div
                key="test_results"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-5 text-center my-auto">
                  <div className="inline-flex p-4 rounded-full bg-emerald-50 text-emerald-600">
                    <Award className="w-12 h-12" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-display font-black text-[#101828]">
                      Clearance Achieved!
                    </h3>
                    <p className="text-xs text-gray-400">
                      You are adapting extremely well to high- stakes prep conditions.
                    </p>
                  </div>

                  {/* Accuracy indicators */}
                  <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
                    <div className="p-3 bg-white border border-gray-150 rounded-xl">
                      <span className="text-[9px] text-gray-400 block font-mono">ACCURACY SCORE</span>
                      <span className="font-display font-bold text-sm text-gray-900">
                        {cbtScore} of {diagnosticQuestions.length || 5} Hits
                      </span>
                    </div>

                    <div className="p-3 bg-white border border-gray-150 rounded-xl">
                      <span className="text-[9px] text-gray-400 block font-mono">PERCENTILE MARK</span>
                      <span className="font-display font-bold text-sm text-[#12B76A]">
                        Ahead of 63%
                      </span>
                    </div>
                  </div>

                  {/* Encouragement summary */}
                  <div className="bg-royal-blue-50/20 border border-royal-blue-105 p-4 rounded-2xl text-left text-xs leading-relaxed text-royal-blue-950 font-sans">
                    <span className="font-mono font-bold text-[10px] text-royal-blue-700 uppercase block mb-1">Confidence Affirmation:</span>
                    "You solved complex algebraic indices in under 12 seconds. This proves your structural math confidence is fully active! Continual daily exercise is your ultimate booster."
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <button
                    id="btn_goto_paywall"
                    onClick={() => setScreen(15)}
                    className="w-full py-4 bg-[#12B76A] hover:bg-[#10A35E] text-white rounded-2xl font-sans font-bold text-xs select-none shadow-md"
                  >
                    Unlock Unlimited CBT Tools
                  </button>
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      // Fallback unlock free app
                      const completedAnswers: OnboardingAnswers = {
                        ...answers,
                        role: 'student',
                        targetExam: answers.targetExam || 'WAEC',
                        granularPath: { level: selectedLevel },
                        emotionalState: 'somewhat-confident',
                      };
                      const insight: ProfileInsight = {
                        headline: 'Your learning pathways are beautifully clear.',
                        encouragement: 'Focusing daily on WAEC and JAMB past formulas lifts confidence rate quickly over 30 days.',
                        strengths: ['Quantitative pattern identification', 'High learning grit'],
                        growthAreas: ['CBT speed drills support', 'Formula recall optimization'],
                        estimatedImprovement: 'Good Growth (Projection +18%)',
                        recommendedDailyMins: 20,
                        predictedReadiness: 70,
                      };
                      onComplete(completedAnswers, insight);
                    }}
                    className="w-full py-3 bg-white border border-gray-200 text-gray-500 rounded-2xl font-sans font-medium text-xs select-none"
                  >
                    Continue as Free user (Skip)
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 15: PREMIUM UPGRADE SCREEN          */}
            {/* ========================================== */}
            {screen === 15 && (
              <motion.div
                key="premium_paywall"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="text-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[#FDB022] font-mono text-[9px] font-bold">
                      <Sparkles className="w-3 h-3 fill-[#FDB022]" /> A-PREP PRO PASS
                    </span>
                    <h3 className="text-2xl font-display font-black text-gray-950 mt-1 tracking-tight">
                      Master Your Exam
                    </h3>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 border border-indigo-150 rounded-2xl text-center shadow-3xs">
                    <div className="text-xs text-gray-400 font-mono">UNLIMITED ACCESS SUBSCRIPTION</div>
                    <div className="text-3xl font-display font-black text-slate-900 mt-1">₦3,500<span className="text-xs text-gray-400 font-sans font-medium">/month</span></div>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">Cancel at any timeline easily</p>
                  </div>

                  <div className="space-y-2 pt-1 max-h-[340px] overflow-y-auto pr-1 no-scrollbar">
                    {[
                      { t: 'Infinite Questions Archive', d: 'Clear access to 35,000+ past WAEC/JAMB drill items.' },
                      { t: 'Somi AI 24/7 Explanations Tutor', d: 'Direct interactive conversational explanations.' },
                      { t: 'Dual Parent Reassurance Hub', d: 'Progress tracking reports pushed daily in real-time.' },
                      { t: 'Dynamic Offline Study Packs', d: 'Simulated downloads for low internet coverage areas.' },
                      { t: 'Accurate Prediction CBT Mocks', d: 'We analyze target weakness patterns before exams.' },
                    ].map((feat, fIdx) => (
                      <div key={fIdx} className="flex gap-2.5 p-2 bg-white rounded-xl border border-gray-55">
                        <Lock className="w-4 h-4 text-royal-blue-600 mt-1 flex-shrink-0" />
                        <div>
                          <span className="block font-display font-semibold text-gray-900 text-[11px] leading-tight">{feat.t}</span>
                          <span className="block text-[9px] text-gray-400 leading-normal">{feat.d}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <button
                    onClick={() => setScreen(16)}
                    className="w-full py-4 bg-royal-blue-600 hover:bg-royal-blue-700 text-white rounded-2xl font-sans font-bold text-xs shadow-md select-none transform hover:scale-[1.01] transition-transform flex items-center justify-center gap-1"
                  >
                    <span>Activate Pro Access</span>
                    <ChevronRight className="w-4.5 h-4.5 animate-pulse" />
                  </button>

                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      const completedAnswers: OnboardingAnswers = {
                        ...answers,
                        role: 'student',
                        targetExam: answers.targetExam || 'WAEC',
                        granularPath: { level: selectedLevel },
                        emotionalState: 'somewhat-confident',
                      };
                      const insight: ProfileInsight = {
                        headline: 'Free standard dashboard map unlocked.',
                        encouragement: 'Continue practicing daily to lock in consistent gains!',
                        strengths: ['High cognitive starting score'],
                        growthAreas: ['General speed clearance'],
                        estimatedImprovement: 'Good (+15% score margin)',
                        recommendedDailyMins: 20,
                        predictedReadiness: 68,
                      };
                      onComplete(completedAnswers, insight);
                    }}
                    className="w-full py-2.5 bg-transparent hover:bg-gray-50 text-gray-400 rounded-xl font-sans font-medium text-[10px]"
                  >
                    No thanks, continue standard free
                  </button>
                </div>
              </motion.div>
            )}

            {/* ========================================== */}
            {/* SCREEN 16: PAYMENT CHECKOUT SCREEN       */}
            {/* ========================================== */}
            {screen === 16 && (
              <motion.div
                key="checkout_modal"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <span className="font-display font-extrabold text-[#101828] text-sm">Secure Payment Gateways</span>
                    <button onClick={() => setScreen(15)} className="text-xs text-red-500 font-mono">Cancel</button>
                  </div>

                  <p className="text-xs text-gray-400">
                    Choose Paystack or Flutterwave wrapper to simulate mock instant subscription activation:
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { key: 'paystack', name: 'Paystack Gate', color: 'text-teal-600 border-teal-100 bg-teal-50/50' },
                      { key: 'flutterwave', name: 'Flutterwave', color: 'text-amber-600 border-amber-100 bg-amber-50/50' },
                      { key: 'applepay', name: 'Apple Pay', color: 'text-slate-700 bg-slate-50' },
                      { key: 'bank', name: 'Bank Transfer', color: 'text-royal-blue-600 bg-royal-blue-50/40' },
                    ].map((g) => {
                      const isSel = checkoutGateway === g.key;
                      return (
                        <button
                          key={g.key}
                          onClick={() => { setCheckoutGateway(g.key); tapSelect(); }}
                          className={`p-3 text-center border font-mono font-bold text-xs rounded-2xl select-none transition-all ${
                            isSel ? 'border-royal-blue-600 ring-2 ring-royal-blue-350' : 'border-gray-150 bg-white hover:bg-gray-50'
                          } ${g.color}`}
                        >
                          {g.name}
                        </button>
                      );
                    })}
                  </div>

                  {checkoutGateway && (
                    <div className="pt-3 bg-white p-4 border border-gray-150 rounded-2xl space-y-3 animate-fade-in text-left">
                      <dt className="text-[10px] text-gray-400 font-mono font-bold uppercase">
                        {checkoutGateway === 'bank' ? 'MOCK BANK TRANSFER NUMBER' : 'MOCK TRANSACTION DETAILS'}
                      </dt>
                      
                      {checkoutGateway === 'bank' ? (
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-gray-700">Send ₦3,500 mock sum to the ledger:</p>
                          <div className="p-2.5 bg-slate-50 border border-gray-200 rounded font-mono text-center text-xs font-bold text-gray-800 flex justify-between">
                            <span>Wema Bank 0948920942</span>
                            <span className="text-emerald-600 text-[10px] uppercase">Copy</span>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <div>
                            <label className="block text-[9px] text-gray-400 font-mono font-bold uppercase mb-1">Enter Card / Phone number</label>
                            <input
                              type="tel"
                              value={paymentPhone}
                              onChange={(e) => setPaymentPhone(e.target.value)}
                              placeholder="080 1234 5678"
                              className="w-full px-3 py-2 border border-gray-200 text-xs rounded focus:outline-none focus:ring-1 focus:ring-royal-blue-600 font-medium"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] text-gray-400 font-mono font-bold uppercase mb-1">Enter Secret Gateway PIN</label>
                            <input
                              type="password"
                              value={paymentPin}
                              onChange={(e) => setPaymentPin(e.target.value)}
                              placeholder="••••"
                              className="w-full px-3 py-2 border border-gray-200 text-xs rounded focus:outline-none focus:ring-1 focus:ring-royal-blue-600 font-mono tracking-widest text-center"
                            />
                          </div>
                        </div>
                      )}

                      <button
                        onClick={processMockPayment}
                        disabled={processingPayment || (!paymentPhone.trim() && checkoutGateway !== 'bank')}
                        className="w-full py-2.5 bg-royal-blue-600 text-white rounded-xl font-sans text-xs font-bold flex items-center justify-center gap-1 hover:bg-royal-blue-700 disabled:bg-gray-100 disabled:text-gray-400 transition-colors"
                      >
                        {processingPayment ? 'Processing Gateway Live...' : 'Approve Mock Payment'}
                      </button>

                      {paymentSuccess && (
                        <div className="p-2.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded text-center text-[10px] font-mono font-bold animate-pulse">
                          Transaction processed successfully. Redirecting...
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <span className="block text-[9px] text-center text-gray-450 font-mono leading-relaxed">
                    ⚙️ Secured natively by Mock Paystack Node gateway integration protocols.
                  </span>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

        {/* Home Screen indicator pill bar */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-900 rounded-full z-50 pointer-events-none" />
      </div>
    </div>
  );
};
