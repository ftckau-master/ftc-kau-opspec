import React, { useState } from 'react';
import { ArrowUpRight, Clock, UserCheck, FileDiff, BookOpenCheck } from 'lucide-react';
import { OFFICIAL_REVISIONS } from '../data/officialRevisions';
import { SECTIONS_BY_ID } from '../data/allData';
import { DOC_MAP } from '../data/documentsMeta';
import { DocId, UserAuditLog } from '../types/ebook';

interface RevisionLogViewProps {
  logs: UserAuditLog[];
  onSelectSection: (sectionId: string) => void;
}

export const RevisionLogView: React.FC<RevisionLogViewProps> = ({ logs, onSelectSection }) => {
  const [tab, setTab] = useState<'audit' | 'official'>('audit');
  const [docFilter, setDocFilter] = useState<'all' | DocId>('all');

  const filteredOfficial = OFFICIAL_REVISIONS.filter(
    (rev) => docFilter === 'all' || rev.docId === docFilter
  );

  const filteredAudit = logs.filter(
    (log) => docFilter === 'all' || log.docId === docFilter
  );

  const formatTimestamp = (iso: string) => {
    try {
      return new Date(iso).toLocaleString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <section className="bg-white border border-[#E6E1D6] p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E1D6] pb-5">
          <div>
            <h1 className="text-2xl font-semibold text-[#181A1F]">
              개정 내역 및 수정 로그 기록부
            </h1>
            <p className="text-sm text-[#525866] mt-1">
              실시간 조항 수정 이력(수정 일시 · 수정자 · 변경 전/후 내용 비교)과 문서 2·3·4 공식 개정기록부를 함께 관리합니다.
            </p>
          </div>

          <div className="flex border border-[#D4CEC2] bg-[#FAF8F4] shrink-0">
            <button
              type="button"
              onClick={() => setTab('audit')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium cursor-pointer ${
                tab === 'audit' ? 'bg-[#163A6B] text-white' : 'text-[#525866] hover:text-[#181A1F]'
              }`}
            >
              <FileDiff className="w-4 h-4" />
              <span>실시간 수정 로그 ({logs.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('official')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium cursor-pointer ${
                tab === 'official' ? 'bg-[#163A6B] text-white' : 'text-[#525866] hover:text-[#181A1F]'
              }`}
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>공식 개정기록부 ({OFFICIAL_REVISIONS.length})</span>
            </button>
          </div>
        </div>

        {/* Document Filter */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: '전체 문서' },
              { id: 'doc1', label: '문서 1 · 지정서' },
              { id: 'doc2', label: '문서 2 · 훈련운영기준' },
              { id: 'doc3', label: '문서 3 · 교육규정' },
              { id: 'doc4', label: '문서 4 · 부록' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setDocFilter(f.id)}
              className={`px-3 py-1.5 text-xs border cursor-pointer ${
                docFilter === f.id
                  ? 'bg-[#181A1F] text-white border-[#181A1F]'
                  : 'bg-[#FAF8F4] text-[#525866] border-[#E6E1D6] hover:text-[#181A1F]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {tab === 'audit' ? (
        filteredAudit.length === 0 ? (
          <div className="bg-white border border-[#E6E1D6] p-10 text-center">
            <p className="text-base font-medium text-[#181A1F]">
              아직 사용자가 직접 수정한 조항 로그가 없습니다.
            </p>
            <p className="text-sm text-[#525866] mt-2">
              「본문 열람」 화면 우측 상단의 「조항 수정」 버튼을 눌러 내용을 개정하면 수정자·시간·변경 전/후 비교 내역이 이곳에 자동 기록됩니다.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAudit.map((log) => {
              const doc = DOC_MAP[log.docId as DocId];
              return (
                <article key={log.id} className="bg-white border border-[#E6E1D6] p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6E1D6] pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866]">
                        <span className="font-semibold text-[#9A3412]">{log.changeType}</span>
                        <span className="text-[#9CA3AF]">·</span>
                        <span>{doc ? doc.numberLabel : log.docId}</span>
                        <span className="text-[#9CA3AF]">·</span>
                        <span className="font-mono-num text-[#163A6B] font-semibold">
                          {log.sectionCode}
                        </span>
                      </div>
                      <h2 className="text-lg font-semibold text-[#181A1F] mt-1">
                        {log.sectionTitle}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSection(log.sectionId)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#D4CEC2] bg-[#FAF8F4] hover:border-[#163A6B] text-xs font-medium text-[#163A6B] shrink-0 cursor-pointer"
                    >
                      <span>해당 조항 보기</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-6 text-xs text-[#525866]">
                    <div className="inline-flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-[#163A6B]" />
                      <span>
                        수정자: <strong className="text-[#181A1F]">{log.editorName}</strong> ({log.editorRole})
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-mono-num">
                      <Clock className="w-4 h-4 text-[#525866]" />
                      <span>수정 일시: {formatTimestamp(log.timestamp)}</span>
                    </div>
                  </div>

                  <div className="mt-3 px-3.5 py-2.5 bg-[#FAF8F4] border border-[#E6E1D6] text-xs text-[#181A1F]">
                    <span className="font-semibold text-[#525866] mr-2">개정·수정 사유:</span>
                    <span>{log.reason}</span>
                  </div>

                  {/* Before / After Diff View */}
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-[#E6E1D6] bg-[#FFF8F6] p-4">
                      <div className="text-xs font-semibold text-[#9A3412] border-b border-[#F2DCD6] pb-2 mb-2.5">
                        변경 전 (Before)
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-xs text-[#374151] leading-relaxed">
                        {log.beforeText}
                      </pre>
                    </div>
                    <div className="border border-[#E6E1D6] bg-[#F4F8FF] p-4">
                      <div className="text-xs font-semibold text-[#163A6B] border-b border-[#D5E2F5] pb-2 mb-2.5">
                        변경 후 (After)
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-xs text-[#181A1F] leading-relaxed">
                        {log.afterText}
                      </pre>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        <div className="space-y-4">
          {filteredOfficial.map((rev) => (
            <article key={rev.id} className="bg-white border border-[#E6E1D6] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D6] pb-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#163A6B]">{rev.docLabel}</span>
                  <span className="text-[#9CA3AF]">·</span>
                  <span className="font-mono-num font-semibold text-[#181A1F]">{rev.revNo}</span>
                  <span className="text-[#9CA3AF]">·</span>
                  <span className="font-mono-num text-[#525866]">시행/승인 {rev.date}</span>
                  <span className="text-[#9CA3AF]">·</span>
                  <span className="text-[#525866]">작성/담당: {rev.author}</span>
                </div>
              </div>

              <h2 className="text-base font-semibold text-[#181A1F] mt-3">{rev.summary}</h2>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[#E6E1D6] bg-[#FAF8F4] p-3.5">
                  <div className="text-[11px] font-semibold text-[#9A3412] mb-1">
                    개정 전 (Before)
                  </div>
                  <p className="text-xs text-[#525866] leading-relaxed">{rev.beforeSummary}</p>
                </div>
                <div className="border border-[#E6E1D6] bg-[#FAF8F4] p-3.5">
                  <div className="text-[11px] font-semibold text-[#163A6B] mb-1">
                    개정 후 (After)
                  </div>
                  <p className="text-xs text-[#181A1F] leading-relaxed">{rev.afterSummary}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E6E1D6] flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-[#525866] mr-1">영향 조항 이동:</span>
                {rev.affectedSectionIds.map((sid) => {
                  const sec = SECTIONS_BY_ID[sid];
                  if (!sec) return null;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onSelectSection(sid)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs border border-[#D4CEC2] bg-[#FAF8F4] hover:border-[#163A6B] text-[#163A6B] font-medium cursor-pointer"
                    >
                      <span className="font-mono-num">{sec.code}</span>
                      <span>{sec.title}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
