import React, { useState } from 'react';
import { ArrowRight, ArrowDownRight, BookOpen, Layers, FileText } from 'lucide-react';
import { DOCUMENTS_META } from '../data/documentsMeta';
import { SECTIONS_BY_DOC } from '../data/allData';
import { DocId, SectionOverride } from '../types/ebook';

interface TocViewProps {
  onSelectSection: (sectionId: string) => void;
  onOpenPdf: (docId: DocId, page?: number) => void;
  overrides: Record<string, SectionOverride>;
}

type TocTab = 'all' | DocId | 'matrix';

const COURSE_MATRIX = [
  {
    course: '자가용 조종사과정 (PPL)',
    doc1Id: 'doc1-cert-courses',
    doc1Label: '지정서 #1',
    doc2Id: 'doc2-b001',
    doc2Label: 'B001.b (180/35h)',
    doc3Id: 'doc3-ch10-50-jeju',
    doc3Label: '제50조 · 별지3',
    doc4Id: 'doc4-app1-1',
    doc4Label: '부록 1 (180h / 67h)',
  },
  {
    course: '계기비행증명과정 (IR)',
    doc1Id: 'doc1-cert-courses',
    doc1Label: '지정서 #3',
    doc2Id: 'doc2-b001',
    doc2Label: 'B001.c (70/40h)',
    doc3Id: 'doc3-ch10-50-jeju',
    doc3Label: '제50조 (제주·울진)',
    doc4Id: 'doc4-app2-1',
    doc4Label: '부록 2 (70h / 55h)',
  },
  {
    course: '사업용 조종사과정 (CPL)',
    doc1Id: 'doc1-cert-courses',
    doc1Label: '지정서 #2',
    doc2Id: 'doc2-b001',
    doc2Label: 'B001.d (510/150h)',
    doc3Id: 'doc3-ch10-50-uljin',
    doc3Label: '제50조 나.2) 울진',
    doc4Id: 'doc4-app3-1',
    doc4Label: '부록 3 (300h / 218h)',
  },
  {
    course: '등급한정 추가과정 (DA-42NG)',
    doc1Id: 'doc1-cert-courses',
    doc1Label: '지정서 #5',
    doc2Id: 'doc2-b001',
    doc2Label: 'B001.e (20/10h)',
    doc3Id: 'doc3-ch10-50-uljin',
    doc3Label: '제50조 나.4) 울진',
    doc4Id: 'doc4-app4-1',
    doc4Label: '부록 4 (32h / 10h+3h)',
  },
  {
    course: '조종교육증명과정 (CFI)',
    doc1Id: 'doc1-cert-courses',
    doc1Label: '지정서 #4',
    doc2Id: 'doc2-b001',
    doc2Label: 'B001.f (135/15h · 230h)',
    doc3Id: 'doc3-ch10-50-jeju',
    doc3Label: '제50조 (141/25h)',
    doc4Id: 'doc4-app5-1',
    doc4Label: '부록 5 (141h / 20.5h+8h)',
  },
  {
    course: '신입 비행교관 임용과정',
    doc1Id: 'doc1-cert-overview',
    doc1Label: '지정서 조건 준수',
    doc2Id: 'doc2-a013',
    doc2Label: 'A013 교관·연1회평가',
    doc3Id: 'doc3-ch2-10',
    doc3Label: '제9조·제10조 임용교육',
    doc4Id: 'doc4-app6-1',
    doc4Label: '부록 6 (단발22h / 다발24h)',
  },
];

export const TocView: React.FC<TocViewProps> = ({
  onSelectSection,
  onOpenPdf,
  overrides,
}) => {
  const [activeTab, setActiveTab] = useState<TocTab>('all');

  const tabs: { id: TocTab; label: string }[] = [
    { id: 'all', label: '전체 통합 목록표' },
    { id: 'doc1', label: '1. 지정서' },
    { id: 'doc2', label: '2. 훈련운영기준' },
    { id: 'doc3', label: '3. 교육규정' },
    { id: 'doc4', label: '4. 교육규정 부록' },
    { id: 'matrix', label: '과정별 4대 문서 일람표' },
  ];

  const visibleDocs =
    activeTab === 'all'
      ? DOCUMENTS_META
      : activeTab === 'matrix'
      ? []
      : DOCUMENTS_META.filter((d) => d.id === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Institutional Hero Masthead */}
      <section className="bg-white border border-[#E6E1D6] p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E6E1D6] pb-6">
          <div className="max-w-3xl">
            <div className="text-xs font-mono-num uppercase tracking-widest text-[#163A6B] mb-2">
              KOREA AEROSPACE UNIVERSITY · ATO 1986-ATO-F-001-04 · EFFECTIVE 2026.10.27.
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#181A1F] leading-snug">
              통합 목록표 및 4대 규정 위계 체계
            </h1>
            <p className="mt-2.5 text-sm text-[#525866] leading-relaxed">
              최상위 「전문교육기관 지정서」로부터 「훈련운영기준」, 「교육규정」, 「교육규정 부록」으로 이어지는 4단계 공식 문서를 아래 목록표에서 선택하여 바로 열람하고, 본문 내 연계 버튼으로 문서 간 자유롭게 이동할 수 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectSection('doc1-cert-overview')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#163A6B] hover:bg-[#102C52] text-white text-sm font-medium whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>문서 1부터 읽기</span>
            </button>
          </div>
        </div>

        {/* 4-Tier Top-Down Hierarchy Architecture */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
          {DOCUMENTS_META.map((doc, idx) => {
            const count = SECTIONS_BY_DOC[doc.id].length;
            const firstSectionId = SECTIONS_BY_DOC[doc.id][0]?.id;
            return (
              <div
                key={doc.id}
                className="border border-[#E6E1D6] bg-[#FAF8F4] p-4 flex flex-col justify-between hover:border-[#163A6B] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-num text-[#525866] mb-1.5">
                    <span className="font-semibold text-[#163A6B]">
                      TIER 0{idx + 1} · {doc.numberLabel}
                    </span>
                    <span>{doc.totalPages}p</span>
                  </div>
                  <h2 className="text-base font-semibold text-[#181A1F]">{doc.shortTitle}</h2>
                  <p className="text-xs text-[#525866] mt-1.5 leading-relaxed line-clamp-2">
                    {doc.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6E1D6] flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveTab(doc.id)}
                    className="text-[#525866] hover:text-[#181A1F] font-medium cursor-pointer"
                  >
                    목차 ({count}절)
                  </button>
                  <button
                    type="button"
                    onClick={() => firstSectionId && onSelectSection(firstSectionId)}
                    className="inline-flex items-center gap-1 text-[#163A6B] font-semibold hover:underline cursor-pointer"
                  >
                    <span>바로 열람</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TOC Filter Tabs */}
      <div className="border-b border-[#E6E1D6] flex items-center gap-1 overflow-x-auto">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                active
                  ? 'border-[#163A6B] text-[#163A6B] font-semibold bg-white'
                  : 'border-transparent text-[#525866] hover:text-[#181A1F]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Course Matrix View */}
      {activeTab === 'matrix' && (
        <section className="bg-white border border-[#E6E1D6] p-6">
          <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 className="text-lg font-semibold text-[#181A1F]">
                교육과정별 4대 문서 유기적 연동 일람표
              </h2>
              <p className="text-xs text-[#525866] mt-1">
                각 셀의 버튼을 누르면 해당 과정의 지정서·훈련운영기준·교육규정·부록 조항으로 즉시 이동합니다.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-y border-[#E6E1D6] bg-[#FAF8F4] text-xs uppercase text-[#525866]">
                  <th className="py-3 px-4 font-semibold">교육과정명</th>
                  <th className="py-3 px-4 font-semibold">문서 1 · 지정서</th>
                  <th className="py-3 px-4 font-semibold">문서 2 · 훈련운영기준</th>
                  <th className="py-3 px-4 font-semibold">문서 3 · 교육규정</th>
                  <th className="py-3 px-4 font-semibold">문서 4 · 교육규정 부록</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D6] tabular-nums">
                {COURSE_MATRIX.map((row) => (
                  <tr key={row.course} className="hover:bg-[#FAF8F4]/70">
                    <td className="py-3.5 px-4 font-semibold text-[#181A1F] whitespace-nowrap">
                      {row.course}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectSection(row.doc1Id)}
                        className="text-xs text-[#163A6B] hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{row.doc1Label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectSection(row.doc2Id)}
                        className="text-xs text-[#163A6B] hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{row.doc2Label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectSection(row.doc3Id)}
                        className="text-xs text-[#163A6B] hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{row.doc3Label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectSection(row.doc4Id)}
                        className="text-xs text-[#9A3412] hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{row.doc4Label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Document Sections TOC Listings */}
      <div className="space-y-8">
        {visibleDocs.map((doc) => {
          const sections = SECTIONS_BY_DOC[doc.id];
          return (
            <section key={doc.id} className="bg-white border border-[#E6E1D6]">
              <div className="px-6 py-4 bg-[#FAF8F4] border-b border-[#E6E1D6] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-num text-[#163A6B]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{doc.numberLabel}</span>
                    <span className="text-[#9CA3AF]">·</span>
                    <span>{doc.docCode}</span>
                    <span className="text-[#9CA3AF]">·</span>
                    <span>{doc.effectiveDate}</span>
                  </div>
                  <h2 className="text-lg font-semibold text-[#181A1F] mt-1">{doc.fullTitle}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPdf(doc.id, 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D4CEC2] bg-white hover:border-[#163A6B] text-xs font-medium text-[#181A1F] cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#163A6B]" />
                  <span>원문 링크 ({doc.totalPages}p)</span>
                </button>
              </div>

              <div className="divide-y divide-[#E6E1D6]">
                {sections.map((sec) => {
                  const isEdited = Boolean(overrides[sec.id]);
                  return (
                    <div
                      key={sec.id}
                      className="px-6 py-4 hover:bg-[#FAF8F4] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectSection(sec.id)}
                        className="text-left flex-1 min-w-0 group cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866]">
                          <span className="font-mono-num font-semibold text-[#163A6B]">
                            {sec.code}
                          </span>
                          <span className="text-[#9CA3AF]">/</span>
                          <span>{sec.chapter}</span>
                          <span className="text-[#9CA3AF]">·</span>
                          <span className="font-mono-num">PDF p.{sec.pdfPage}</span>
                          {isEdited && (
                            <>
                              <span className="text-[#9CA3AF]">·</span>
                              <span className="text-[#9A3412] font-medium">개정·수정됨</span>
                            </>
                          )}
                        </div>
                        <div className="text-base font-medium text-[#181A1F] group-hover:text-[#163A6B] mt-1">
                          {sec.title}
                        </div>
                        <p className="text-xs text-[#525866] mt-1 line-clamp-1">{sec.summary}</p>
                      </button>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-mono-num text-[#525866]">
                          연계 {sec.links.length}건
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectSection(sec.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#D4CEC2] bg-white hover:border-[#163A6B] hover:text-[#163A6B] text-xs font-medium text-[#181A1F] cursor-pointer"
                        >
                          <span>열람</span>
                          <ArrowDownRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
