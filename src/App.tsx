/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  SOLUTIONS_CATALOG,
  type PainCategoryId,
} from './data/solutions';
import { getAdjacentSolutionIds } from './utils/portfolioLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FlagshipShowcase } from './components/FlagshipShowcase';
import { SolutionsCatalog } from './components/SolutionsCatalog';
import { MethodSection } from './components/MethodSection';
import { DiagnosticSection } from './components/DiagnosticSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PainCategoryId>('all');
  const [selectedSolutionId, setSelectedSolutionId] = useState<string | null>(
    null
  );
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const primarySolution = SOLUTIONS_CATALOG[0];
  const secondarySolution = SOLUTIONS_CATALOG[1];

  const activeSolution =
    SOLUTIONS_CATALOG.find((item) => item.id === selectedSolutionId) ?? null;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSymptom = (symptomId: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId)
        ? prev.filter((id) => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const handleJumpToDiagnostic = (symptomIds: string[]) => {
    setSelectedSolutionId(null);
    setSelectedSymptoms((prev) => {
      const merged = new Set([...prev, ...symptomIds]);
      return Array.from(merged);
    });
    window.setTimeout(() => {
      scrollToSection('diagnostico');
    }, 80);
  };

  const handleNavigateAdjacent = (direction: 'prev' | 'next') => {
    if (!selectedSolutionId) {
      return;
    }
    const adjacent = getAdjacentSolutionIds(
      SOLUTIONS_CATALOG,
      selectedSolutionId
    );
    if (!adjacent) {
      return;
    }
    setSelectedSolutionId(
      direction === 'prev' ? adjacent.previousId : adjacent.nextId
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0A0A0A]">
        <Header onNavigateDiagnostic={() => scrollToSection('diagnostico')} />

        <main className="flex-1">
          <HeroSection
            onOpenFlagship={() => setSelectedSolutionId(primarySolution.id)}
            onExploreCatalog={() => scrollToSection('soluciones')}
          />

          <FlagshipShowcase
            primarySolution={primarySolution}
            secondarySolution={secondarySolution}
            onSelectSolution={setSelectedSolutionId}
          />

          <SolutionsCatalog
            solutions={SOLUTIONS_CATALOG}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectSolution={setSelectedSolutionId}
          />

          <MethodSection />

          <DiagnosticSection
            solutions={SOLUTIONS_CATALOG}
            selectedSymptoms={selectedSymptoms}
            onToggleSymptom={handleToggleSymptom}
            onSelectSolution={setSelectedSolutionId}
          />
        </main>

        <Footer solutions={SOLUTIONS_CATALOG} />

        <CaseStudyModal
          solution={activeSolution}
          onClose={() => setSelectedSolutionId(null)}
          onNavigatePrevious={() => handleNavigateAdjacent('prev')}
          onNavigateNext={() => handleNavigateAdjacent('next')}
          onJumpToDiagnostic={handleJumpToDiagnostic}
        />
      </div>
    </MotionConfig>
  );
}
