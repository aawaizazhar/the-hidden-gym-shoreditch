'use client';

import { useState, type ReactNode } from 'react';
import FaqSection from '@/components/FaqSection';
import MembershipsSection from '@/components/MembershipsSection';
import TrainersSection from '@/components/TrainersSection';
import TrainingIndex from '@/components/TrainingIndex';
import VisitSection from '@/components/VisitSection';
import WeeklyTimetable from '@/components/WeeklyTimetable';
import {
  INTEREST_OPTIONS,
  TRAINING_GOALS,
  type DisciplineCategory,
} from '@/data/gymData';

interface HiddenGymShellProps {
  heroSlot: ReactNode;
  ethosSlot: ReactNode;
  lettersSlot: ReactNode;
  footerSlot: ReactNode;
}

export default function HiddenGymShell({
  heroSlot,
  ethosSlot,
  lettersSlot,
  footerSlot,
}: HiddenGymShellProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    DisciplineCategory | 'All'
  >('All');
  const [selectedGoal, setSelectedGoal] = useState<string>(TRAINING_GOALS[0]);
  const [selectedInterest, setSelectedInterest] = useState<string>(
    INTEREST_OPTIONS[0]
  );

  const handleBookClass = (
    _classTitle: string,
    category: DisciplineCategory
  ) => {
    if (category === 'Martial Arts') {
      setSelectedGoal('Martial arts (Karate / Kickboxing)');
    } else if (category === 'Yoga & Mobility') {
      setSelectedGoal('Group classes & conditioning');
    } else if (category === 'Conditioning') {
      setSelectedGoal('Group classes & conditioning');
    } else {
      setSelectedGoal('Strength floor & free weights');
    }
    setSelectedInterest('First visit: Free Day Pass');
  };

  return (
    <main id="main-content" tabIndex={-1} className="overflow-x-clip focus:outline-none">
      {heroSlot}
      {ethosSlot}
      <TrainingIndex
        onFilterTimetable={(category) => setSelectedCategory(category)}
        onClaimPass={(goal) => {
          setSelectedGoal(goal);
          setSelectedInterest('First visit: Free Day Pass');
        }}
      />
      <WeeklyTimetable
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onBookClass={handleBookClass}
        onApplyPlan={({ goal, interest }) => {
          setSelectedGoal(goal);
          setSelectedInterest(interest);
        }}
      />
      <MembershipsSection
        onSelectMembership={(interestValue) =>
          setSelectedInterest(interestValue)
        }
      />
      <TrainersSection
        onFilterTimetable={(category) => setSelectedCategory(category)}
        onClaimPass={(goal) => {
          setSelectedGoal(goal);
          setSelectedInterest('First visit: Free Day Pass');
        }}
      />
      {lettersSlot}
      <FaqSection
        onClaimFreePass={() => setSelectedInterest(INTEREST_OPTIONS[0])}
      />
      <VisitSection
        selectedGoal={selectedGoal}
        onGoalChange={setSelectedGoal}
        selectedInterest={selectedInterest}
        onInterestChange={setSelectedInterest}
      />
      {footerSlot}
    </main>
  );
}
