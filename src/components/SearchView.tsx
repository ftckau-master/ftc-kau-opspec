import React, { useMemo, useState } from 'react';
import { Search, ArrowRight, FileText, BookMarked } from 'lucide-react';
import { ALL_SECTIONS, getEffectiveSection } from '../data/allData';
import { DOC_MAP } from '../data/documentsMeta';
import { GLOSSARY_TERMS } from '../data/glossary';
import { OFFICIAL_REVISIONS } from '../data/officialRevisions';
import { DocId, SectionOverride } from '../types/ebook';

interface SearchViewProps {
  overrides: Record<string, SectionOverride>;
  onSelectSection: (sectionId: string, highlightQuery?: string) => void;
}

type SearchScope = 'all' | DocId;

export const SearchView: React.FC<SearchViewProps> = ({ overrides, onSelectSection }) => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('all');

  const quickQueries = [
    'DA-42NG',
    '단독비행',
    '실기시험관',
    '230시간',
    'ATIMS',
    'FTD',
    '야간비행',
    '10년',
    'HOBBS',
    '재시험',
  ];

  const sectionResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return ALL_SECTIONS.map((base) => getEffectiveSection(base, overrides))
      .filter((sec) => {
        if (scope !== 'all' && sec.docId !== scope) return false;
        const tableText = (sec.tables || [])
          .flatMap((t) => [t.caption || '', ...t.headers, ...t.rows.flat()])
          .join(' ');
        const haystack = [
          sec.code,
          sec.chapter,
          sec.title,
          sec.summary,
          ...sec.content,
          ...sec.keywords,
          tableText,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .map((sec) => {
        const tableText = (sec.tables || [])
          .flatMap((t) => t.rows.map((r) => r.join(' · ')))
          .join(' / ');
        const allText = [sec.summary, ...sec.content, tableText].join(' ');
        const idx = allText.toLowerCase().indexOf(q);
        const start = Math.max(0, idx - 45);
        const snippet =
          idx >= 0
            ? (start > 0 ? '...' : '') +
              allText.slice(start, start + 150) +
              (start + 150 < allText.length ? '...' : '')
            : sec.summary;
        return { section: sec, snippet };
      });
  }, [query, scope, overrides]);

  const glossaryMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || scope !== 'all') return [];
    return GLOSSARY_TERMS.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        (t.english && t.english.toLowerCase().includes(q)) ||
        t.definition.toLowerCase().includes(q)
    );
  }, [query, scope]);

  const revisionMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return OFFICIAL_REVISIONS.filter(
      (r) =>
        (scope === 'all' || r.docId === scope) &&
        `${r.revNo} ${r.summary} ${r.beforeSummary} ${r.afterSummary}`
          .toLowerCase()
          .includes(q)
    );
  }, [query, scope]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <section className="bg-white border border-[#E6E1D6] p-6 sm:p-8">
        <h1 className="text-2xl font-semibold text-[#181A1F]">4대 규정 통합 검색</h1>
        <p className="text-sm text-[#525866] mt-1">
          지정서 · 훈련운영기준 · 교육규정 · 부록(1~6) 본문, 표 데이터, 용어집 및 개정내역을 한 번에 검색하여 해당 위치로 즉시 이동합니다.
        </p>

        <div className="mt-5 relative">
          <Search className="w-5 h-5 text-[#525866] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="검색어를 입력하세요 (예: DA-42NG, HL1133, 2차 재시험, 제52조의1, FTD, HOBBS...)"
            autoFocus
            className="w-full pl-12 pr-4 py-3.5 text-base border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: '전체 범위' },
                { id: 'doc1', label: '1. 지정서' },
                { id: 'doc2', label: '2. 훈련운영기준' },
                { id: 'doc3', label: '3. 교육규정' },
                { id: 'doc4', label: '4. 부록' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id)}
                className={`px-3 py-1.5 text-xs border cursor-pointer ${
                  scope === s.id
                    ? 'bg-[#163A6B] text-white border-[#163A6B]'
                    : 'bg-[#FAF8F4] text-[#525866] border-[#E6E1D6] hover:text-[#181A1F]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[#525866]">추천 키워드:</span>
            {quickQueries.map((qq) => (
              <button
                key={qq}
                type="button"
                onClick={() => setQuery(qq)}
                className="px-2 py-1 border border-[#E6E1D6] bg-[#FAF8F4] hover:border-[#163A6B] text-[#181A1F] cursor-pointer"
              >
                {qq}
              </button>
            ))}
          </div>
        </div>
      </section>

      {!query.trim() ? (
        <div className="bg-white border border-[#E6E1D6] p-10 text-center text-sm text-[#525866]">
          검색어를 입력하거나 위의 추천 키워드를 선택하면 일치하는 조항, 표, 용어 및 개정 이력이 표시됩니다.
        </div>
      ) : (
        <div className="space-y-6">
          {/* Glossary Matches */}
          {glossaryMatches.length > 0 && (
            <section className="bg-white border border-[#E6E1D6] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#181A1F] border-b border-[#E6E1D6] pb-3 mb-4">
                <BookMarked className="w-4 h-4 text-[#163A6B]" />
                <span>용어집 검색 결과 ({glossaryMatches.length})</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {glossaryMatches.map((t) => (
                  <div key={t.id} className="border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                    <div className="font-semibold text-sm text-[#181A1F]">
                      {t.term}
                      {t.english && (
                        <span className="text-xs font-normal text-[#525866] ml-1.5">
                          ({t.english})
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#374151] mt-1.5 leading-relaxed">{t.definition}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {t.relatedSectionIds.map((sid) => (
                        <button
                          key={sid}
                          type="button"
                          onClick={() => onSelectSection(sid, query)}
                          className="px-2 py-1 text-[11px] bg-white border border-[#D4CEC2] hover:border-[#163A6B] text-[#163A6B] cursor-pointer"
                        >
                          관련 조항 이동 →
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section Matches */}
          <section className="bg-white border border-[#E6E1D6]">
            <div className="px-6 py-4 bg-[#FAF8F4] border-b border-[#E6E1D6] flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#181A1F]">
                <FileText className="w-4 h-4 text-[#163A6B]" />
                <span>조항 · 표 본문 검색 결과 ({sectionResults.length})</span>
              </div>
            </div>

            {sectionResults.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#525866]">
                일치하는 조항 본문이 없습니다. 다른 키워드로 검색해 보세요.
              </div>
            ) : (
              <div className="divide-y divide-[#E6E1D6]">
                {sectionResults.map(({ section, snippet }) => {
                  const doc = DOC_MAP[section.docId];
                  return (
                    <div key={section.id} className="p-5 sm:p-6 hover:bg-[#FAF8F4]/70 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866]">
                            <span className="font-semibold text-[#163A6B]">
                              {doc.numberLabel} · {doc.shortTitle}
                            </span>
                            <span className="text-[#9CA3AF]">/</span>
                            <span className="font-mono-num font-semibold text-[#181A1F]">
                              {section.code}
                            </span>
                            <span className="text-[#9CA3AF]">·</span>
                            <span>{section.chapter}</span>
                          </div>
                          <h2 className="text-base sm:text-lg font-semibold text-[#181A1F] mt-1">
                            {section.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-[#525866] mt-1.5 leading-relaxed">
                            {snippet}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectSection(section.id, query)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#163A6B] hover:bg-[#102C52] text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>본문 이동</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Official Revision Matches */}
          {revisionMatches.length > 0 && (
            <section className="bg-white border border-[#E6E1D6] p-6">
              <h3 className="text-sm font-semibold text-[#181A1F] border-b border-[#E6E1D6] pb-3 mb-3">
                개정기록부 일치 내역 ({revisionMatches.length})
              </h3>
              <div className="space-y-3">
                {revisionMatches.map((rev) => (
                  <div key={rev.id} className="p-3.5 bg-[#FAF8F4] border border-[#E6E1D6] text-xs">
                    <div className="font-semibold text-[#163A6B]">
                      {rev.docLabel} · {rev.revNo} ({rev.date})
                    </div>
                    <div className="text-[#181A1F] mt-1">{rev.summary}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
