import { ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { ArticleItem } from '../types/sports';
import { ImageWithFallback } from './ImageWithFallback';

interface FeaturedReportsSectionProps {
  reports: ArticleItem[];
  onOpenArticle: (article: ArticleItem) => void;
}

export function FeaturedReportsSection({
  reports,
  onOpenArticle,
}: FeaturedReportsSectionProps) {
  return (
    <section
      id="reportagens"
      aria-labelledby="heading-reportagens"
      className="bg-[#F8FAFC] text-[#0F172A] py-16 border-y border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#047857] mb-1">
              Jornalismo de fundo e análise tática
            </p>
            <h2
              id="heading-reportagens"
              className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-none tracking-tight text-[#0F172A]"
            >
              Reportagens em Destaque
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Leitura longa em formato editorial limpo, com dados de campo, entrevistas e investigação desportiva.
          </p>
        </div>

        {/* 12-Column Editorial Report Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {reports.map((report, index) => (
            <motion.article
              key={report.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: index * 0.1, ease: 'easeOut' }}
              className="lg:col-span-6 group rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:-translate-y-1 transition-transform duration-200 ease-in-out flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(report)}
                className="w-full text-left flex flex-col flex-1 cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={report.imageUrl}
                    alt={report.imageAlt ?? report.title}
                    fallbackTitle={report.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 mb-3">
                      <span className="font-semibold text-[#047857]">
                        {report.publishedAgo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{report.competition}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                        {report.readTimeMinutes} min de leitura
                      </span>
                    </div>

                    <h3 className="font-display text-[26px] sm:text-[32px] font-extrabold uppercase leading-[1.03] tracking-tight text-[#0F172A] text-balance mb-3 group-hover:text-[#047857] transition-colors duration-200">
                      {report.title}
                    </h3>

                    <p className="text-base text-slate-700 leading-relaxed mb-5">
                      {report.subtitle}
                    </p>

                    {report.pullQuote && (
                      <blockquote className="py-3 border-y border-slate-200 text-sm italic text-slate-700 mb-5">
                        “{report.pullQuote}”
                      </blockquote>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                    <div className="text-xs text-slate-600">
                      <span className="font-semibold text-[#0F172A]">{report.author}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{report.authorRole}</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#0F172A] text-[#F8FAFC] group-hover:bg-[#10B981] group-hover:text-[#0F172A] text-xs font-bold transition-colors duration-200 whitespace-nowrap shrink-0">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ler reportagem</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
