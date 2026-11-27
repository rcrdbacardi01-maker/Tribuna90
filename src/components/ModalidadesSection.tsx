import { useState } from 'react';
import { ArrowUpRight, Calendar, Compass, Layers, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { ArticleItem, ModalityDetail, ModalityGroup } from '../types/sports';
import { ImageWithFallback } from './ImageWithFallback';

interface ModalidadesSectionProps {
  modalities: ModalityDetail[];
  selectedModalityId: string;
  onSelectModality: (id: string) => void;
  onOpenArticle: (article: ArticleItem) => void;
}

type GroupFilter = 'Todas' | ModalityGroup;

const GROUP_TABS: GroupFilter[] = [
  'Todas',
  'Coletivas',
  'Individuais',
  'Motor e Mar',
];

export function ModalidadesSection({
  modalities,
  selectedModalityId,
  onSelectModality,
  onOpenArticle,
}: ModalidadesSectionProps) {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('Todas');

  const visibleModalities = modalities.filter((m) =>
    groupFilter === 'Todas' ? true : m.group === groupFilter
  );

  const activeModality =
    modalities.find((m) => m.id === selectedModalityId) ?? modalities[0];

  const handleGroupChange = (group: GroupFilter) => {
    setGroupFilter(group);
    const matching = modalities.filter((m) =>
      group === 'Todas' ? true : m.group === group
    );
    if (
      matching.length > 0 &&
      !matching.some((m) => m.id === selectedModalityId)
    ) {
      onSelectModality(matching[0].id);
    }
  };

  return (
    <section
      id="modalidades"
      aria-labelledby="heading-modalidades"
      className="py-16 bg-[#0F172A] border-t border-slate-800/80 text-[#F8FAFC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header + Sub-category Group Filter */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-800 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-1">
              Explorar por subcategoria desportiva
            </p>
            <h2
              id="heading-modalidades"
              className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-none tracking-tight text-[#F8FAFC]"
            >
              Modalidades
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar modalidades por grupo"
            className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800 overflow-x-auto max-w-full"
          >
            {GROUP_TABS.map((tab) => {
              const active = groupFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleGroupChange(tab)}
                  className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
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
        </div>

        {/* Sub-category Selector: Wide Variety of Modalities */}
        <div
          role="tablist"
          aria-label="Subcategorias de modalidades"
          className="flex md:flex-wrap items-center gap-2.5 pb-6 overflow-x-auto scrollbar-thin"
        >
          {visibleModalities.map((mod) => {
            const isActive = mod.id === activeModality.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectModality(mod.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#F59E0B] border-[#F59E0B] text-[#0F172A] font-bold'
                    : 'bg-slate-900/90 border-slate-800 text-slate-200 hover:border-[#10B981] hover:text-[#F8FAFC]'
                }`}
              >
                {mod.name}
              </button>
            );
          })}
        </div>

        {/* Active Modality Detail Showcase (12-Column Asymmetric Grid) */}
        <motion.div
          key={activeModality.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left: Modality Spotlight & Key Numbers (7 cols) */}
          <div className="lg:col-span-7 rounded-xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3">
                <span className="font-bold text-[#10B981]">
                  {activeModality.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeModality.group}</span>
                <span aria-hidden="true">·</span>
                <span>{activeModality.mainCompetition}</span>
              </div>

              <h3 className="font-display text-[28px] sm:text-[34px] font-extrabold uppercase leading-[1.04] tracking-tight text-[#F8FAFC] text-balance mb-3">
                {activeModality.headline}
              </h3>

              <p className="text-base text-slate-300 leading-relaxed mb-6">
                {activeModality.summary}
              </p>

              {/* 3 Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-800">
                {activeModality.highlights.map((hl) => (
                  <div
                    key={hl.label}
                    className="rounded-lg bg-[#0F172A] border border-slate-800 p-3.5"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      {hl.label}
                    </span>
                    <span className="block text-sm font-bold text-[#F8FAFC] tabular-nums">
                      {hl.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2 text-slate-300">
                <Trophy className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-slate-400">Referência atual</span>
                  <span className="font-semibold text-[#F8FAFC]">
                    {activeModality.currentLeader}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2 text-slate-300">
                <Calendar className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-slate-400">Próximo momento</span>
                  <span className="font-semibold text-[#F8FAFC]">
                    {activeModality.nextEvent}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Modality Featured Story Card (5 cols) */}
          <article className="lg:col-span-5 group rounded-xl overflow-hidden bg-slate-900/90 border border-slate-800 hover:-translate-y-1 transition-transform duration-200 ease-in-out flex flex-col">
            <button
              type="button"
              onClick={() => onOpenArticle(activeModality.article)}
              className="w-full text-left flex flex-col flex-1 cursor-pointer"
            >
              {activeModality.article.imageUrl ? (
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ImageWithFallback
                    src={activeModality.article.imageUrl}
                    alt={
                      activeModality.article.imageAlt ??
                      activeModality.article.title
                    }
                    fallbackTitle={activeModality.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div className="aspect-[16/10] w-full bg-gradient-to-br from-slate-800 via-slate-900 to-[#0F172A] p-6 flex flex-col justify-between border-b border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#10B981]">
                      <Compass className="w-4 h-4" aria-hidden="true" />
                      {activeModality.name}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      {activeModality.group}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-widest text-[#F59E0B] font-bold mb-1">
                      Último registo
                    </span>
                    <p className="font-display text-2xl font-extrabold uppercase text-[#F8FAFC] tabular-nums">
                      {activeModality.recentScore}
                    </p>
                  </div>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                    <span className="font-semibold text-[#10B981]">
                      {activeModality.article.competition}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeModality.article.readTimeMinutes} min de leitura
                    </span>
                  </div>

                  <h4 className="font-display text-[22px] font-bold uppercase leading-[1.08] text-[#F8FAFC] group-hover:text-[#10B981] transition-colors mb-2">
                    {activeModality.article.title}
                  </h4>

                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {activeModality.article.subtitle}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    Por {activeModality.article.author}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#F59E0B] group-hover:underline">
                    <span>Ler análise</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
