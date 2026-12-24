import React from 'react';
import { BookOpen, Layers, Play } from 'lucide-react';
import type { SearchResultItem } from '../../utils';

interface SearchResultsListProps {
  results: SearchResultItem[];
  query: string;
  onSelect: (item: SearchResultItem) => void;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderHighlightedTitle(text: string, query: string): React.ReactNode {
  const terms = query
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  if (terms.length === 0) return text;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, idx) =>
    terms.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
      <span key={idx} className="text-[#dfba46] font-semibold">
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

const RESULT_TYPE_META: Record<
  SearchResultItem['type'],
  { label: string; icon: typeof Play }
> = {
  lesson: { label: 'Aula', icon: Play },
  module: { label: 'Módulo', icon: Layers },
  course: { label: 'Curso', icon: BookOpen },
};

export const SearchResultsList: React.FC<SearchResultsListProps> = ({
  results,
  query,
  onSelect,
}) => {
  if (results.length === 0) {
    return (
      <div className="px-4 py-6 text-center text-xs text-[#c8cdd6]">
        Nenhum curso, módulo ou aula encontrado para{' '}
        <span className="text-white font-medium">&ldquo;{query}&rdquo;</span>.
      </div>
    );
  }

  return (
    <div className="divide-y divide-[#252933]">
      {results.map((item) => {
        const typeInfo = RESULT_TYPE_META[item.type];
        const Icon = typeInfo.icon;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            className="w-full text-left px-3.5 py-3 flex items-start gap-3 hover:bg-[#252933] transition-colors cursor-pointer"
          >
            <span className="mt-0.5 w-6 h-6 rounded-[3px] bg-[#0a0a0c] border border-[#333846] flex items-center justify-center shrink-0">
              <Icon className="w-3 h-3 text-[#c9a227]" />
            </span>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="text-[13px] font-medium text-[#f4f4f1] leading-snug line-clamp-2">
                {renderHighlightedTitle(item.title, query)}
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-[#c8cdd6] min-w-0">
                <span className="text-[#dfba46] shrink-0">{typeInfo.label}</span>
                <span aria-hidden="true" className="text-[#6d7688] shrink-0">
                  ·
                </span>
                <span className="truncate">{item.location}</span>
              </div>

              <div className="text-[11px] text-[#98a1b2] tabular-nums">
                {item.meta}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
