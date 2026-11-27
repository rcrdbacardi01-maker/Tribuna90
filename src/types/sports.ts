export type SportCategory =
  | 'Futebol'
  | 'Futsal'
  | 'Basquetebol'
  | 'Andebol'
  | 'Hóquei em Patins'
  | 'Voleibol'
  | 'Ténis'
  | 'Ciclismo'
  | 'Atletismo'
  | 'Automobilismo'
  | 'Surf'
  | 'Râguebi';

export type ModalityGroup = 'Coletivas' | 'Individuais' | 'Motor e Mar';

export interface ModalityHighlight {
  label: string;
  value: string;
}

export interface ModalityDetail {
  id: string;
  name: SportCategory;
  group: ModalityGroup;
  mainCompetition: string;
  headline: string;
  summary: string;
  currentLeader: string;
  nextEvent: string;
  recentScore: string;
  highlights: ModalityHighlight[];
  article: ArticleItem;
}

export interface ArticleItem {
  id: string;
  title: string;
  subtitle: string;
  category: SportCategory;
  competition: string;
  readTimeMinutes: number;
  publishedAgo: string;
  author: string;
  authorRole: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  pullQuote?: string;
  isBreaking?: boolean;
  isFeaturedReport?: boolean;
  paragraphs: string[];
}

export type MatchStatus = 'live' | 'finished' | 'upcoming';

export interface MatchScore {
  id: string;
  competitionId: string;
  competitionLabel: string;
  competitionShort: string;
  homeTeam: string;
  homeShort: string;
  awayTeam: string;
  awayShort: string;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  minuteOrTime: string;
  venue: string;
  possessionHome?: number;
  xgHome?: number;
  xgAway?: number;
  lastEvent?: string;
}

export type FormResult = 'V' | 'E' | 'D';

export interface StandingRow {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
  zone: 'champions' | 'europa' | 'relegation' | 'neutral';
  form: FormResult[];
}

export interface CompetitionStandings {
  id: string;
  name: string;
  shortName: string;
  season: string;
  rows: StandingRow[];
  legends: {
    zone: 'champions' | 'europa' | 'relegation';
    label: string;
  }[];
}

export interface PlayerStatRow {
  id: string;
  rank: number;
  player: string;
  team: string;
  position: string;
  matches: number;
  primaryMetric: number;
  secondaryMetric: number;
  expectedMetric: number;
  efficiencyPct: number;
}

export interface TeamComparisonMetric {
  id: string;
  team: string;
  metricLabel: string;
  value: number;
  maxValue: number;
  unit: string;
  delta: string;
}

export interface StatCategoryData {
  id: string;
  competitionName: string;
  primaryLabel: string;
  secondaryLabel: string;
  expectedLabel: string;
  players: PlayerStatRow[];
  teamBars: TeamComparisonMetric[];
}

export interface BettingOddOption {
  id: string;
  label: string;
  shortLabel: string;
  odd: number;
}

export interface PredictionMatch {
  id: string;
  competition: string;
  kickoff: string;
  homeTeam: string;
  awayTeam: string;
  analystTip: string;
  confidence: 'Alta' | 'Média' | 'Valor';
  reasoning: string;
  options: BettingOddOption[];
}

export interface BetSlipSelection {
  matchId: string;
  matchTitle: string;
  competition: string;
  optionId: string;
  optionLabel: string;
  odd: number;
}

export interface SimulatedBetRecord {
  id: string;
  createdAt: string;
  selectionsCount: number;
  totalOdd: number;
  stake: number;
  potentialReturn: number;
  summary: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
