import { useEffect } from 'react';
import { Clock, X } from 'lucide-react';
import { ArticleItem } from '../types/sports';
import { ImageWithFallback } from './ImageWithFallback';

interface ArticleReaderModalProps {
  article: ArticleItem | null;
  onClose: () => void;
}

export function ArticleReaderModal({
  article,
  onClose,
}: ArticleReaderModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6 flex justify-center items-start"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-modal-title"
      onClick={onClose}
    >
      {/* Long-form Reading Surface in #F8FAFC with #0F172A text */}
      <article
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl my-4 sm:my-8 rounded-xl bg-[#F8FAFC] text-[#0F172A] shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-3.5 bg-[#F8FAFC]/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 truncate">
            <span className="font-bold text-[#047857]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{article.competition}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 shrink-0">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {article.readTimeMinutes} min
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar artigo"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-lg text-slate-700 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Article Content */}
        <div className="p-6 sm:p-10">
          <h2
            id="reader-modal-title"
            className="font-display text-[30px] sm:text-[42px] font-extrabold uppercase leading-[0.98] tracking-tight text-[#0F172A] text-balance mb-4"
          >
            {article.title}
          </h2>

          <p className="text-lg text-slate-700 leading-relaxed mb-5">
            {article.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 pb-6 border-b border-slate-200 mb-6">
            <span className="font-bold text-[#0F172A]">{article.author}</span>
            <span aria-hidden="true">·</span>
            <span>{article.authorRole}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAgo}</span>
          </div>

          {article.imageUrl && (
            <figure className="mb-8">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-200">
                <ImageWithFallback
                  src={article.imageUrl}
                  alt={article.imageAlt ?? article.title}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {article.imageCaption && (
                <figcaption className="mt-2.5 text-xs text-slate-600 italic">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="max-w-[65ch] mx-auto space-y-5 text-[16px] leading-[1.75] text-[#0F172A]">
            {article.paragraphs.map((p, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:font-display first-letter:text-5xl first-letter:font-extrabold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#047857]'
                    : ''
                }
              >
                {p}
              </p>
            ))}

            {article.pullQuote && (
              <blockquote className="my-8 py-4 border-y border-slate-300 text-lg font-medium italic text-slate-800">
                “{article.pullQuote}”
              </blockquote>
            )}
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F172A] text-[#F8FAFC] hover:bg-[#10B981] hover:text-[#0F172A] text-sm font-bold transition-colors duration-200 cursor-pointer"
            >
              Voltar ao portal
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
