import { useState } from 'react';
import { ArrowUpRight, Clock, Flame, HelpCircle, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { ArticleItem, BetSlipSelection, PredictionMatch } from '../types/sports';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroAndBreakingSectionProps {
  heroArticle: ArticleItem;
  secondaryArticles: ArticleItem[];
  quickNews: ArticleItem[];
  featuredPrediction: PredictionMatch;
  betSelections: BetSlipSelection[];
  onToggleBetOption: (match: PredictionMatch, optionId: string) => void;
  onOpenArticle: (article: ArticleItem) => void;
}

type QuickFilter = 'Todas' | 'Futebol' | 'Modalidades';

export function HeroAndBreakingSection({
  heroArticle,
  secondaryArticles,
  quickNews,
  featuredPrediction,
  betSelections,
  onToggleBetOption,
  onOpenArticle,
}: HeroAndBreakingSectionProps) {
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('Todas');

  const filteredQuickNews = quickNews.filter((item) => {
    if (quickFilter === 'Todas') return true;
    if (quickFilter === 'Futebol') return item.category === 'Futebol';
    return item.category !== 'Futebol';
  });

  return (
    <section
      id="ultima-hora"
      aria-labelledby="heading-ultima-hora"
      className="pt-28 md:pt-32 pb-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-800 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-1">
              Em cima do acontecimento
            </p>
            <h1
              id="heading-ultima-hora"
              className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-none tracking-tight text-[#F8FAFC]"
            >
              Notícias de Última Hora
            </h1>
          </div>
          <p className="text-sm text-slate-400">
            Cobertura contínua das principais ligas e modalidades
          </p>
        </div>

        {/* 12-Column Asymmetric Grid (24px gap) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Dominant Editorial Zone (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Lead Hero Card */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="group relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 hover:-translate-y-1 transition-transform duration-200 ease-in-out"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(heroArticle)}
                className="w-full text-left block cursor-pointer"
              >
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                  <ImageWithFallback
                    src={heroArticle.imageUrl}
                    alt={heroArticle.imageAlt ?? heroArticle.title}
                    fallbackTitle={heroArticle.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/65 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 p-5 sm:p-8 bg-[#0F172A] sm:bg-transparent">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300 mb-2.5">
                    <span className="text-[#10B981] font-semibold">
                      {heroArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{heroArticle.competition}</span>
                    <span aria-hidden="true">·</span>
                    <span>{heroArticle.publishedAgo}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      {heroArticle.readTimeMinutes} min de leitura
                    </span>
                  </div>

                  <h2 className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-[0.98] tracking-tight text-[#F8FAFC] max-w-3xl text-balance mb-3">
                    {heroArticle.title}
                  </h2>

                  <p className="text-base text-slate-200 leading-relaxed max-w-2xl mb-4 line-clamp-2 sm:line-clamp-none">
                    {heroArticle.subtitle}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10B981] group-hover:underline underline-offset-4">
                    <span>Ler crónica completa</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </motion.article>

            {/* Secondary Breaking News Cards (2 columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryArticles.map((article, idx) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.08, ease: 'easeOut' }}
                  className="group rounded-xl overflow-hidden bg-slate-900/90 border border-slate-800 hover:-translate-y-1 transition-transform duration-200 ease-in-out flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="w-full text-left flex flex-col flex-1 cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ImageWithFallback
                        src={article.imageUrl}
                        alt={article.imageAlt ?? article.title}
                        fallbackTitle={article.category}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                          <span className="text-[#10B981] font-semibold">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.publishedAgo}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTimeMinutes} min de leitura</span>
                        </div>
                        <h3 className="font-display text-[22px] font-bold uppercase leading-[1.08] tracking-tight text-[#F8FAFC] text-balance mb-2 group-hover:text-[#10B981] transition-colors duration-200">
                          {article.title}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                          {article.subtitle}
                        </p>
                      </div>
                      <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                        <span>Por {article.author}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#F8FAFC] group-hover:text-[#10B981] transition-colors">
                          Ler mais <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Right Sidebar Column (4 Columns): Quick News + Betting/Quiz Widget */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            {/* Quick News Feed */}
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <h2 className="font-display text-[22px] font-bold uppercase tracking-tight text-[#F8FAFC]">
                    Minuto a Minuto
                  </h2>
                </div>
                <span className="text-xs font-medium text-slate-400 tabular-nums">
                  {filteredQuickNews.length} notas
                </span>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filtrar notícias rápidas"
                className="flex items-center gap-1 p-1 mt-4 bg-[#0F172A] rounded-lg border border-slate-800"
              >
                {(['Todas', 'Futebol', 'Modalidades'] as QuickFilter[]).map((tab) => {
                  const active = quickFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setQuickFilter(tab)}
                      className={`flex-1 min-h-[40px] px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#10B981] text-[#0F172A]'
                          : 'text-slate-300 hover:text-[#F8FAFC]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* List of Breaking Items */}
              <ul className="mt-4 divide-y divide-slate-800">
                {filteredQuickNews.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(item)}
                      className="w-full text-left py-3.5 group hover:bg-slate-800/30 -mx-2 px-2 rounded-lg transition-colors duration-200 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <span className="font-semibold text-[#10B981] tabular-nums">
                          {item.publishedAgo}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.readTimeMinutes} min</span>
                      </div>
                      <h3 className="text-sm font-semibold text-[#F8FAFC] leading-snug group-hover:text-[#10B981] transition-colors duration-200">
                        {item.title}
                      </h3>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar Interactive Widget: Match Prediction + Quiz Quick Jump */}
            <div className="rounded-xl bg-slate-900/75 backdrop-blur-md border border-slate-800 p-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <h2 className="font-display text-[22px] font-bold uppercase tracking-tight text-[#F8FAFC]">
                    Prognóstico Flash
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[#F59E0B]">
                  Cotas ao vivo
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs text-slate-400 mb-1">
                  {featuredPrediction.competition}
                </p>
                <p className="text-base font-bold text-[#F8FAFC]">
                  {featuredPrediction.homeTeam} vs {featuredPrediction.awayTeam}
                </p>
                <p className="text-xs text-slate-300 mt-1 mb-3 leading-relaxed">
                  Sugestão: <span className="text-[#10B981] font-medium">{featuredPrediction.analystTip}</span>
                </p>

                <div className="grid grid-cols-3 gap-2">
                  {featuredPrediction.options.map((opt) => {
                    const isSelected = betSelections.some(
                      (s) => s.matchId === featuredPrediction.id && s.optionId === opt.id
                    );
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onToggleBetOption(featuredPrediction, opt.id)}
                        className={`min-h-[44px] px-2 py-2 rounded-lg border text-center transition-colors duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#F59E0B] border-[#F59E0B] text-[#0F172A]'
                            : 'bg-[#0F172A] border-slate-700 text-[#F8FAFC] hover:border-[#F59E0B]'
                        }`}
                      >
                        <span className="block text-[11px] font-medium opacity-85">
                          {opt.shortLabel}
                        </span>
                        <span className="block text-sm font-bold tabular-nums">
                          {opt.odd.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-[#F8FAFC]">Quiz do Dia</p>
                    <p className="text-[11px] text-slate-400">5 perguntas · Desporto</p>
                  </div>
                </div>
                <a
                  href="#quiz"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#0F172A] border border-slate-700 hover:border-[#10B981] text-xs font-semibold text-[#F8FAFC] hover:text-[#10B981] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  Jogar Agora
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
