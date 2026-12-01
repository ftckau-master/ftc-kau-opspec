import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Edit3,
  FileText,
  ListTree,
  BookMarked,
  X,
} from 'lucide-react';
import { DOCUMENTS_META, DOC_MAP } from '../data/documentsMeta';
import { ALL_SECTIONS, SECTIONS_BY_DOC, getEffectiveSection } from '../data/allData';
import { GLOSSARY_TERMS } from '../data/glossary';
import { DocId, EbookSection, GlossaryTerm, SectionOverride } from '../types/ebook';

interface ReaderViewProps {
  sectionId: string;
  history: string[];
  overrides: Record<string, SectionOverride>;
  highlightQuery?: string;
  onSelectSection: (sectionId: string) => void;
  onGoBackHistory: () => void;
  onReturnToToc: () => void;
  onOpenPdf: (docId: DocId, page?: number) => void;
  onOpenEditModal: (section: EbookSection) => void;
}

export const ReaderView: React.FC<ReaderViewProps> = ({
  sectionId,
  history,
  overrides,
  highlightQuery,
  onSelectSection,
  onGoBackHistory,
  onReturnToToc,
  onOpenPdf,
  onOpenEditModal,
}) => {
  const [expandedDocs, setExpandedDocs] = useState<Record<DocId, boolean>>({
    doc1: true,
    doc2: true,
    doc3: true,
    doc4: true,
  });
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null);

  const rawIndex = ALL_SECTIONS.findIndex((s) => s.id === sectionId);
  const currentIndex = rawIndex >= 0 ? rawIndex : 0;
  const baseSection = ALL_SECTIONS[currentIndex];
  const section = getEffectiveSection(baseSection, overrides);
  const doc = DOC_MAP[section.docId];
  const override = overrides[section.id];

  const prevSection = currentIndex > 0 ? ALL_SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex < ALL_SECTIONS.length - 1 ? ALL_SECTIONS[currentIndex + 1] : null;

  const upstreamLinks = section.links.filter((l) => l.direction === 'upstream');
  const lateralLinks = section.links.filter((l) => l.direction === 'lateral');
  const downstreamLinks = section.links.filter((l) => l.direction === 'downstream');

  // Sort glossary terms longest-first for inline term matching
  const sortedTerms = useMemo(
    () => [...GLOSSARY_TERMS].sort((a, b) => b.term.length - a.term.length),
    []
  );

  // Render interactive text with clickable glossary terms & optional search highlight
  const renderInteractiveText = (text: string) => {
    const termsRegexParts = sortedTerms.map((t) =>
      t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    const termPattern = new RegExp(`(${termsRegexParts.join('|')})`, 'g');
    const parts = text.split(termPattern);

    return parts.map((part, idx) => {
      const matchedTerm = sortedTerms.find((t) => t.term === part);
      if (matchedTerm) {
        return (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveTerm(matchedTerm)}
            title={`용어 해설 보기: ${matchedTerm.term}`}
            className="inline border-b border-dotted border-[#163A6B] text-[#163A6B] hover:bg-[#163A6B]/10 transition-colors cursor-pointer font-medium"
          >
            {part}
          </button>
        );
      }

      if (highlightQuery && highlightQuery.trim().length > 0) {
        const q = highlightQuery.trim();
        const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const qParts = part.split(new RegExp(`(${escaped})`, 'gi'));
        return (
          <React.Fragment key={idx}>
            {qParts.map((qp, qIdx) =>
              qp.toLowerCase() === q.toLowerCase() ? (
                <mark key={qIdx} className="bg-[#FEF08A] text-[#181A1F] px-0.5">
                  {qp}
                </mark>
              ) : (
                <React.Fragment key={qIdx}>{qp}</React.Fragment>
              )
            )}
          </React.Fragment>
        );
      }

      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const toggleDocGroup = (id: DocId) => {
    setExpandedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Tree Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-[#E6E1D6] lg:sticky lg:top-20 max-h-[calc(100vh-6rem)] flex flex-col">
          <div className="p-3.5 border-b border-[#E6E1D6] bg-[#FAF8F4] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onReturnToToc}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163A6B] hover:underline cursor-pointer"
            >
              <ListTree className="w-4 h-4" />
              <span>목록표로 돌아가기</span>
            </button>
            <span className="text-[11px] font-mono-num text-[#525866]">
              {currentIndex + 1} / {ALL_SECTIONS.length}
            </span>
          </div>

          <div className="overflow-y-auto p-2 space-y-1">
            {DOCUMENTS_META.map((d) => {
              const expanded = expandedDocs[d.id];
              const list = SECTIONS_BY_DOC[d.id];
              return (
                <div key={d.id} className="border-b border-[#F1EDE4] last:border-b-0 pb-1">
                  <button
                    type="button"
                    onClick={() => toggleDocGroup(d.id)}
                    className="w-full px-2.5 py-2 flex items-center justify-between text-left hover:bg-[#FAF8F4] cursor-pointer"
                  >
                    <div>
                      <span className="text-[11px] font-mono-num text-[#163A6B] font-semibold mr-1.5">
                        {d.numberLabel}
                      </span>
                      <span className="text-xs font-semibold text-[#181A1F]">{d.shortTitle}</span>
                    </div>
                    {expanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-[#525866]" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-[#525866]" />
                    )}
                  </button>

                  {expanded && (
                    <div className="pl-2 space-y-0.5 mt-0.5">
                      {list.map((item) => {
                        const isActive = item.id === section.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectSection(item.id)}
                            className={`w-full text-left px-2.5 py-1.5 text-xs transition-colors cursor-pointer block ${
                              isActive
                                ? 'bg-[#163A6B] text-white font-medium'
                                : 'text-[#525866] hover:bg-[#FAF8F4] hover:text-[#181A1F]'
                            }`}
                          >
                            <span
                              className={`font-mono-num mr-1.5 ${
                                isActive ? 'text-white/90' : 'text-[#163A6B]'
                              }`}
                            >
                              {item.code}
                            </span>
                            <span className="truncate">{item.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Reading Canvas */}
        <article className="lg:col-span-9 space-y-6">
          {/* Reader Utility Bar */}
          <div className="bg-white border border-[#E6E1D6] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#525866] min-w-0">
              {history.length > 1 && (
                <button
                  type="button"
                  onClick={onGoBackHistory}
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#D4CEC2] bg-[#FAF8F4] hover:border-[#163A6B] text-[#181A1F] font-medium mr-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>이전 경로</span>
                </button>
              )}
              <span className="font-mono-num text-[#163A6B] font-semibold">{doc.numberLabel}</span>
              <span className="text-[#9CA3AF]">/</span>
              <span className="truncate">{doc.shortTitle}</span>
              <span className="text-[#9CA3AF]">/</span>
              <span className="truncate">{section.chapter}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenPdf(section.docId, section.pdfPage)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D4CEC2] bg-[#FAF8F4] hover:border-[#163A6B] text-xs font-medium text-[#181A1F] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#163A6B]" />
                <span className="font-mono-num">원문 링크 p.{section.pdfPage}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenEditModal(section)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#163A6B] bg-white hover:bg-[#163A6B] text-[#163A6B] hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>조항 수정</span>
              </button>
            </div>
          </div>

          {/* Section Document Body */}
          <div className="bg-white border border-[#E6E1D6] p-6 sm:p-10">
            <header className="border-b border-[#E6E1D6] pb-6 mb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num text-[#525866] mb-2">
                <span className="text-[#163A6B] font-semibold">{section.code}</span>
                <span className="text-[#9CA3AF]">·</span>
                <span>{doc.fullTitle}</span>
                {override && (
                  <>
                    <span className="text-[#9CA3AF]">·</span>
                    <span className="text-[#9A3412] font-semibold">
                      수정됨 ({override.updatedBy} ·{' '}
                      {new Date(override.updatedAt).toLocaleString('ko-KR')})
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-semibold text-[#181A1F] leading-snug">
                {section.title}
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#374151] bg-[#FAF8F4] border-y border-[#E6E1D6] py-3.5 px-4 leading-relaxed">
                {renderInteractiveText(section.summary)}
              </p>
            </header>

            {/* Body Paragraphs */}
            <div className="max-w-3xl space-y-4 text-[15px] text-[#181A1F] leading-[1.85]">
              {section.content.map((para, i) => (
                <p key={i}>{renderInteractiveText(para)}</p>
              ))}
            </div>

            {/* Inline Glossary Quick Popover Card */}
            {activeTerm && (
              <div className="mt-6 border border-[#163A6B] bg-[#FAF8F4] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono-num uppercase text-[#163A6B] font-semibold">
                      용어 해설 · {activeTerm.category}
                    </div>
                    <h3 className="text-lg font-semibold text-[#181A1F] mt-0.5">
                      {activeTerm.term}
                      {activeTerm.english && (
                        <span className="text-sm font-normal text-[#525866] ml-2">
                          ({activeTerm.english})
                        </span>
                      )}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTerm(null)}
                    className="p-1 text-[#525866] hover:text-[#181A1F] cursor-pointer"
                    aria-label="용어 해설 닫기"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-[#374151] mt-2 leading-relaxed">
                  {activeTerm.definition}
                </p>
                <div className="mt-3 pt-3 border-t border-[#E6E1D6] flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#525866] mr-1">관련 조항 바로가기:</span>
                  {activeTerm.relatedSectionIds.map((relId) => {
                    const target = ALL_SECTIONS.find((s) => s.id === relId);
                    if (!target) return null;
                    return (
                      <button
                        key={relId}
                        type="button"
                        onClick={() => {
                          setActiveTerm(null);
                          onSelectSection(relId);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#D4CEC2] hover:border-[#163A6B] text-xs text-[#163A6B] font-medium cursor-pointer"
                      >
                        <span className="font-mono-num">{target.code}</span>
                        <span>{target.title}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Structured Data Tables */}
            {section.tables && section.tables.length > 0 && (
              <div className="mt-8 space-y-6">
                {section.tables.map((tbl, tIdx) => (
                  <div key={tIdx} className="border border-[#E6E1D6]">
                    {tbl.caption && (
                      <div className="px-4 py-2.5 bg-[#FAF8F4] border-b border-[#E6E1D6] text-xs font-semibold text-[#181A1F]">
                        {tbl.caption}
                      </div>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-[#E6E1D6] bg-[#F4F1EA] text-[#525866]">
                            {tbl.headers.map((h, hIdx) => (
                              <th key={hIdx} className="py-2.5 px-3.5 font-semibold whitespace-nowrap">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6E1D6] tabular-nums">
                          {tbl.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#FAF8F4]/70">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="py-2.5 px-3.5 text-[#181A1F] align-top">
                                  {renderInteractiveText(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Helpful note about clickable glossary terms */}
            <div className="mt-8 pt-4 border-t border-[#E6E1D6] flex items-center gap-2 text-xs text-[#525866]">
              <BookMarked className="w-3.5 h-3.5 text-[#163A6B]" />
              <span>
                본문 중 점선 밑줄로 표시된 항공·규정 용어를 누르면 정의와 관련 조항 링크가 열립니다.
              </span>
            </div>
          </div>

          {/* Organic Hyperlink Cross-Reference Network */}
          <section className="bg-white border border-[#E6E1D6] p-6">
            <h2 className="text-base font-semibold text-[#181A1F] border-b border-[#E6E1D6] pb-3 mb-4">
              유기적 연계 문서 및 관련 조항 이동
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Upstream */}
              <div className="border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <div className="text-[11px] font-mono-num uppercase text-[#525866] mb-2">
                  상위 법적 근거 (Upstream)
                </div>
                {upstreamLinks.length === 0 ? (
                  <p className="text-xs text-[#9CA3AF]">최상위 문서 조항입니다.</p>
                ) : (
                  <div className="space-y-2">
                    {upstreamLinks.map((lnk) => {
                      const target = ALL_SECTIONS.find((s) => s.id === lnk.targetSectionId);
                      return (
                        <button
                          key={lnk.targetSectionId + lnk.label}
                          type="button"
                          onClick={() => onSelectSection(lnk.targetSectionId)}
                          className="w-full text-left p-2.5 bg-white border border-[#D4CEC2] hover:border-[#163A6B] transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#163A6B]">
                            <span>{lnk.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </div>
                          {target && (
                            <div className="text-[11px] text-[#525866] mt-0.5">
                              {DOC_MAP[target.docId].shortTitle}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Lateral */}
              <div className="border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <div className="text-[11px] font-mono-num uppercase text-[#525866] mb-2">
                  동일 위계 · 관련 조항 (Lateral)
                </div>
                {lateralLinks.length === 0 ? (
                  <p className="text-xs text-[#9CA3AF]">연결된 동위 조항이 없습니다.</p>
                ) : (
                  <div className="space-y-2">
                    {lateralLinks.map((lnk) => {
                      const target = ALL_SECTIONS.find((s) => s.id === lnk.targetSectionId);
                      return (
                        <button
                          key={lnk.targetSectionId + lnk.label}
                          type="button"
                          onClick={() => onSelectSection(lnk.targetSectionId)}
                          className="w-full text-left p-2.5 bg-white border border-[#D4CEC2] hover:border-[#163A6B] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#181A1F] hover:text-[#163A6B]">
                            <span>{lnk.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </div>
                          {target && (
                            <div className="text-[11px] text-[#525866] mt-0.5">
                              {DOC_MAP[target.docId].shortTitle}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Downstream */}
              <div className="border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <div className="text-[11px] font-mono-num uppercase text-[#525866] mb-2">
                  하위 시행 · 부록 실라버스 (Downstream)
                </div>
                {downstreamLinks.length === 0 ? (
                  <p className="text-xs text-[#9CA3AF]">최하위 실행 실라버스 조항입니다.</p>
                ) : (
                  <div className="space-y-2">
                    {downstreamLinks.map((lnk) => {
                      const target = ALL_SECTIONS.find((s) => s.id === lnk.targetSectionId);
                      return (
                        <button
                          key={lnk.targetSectionId + lnk.label}
                          type="button"
                          onClick={() => onSelectSection(lnk.targetSectionId)}
                          className="w-full text-left p-2.5 bg-white border border-[#D4CEC2] hover:border-[#9A3412] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#9A3412]">
                            <span>{lnk.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </div>
                          {target && (
                            <div className="text-[11px] text-[#525866] mt-0.5">
                              {DOC_MAP[target.docId].shortTitle}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Bottom Chapter Navigation Bar */}
          <nav
            aria-label="조항 이동"
            className="bg-white border border-[#E6E1D6] p-4 flex flex-wrap items-center justify-between gap-3"
          >
            {prevSection ? (
              <button
                type="button"
                onClick={() => onSelectSection(prevSection.id)}
                className="inline-flex items-center gap-2 text-left text-xs sm:text-sm text-[#181A1F] hover:text-[#163A6B] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <div>
                  <div className="text-[11px] font-mono-num text-[#525866]">
                    이전 · {prevSection.code}
                  </div>
                  <div className="font-medium line-clamp-1">{prevSection.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={onReturnToToc}
              className="px-4 py-2 border border-[#D4CEC2] bg-[#FAF8F4] hover:border-[#163A6B] text-xs font-semibold text-[#163A6B] cursor-pointer"
            >
              목록표로 돌아가기
            </button>

            {nextSection ? (
              <button
                type="button"
                onClick={() => onSelectSection(nextSection.id)}
                className="inline-flex items-center gap-2 text-right text-xs sm:text-sm text-[#181A1F] hover:text-[#163A6B] cursor-pointer"
              >
                <div>
                  <div className="text-[11px] font-mono-num text-[#525866]">
                    다음 · {nextSection.code}
                  </div>
                  <div className="font-medium line-clamp-1">{nextSection.title}</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <div />
            )}
          </nav>
        </article>
      </div>
    </div>
  );
};
