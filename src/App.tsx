import { useEffect, useState } from 'react';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { BetSlipDrawer } from './components/BetSlipDrawer';
import { BettingPredictionsSection } from './components/BettingPredictionsSection';
import { DetailedStatsSection } from './components/DetailedStatsSection';
import { FeaturedReportsSection } from './components/FeaturedReportsSection';
import { Footer } from './components/Footer';
import { HeroAndBreakingSection } from './components/HeroAndBreakingSection';
import { LiveScoresAndStandingsSection } from './components/LiveScoresAndStandingsSection';
import { ModalidadesSection } from './components/ModalidadesSection';
import { SearchModal } from './components/SearchModal';
import { SportsQuizSection } from './components/SportsQuizSection';
import { TopHeader } from './components/TopHeader';
import { MODALITIES_DATA } from './data/modalitiesData';
import {
  ALL_ARTICLES,
  DETAILED_STATS_BY_COMPETITION,
  FEATURED_REPORTS,
  HERO_ARTICLE,
  LIVE_AND_RECENT_MATCHES,
  PREDICTIONS_LIST,
  QUICK_NEWS_ITEMS,
  QUIZ_QUESTIONS,
  SECONDARY_BREAKING_ARTICLES,
  STANDINGS_BY_COMPETITION,
} from './data/sportsData';
import {
  ArticleItem,
  BetSlipSelection,
  PredictionMatch,
  SimulatedBetRecord,
} from './types/sports';

export default function App() {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [activeStandingsId, setActiveStandingsId] = useState<string>(
    STANDINGS_BY_COMPETITION[0].id
  );
  const [selectedModalityId, setSelectedModalityId] = useState<string>(
    MODALITIES_DATA[0].id
  );
  const [searchOpen, setSearchOpen] = useState(false);

  // Betting slip simulator state
  const [betSelections, setBetSelections] = useState<BetSlipSelection[]>([]);
  const [stake, setStake] = useState<number>(10);
  const [betSlipDrawerOpen, setBetSlipDrawerOpen] = useState(false);
  const [betHistory, setBetHistory] = useState<SimulatedBetRecord[]>([]);
  const [justSimulated, setJustSimulated] = useState<SimulatedBetRecord | null>(
    null
  );

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const handleToggleBetOption = (match: PredictionMatch, optionId: string) => {
    const option = match.options.find((o) => o.id === optionId);
    if (!option) return;
    setJustSimulated(null);

    setBetSelections((prev) => {
      const existingSame = prev.find(
        (s) => s.matchId === match.id && s.optionId === optionId
      );
      if (existingSame) {
        return prev.filter((s) => s.matchId !== match.id);
      }

      const nextSelection: BetSlipSelection = {
        matchId: match.id,
        matchTitle: `${match.homeTeam} vs ${match.awayTeam}`,
        competition: match.competition,
        optionId: option.id,
        optionLabel: option.label,
        odd: option.odd,
      };

      const withoutMatch = prev.filter((s) => s.matchId !== match.id);
      return [...withoutMatch, nextSelection];
    });
  };

  const handleRemoveSelection = (matchId: string) => {
    setBetSelections((prev) => prev.filter((s) => s.matchId !== matchId));
  };

  const handleClearSlip = () => {
    setBetSelections([]);
    setJustSimulated(null);
  };

  const handleSimulateBet = () => {
    if (betSelections.length === 0) return;
    const totalOdd = betSelections.reduce((acc, item) => acc * item.odd, 1);
    const potentialReturn = totalOdd * stake;
    const record: SimulatedBetRecord = {
      id: `sim-${Date.now()}`,
      createdAt: new Date().toLocaleTimeString('pt-PT', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      selectionsCount: betSelections.length,
      totalOdd,
      stake,
      potentialReturn,
      summary: betSelections.map((s) => s.optionLabel).join(' + '),
    };
    setBetHistory((prev) => [record, ...prev]);
    setJustSimulated(record);
    setBetSelections([]);
  };

  const handleSelectQuickScoreCompetition = (competitionId: string) => {
    const exists = STANDINGS_BY_COMPETITION.some((c) => c.id === competitionId);
    if (exists) {
      setActiveStandingsId(competitionId);
    }
    const el = document.getElementById('ao-vivo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToModality = (modalityId: string) => {
    setSelectedModalityId(modalityId);
    const el = document.getElementById('modalidades');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const searchableArticles = [
    ...ALL_ARTICLES,
    ...MODALITIES_DATA.map((m) => m.article),
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] flex flex-col">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#10B981] focus:text-[#0F172A] focus:font-bold"
      >
        Saltar para o conteúdo principal
      </a>

      <TopHeader
        matches={LIVE_AND_RECENT_MATCHES}
        modalities={MODALITIES_DATA}
        betCount={betSelections.length}
        onOpenBetSlip={() => setBetSlipDrawerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectMatchCompetition={handleSelectQuickScoreCompetition}
        onSelectModality={setSelectedModalityId}
      />

      <main id="conteudo-principal" className="flex-1">
        {/* Secção 1: Notícias de Última Hora */}
        <HeroAndBreakingSection
          heroArticle={HERO_ARTICLE}
          secondaryArticles={SECONDARY_BREAKING_ARTICLES}
          quickNews={QUICK_NEWS_ITEMS}
          featuredPrediction={PREDICTIONS_LIST[0]}
          betSelections={betSelections}
          onToggleBetOption={handleToggleBetOption}
          onOpenArticle={setActiveArticle}
        />

        {/* Secção 2: Reportagens em Destaque (#F8FAFC) */}
        <FeaturedReportsSection
          reports={FEATURED_REPORTS}
          onOpenArticle={setActiveArticle}
        />

        {/* Secção 3: Resultados e Classificações ao Vivo */}
        <LiveScoresAndStandingsSection
          matches={LIVE_AND_RECENT_MATCHES}
          standingsList={STANDINGS_BY_COMPETITION}
          activeCompetitionId={activeStandingsId}
          onChangeCompetition={setActiveStandingsId}
        />

        {/* Secção 4: Estatísticas Detalhadas */}
        <DetailedStatsSection
          statsByCompetition={DETAILED_STATS_BY_COMPETITION}
        />

        {/* Nova Secção: Modalidades e Subcategorias */}
        <ModalidadesSection
          modalities={MODALITIES_DATA}
          selectedModalityId={selectedModalityId}
          onSelectModality={setSelectedModalityId}
          onOpenArticle={setActiveArticle}
        />

        {/* Secção 5: Prognósticos / Apostas Desportivas */}
        <BettingPredictionsSection
          predictions={PREDICTIONS_LIST}
          selections={betSelections}
          stake={stake}
          history={betHistory}
          justSimulated={justSimulated}
          onToggleOption={handleToggleBetOption}
          onRemoveSelection={handleRemoveSelection}
          onClearSlip={handleClearSlip}
          onChangeStake={setStake}
          onSimulateBet={handleSimulateBet}
        />

        {/* Secção 6: Quiz Desportivo Interativo */}
        <SportsQuizSection questions={QUIZ_QUESTIONS} />
      </main>

      <Footer />

      {/* Modais / Drawers Interativos */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        articles={searchableArticles}
        matches={LIVE_AND_RECENT_MATCHES}
        standings={STANDINGS_BY_COMPETITION}
        stats={DETAILED_STATS_BY_COMPETITION}
        predictions={PREDICTIONS_LIST}
        modalities={MODALITIES_DATA}
        onOpenArticle={setActiveArticle}
        onJumpToCompetition={handleSelectQuickScoreCompetition}
        onJumpToModality={handleJumpToModality}
        onJumpToSection={handleJumpToSection}
      />

      <ArticleReaderModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <BetSlipDrawer
        isOpen={betSlipDrawerOpen}
        onClose={() => setBetSlipDrawerOpen(false)}
        selections={betSelections}
        stake={stake}
        justSimulated={justSimulated}
        onRemoveSelection={handleRemoveSelection}
        onClearSlip={handleClearSlip}
        onChangeStake={setStake}
        onSimulateBet={handleSimulateBet}
      />
    </div>
  );
}
