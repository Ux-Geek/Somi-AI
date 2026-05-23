import { useState, useEffect } from 'react';
import { OnboardingFlow } from './components/OnboardingFlow';
import { StudentDashboard } from './components/StudentDashboard';
import { ParentDashboard } from './components/ParentDashboard';
import { OnboardingAnswers, ProfileInsight } from './types';

export default function App() {
  const [onboardingAnswers, setOnboardingAnswers] = useState<OnboardingAnswers | null>(null);
  const [profileInsight, setProfileInsight] = useState<ProfileInsight | null>(null);
  const [isParentActive, setIsParentActive] = useState<boolean>(false);

  // Load state from localStorage on init to prevent losing progress on refresh
  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem('somi_onboarding_answers');
      const savedProfile = localStorage.getItem('somi_profile_insight');
      const savedParentMode = localStorage.getItem('somi_parent_active');

      if (savedAnswers && savedProfile) {
        setOnboardingAnswers(JSON.parse(savedAnswers));
        setProfileInsight(JSON.parse(savedProfile));
      }
      if (savedParentMode === 'true') {
        setIsParentActive(true);
      }
    } catch (e) {
      console.error('Failed reading localStorage on start:', e);
    }
  }, []);

  const handleOnboardingComplete = (answers: OnboardingAnswers, profile: ProfileInsight) => {
    setOnboardingAnswers(answers);
    setProfileInsight(profile);
    setIsParentActive(false);

    try {
      localStorage.setItem('somi_onboarding_answers', JSON.stringify(answers));
      localStorage.setItem('somi_profile_insight', JSON.stringify(profile));
      localStorage.setItem('somi_parent_active', 'false');
    } catch (e) {
      console.error(e);
    }
  };

  const handleParentOnboardingComplete = () => {
    setIsParentActive(true);
    // Mimic parental answers
    const dummyAnswers: OnboardingAnswers = {
      role: 'parent',
      stressSubjects: [],
      performanceFactors: [],
      futureMotivations: [],
    };
    setOnboardingAnswers(dummyAnswers);
    try {
      localStorage.setItem('somi_onboarding_answers', JSON.stringify(dummyAnswers));
      localStorage.setItem('somi_parent_active', 'true');
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setOnboardingAnswers(null);
    setProfileInsight(null);
    setIsParentActive(false);

    try {
      localStorage.removeItem('somi_onboarding_answers');
      localStorage.removeItem('somi_profile_insight');
      localStorage.removeItem('somi_parent_active');
    } catch (e) {
      console.error(e);
    }
  };

  // Router coordination
  if (isParentActive) {
    return <ParentDashboard onLogout={handleLogout} />;
  }

  if (onboardingAnswers && profileInsight) {
    return (
      <StudentDashboard
        answers={onboardingAnswers}
        profile={profileInsight}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <OnboardingFlow
      onComplete={handleOnboardingComplete}
      onParentComplete={handleParentOnboardingComplete}
    />
  );
}
