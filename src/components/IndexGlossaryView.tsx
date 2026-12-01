import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, BookMarked, Hash } from 'lucide-react';
import { INDEX_ENTRIES } from '../data/indexEntries';
import { GLOSSARY_TERMS } from '../data/glossary';
import { SECTIONS_BY_ID } from '../data/allData';
import { DOC_MAP } from '../data/documentsMeta';

interface IndexGlossaryViewProps {
  onSelectSection: (sectionId: string) => void;
}

export const IndexGlossaryView: React.FC<IndexGlossaryViewProps> = ({ onSelectSection }) => {
  const [subTab, setSubTab] = useState<'index' | 'glossary'>('index');
  const [query, setQuery] = useState('');
  const [indexCat, setIndexCat] = useState<string>('전체');
  const [consonant, setConsonant] = useState<string>('전체');
  const [glossaryCat, setGlossaryCat] = useState<string>('전체');

  const indexCategories = ['전체', '교육과정', '항공기·시설·장비', '교관·평가·품질', '학사·안전·행정'];
  const consonants = ['전체', 'ㄱ', 'ㄷ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const glossaryCategories = ['전체', '조직·자격', '교육·평가', '비행·운항', '규정·시스템'];

  const filteredIndex = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDEX_ENTRIES.filter((entry) => {
      if (indexCat !== '전체' && entry.category !== indexCat) return false;
      if (consonant !== '전체' && entry.initialConsonant !== consonant) return false;
      if (q) {
        return (
          entry.title.toLowerCase().includes(q) ||
          entry.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, indexCat, consonant]);

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((term) => {
      if (glossaryCat !== '전체' && term.category !== glossaryCat) return false;
      if (q) {
        return (
          term.term.toLowerCase().includes(q) ||
          (term.english && term.english.toLowerCase().includes(q)) ||
          term.definition.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, glossaryCat]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <section className="bg-white border border-[#E6E1D6] p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E1D6] pb-5">
          <div>
            <h1 className="text-2xl font-semibold text-[#181A1F]">
              주제별 인덱스 및 항공·규정 용어집
            </h1>
            <p className="text-sm text-[#525866] mt-1">
              핵심 주제어와 전문 용어를 클릭하면 문서 1~4에 흩어져 있는 모든 관련 조항으로 바로 이동할 수 있습니다.
            </p>
          </div>

          <div className="flex border border-[#D4CEC2] bg-[#FAF8F4] shrink-0">
            <button
              type="button"
              onClick={() => setSubTab('index')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium cursor-pointer ${
                subTab === 'index' ? 'bg-[#163A6B] text-white' : 'text-[#525866] hover:text-[#181A1F]'
              }`}
            >
              <Hash className="w-4 h-4" />
              <span>주제별 인덱스 ({INDEX_ENTRIES.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('glossary')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium cursor-pointer ${
                subTab === 'glossary' ? 'bg-[#163A6B] text-white' : 'text-[#525866] hover:text-[#181A1F]'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              <span>용어집 ({GLOSSARY_TERMS.length})</span>
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 space-y-3">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#525866] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                subTab === 'index'
                  ? '인덱스 키워드 검색 (예: DA-42NG, 단독비행, FTD)...'
                  : '용어 또는 영문명 검색 (예: 책임관리자, HOBBS, IPQC)...'
              }
              className="w-full pl-9 pr-4 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
            />
          </div>

          {subTab === 'index' ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1">
                {indexCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setIndexCat(cat)}
                    className={`px-3 py-1.5 text-xs border cursor-pointer ${
                      indexCat === cat
                        ? 'bg-[#181A1F] text-white border-[#181A1F]'
                        : 'bg-[#FAF8F4] text-[#525866] border-[#E6E1D6] hover:text-[#181A1F]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1">
                {consonants.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setConsonant(c)}
                    className={`px-2.5 py-1 text-xs font-mono-num border cursor-pointer ${
                      consonant === c
                        ? 'bg-[#163A6B] text-white border-[#163A6B]'
                        : 'bg-white text-[#525866] border-[#E6E1D6] hover:text-[#181A1F]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-1">
              {glossaryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGlossaryCat(cat)}
                  className={`px-3 py-1.5 text-xs border cursor-pointer ${
                    glossaryCat === cat
                      ? 'bg-[#181A1F] text-white border-[#181A1F]'
                      : 'bg-[#FAF8F4] text-[#525866] border-[#E6E1D6] hover:text-[#181A1F]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Content Listing */}
      {subTab === 'index' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredIndex.map((entry) => (
            <div key={entry.id} className="bg-white border border-[#E6E1D6] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-[#525866] mb-1.5">
                  <span className="font-medium text-[#163A6B]">{entry.category}</span>
                  <span className="font-mono-num">색인 · {entry.initialConsonant}</span>
                </div>
                <h2 className="text-base font-semibold text-[#181A1F]">{entry.title}</h2>
                <p className="text-xs text-[#525866] mt-1.5 leading-relaxed">{entry.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E6E1D6] flex flex-wrap gap-1.5">
                {entry.sectionIds.map((sid) => {
                  const sec = SECTIONS_BY_ID[sid];
                  if (!sec) return null;
                  const doc = DOC_MAP[sec.docId];
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onSelectSection(sid)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs border border-[#D4CEC2] bg-[#FAF8F4] hover:border-[#163A6B] hover:text-[#163A6B] text-[#181A1F] cursor-pointer"
                    >
                      <span className="font-mono-num text-[#163A6B] font-semibold">
                        {doc.numberLabel} {sec.code}
                      </span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#E6E1D6] divide-y divide-[#E6E1D6]">
          {filteredGlossary.map((term) => (
            <div key={term.id} className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs text-[#163A6B] font-medium mr-2">{term.category}</span>
                  <h2 className="inline text-lg font-semibold text-[#181A1F]">{term.term}</h2>
                  {term.english && (
                    <span className="text-xs text-[#525866] ml-2 font-mono-num">
                      {term.english}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#374151] mt-2 leading-relaxed">{term.definition}</p>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-[#525866] mr-1">연계 조항:</span>
                {term.relatedSectionIds.map((sid) => {
                  const sec = SECTIONS_BY_ID[sid];
                  if (!sec) return null;
                  const doc = DOC_MAP[sec.docId];
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onSelectSection(sid)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs border border-[#D4CEC2] bg-[#FAF8F4] hover:border-[#163A6B] hover:text-[#163A6B] text-[#181A1F] cursor-pointer"
                    >
                      <span className="font-mono-num font-semibold text-[#163A6B]">
                        {doc.numberLabel} {sec.code}
                      </span>
                      <span>{sec.title}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
