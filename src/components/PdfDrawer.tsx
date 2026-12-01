import React, { useEffect, useState } from 'react';
import { X, Link2, ExternalLink, Save, Trash2, FileText } from 'lucide-react';
import { DOCUMENTS_META, DOC_MAP } from '../data/documentsMeta';
import { DocId, PdfLinkItem } from '../types/ebook';

interface PdfDrawerProps {
  isOpen: boolean;
  docId: DocId;
  page: number;
  pdfLinks: Record<string, PdfLinkItem>;
  onChangeDoc: (docId: DocId, page?: number) => void;
  onSavePdfLink: (
    docId: DocId,
    url: string,
    label?: string
  ) => Promise<{ ok: boolean; message?: string }>;
  onClose: () => void;
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export const PdfDrawer: React.FC<PdfDrawerProps> = ({
  isOpen,
  docId,
  page,
  pdfLinks,
  onChangeDoc,
  onSavePdfLink,
  onClose,
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [labelInput, setLabelInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const current = pdfLinks[docId];
    setUrlInput(current?.url ?? '');
    setLabelInput(current?.label ?? '');
    setStatusMsg(null);
  }, [isOpen, docId, pdfLinks]);

  if (!isOpen) return null;

  const doc = DOC_MAP[docId];
  const savedItem = pdfLinks[docId];
  const hasValidSavedUrl = Boolean(savedItem?.url && isSafeHttpUrl(savedItem.url));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    const res = await onSavePdfLink(docId, urlInput.trim(), labelInput.trim());
    setSaving(false);
    if (res.ok) {
      setStatusMsg(
        urlInput.trim()
          ? `${doc.numberLabel} 외부 PDF 링크가 저장되었습니다.`
          : `${doc.numberLabel} 링크가 해제되었습니다.`
      );
    } else {
      setStatusMsg(res.message || '링크 저장에 실패했습니다.');
    }
  };

  const handleClear = async () => {
    setSaving(true);
    setStatusMsg(null);
    const res = await onSavePdfLink(docId, '', '');
    setSaving(false);
    if (res.ok) {
      setUrlInput('');
      setLabelInput('');
      setStatusMsg(`${doc.numberLabel} 링크가 초기화되었습니다.`);
    } else {
      setStatusMsg(res.message || '링크 삭제에 실패했습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
      <div className="bg-white w-full max-w-2xl h-full flex flex-col border-l border-[#E6E1D6] overflow-y-auto">
        <div className="px-6 py-4 border-b border-[#E6E1D6] bg-[#FAF8F4] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#525866]">
              <Link2 className="w-3.5 h-3.5 text-[#163A6B]" />
              <span>원문 PDF 외부 링크 탭</span>
              <span className="text-[#9CA3AF]">·</span>
              <span className="font-mono-num">
                {doc.numberLabel} · 참조 p.{page} / {doc.totalPages}p
              </span>
            </div>
            <h3 className="text-base font-semibold text-[#181A1F] truncate mt-0.5">
              {doc.fullTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-[#E6E1D6] bg-white hover:border-[#181A1F] text-[#525866] hover:text-[#181A1F] cursor-pointer"
            aria-label="원문 링크 탭 닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Document Link Tabs */}
        <div className="px-6 py-3 border-b border-[#E6E1D6] bg-white flex items-center gap-1.5 overflow-x-auto">
          {DOCUMENTS_META.map((item) => {
            const active = item.id === docId;
            const linked = Boolean(pdfLinks[item.id]?.url);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeDoc(item.id, 1)}
                className={`px-3 py-2 text-xs whitespace-nowrap border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#163A6B] text-white border-[#163A6B] font-medium'
                    : 'bg-[#FAF8F4] text-[#525866] border-[#E6E1D6] hover:text-[#181A1F]'
                }`}
              >
                <span>
                  {item.numberLabel}. {item.shortTitle}
                </span>
                <span className={`ml-1.5 font-mono-num ${active ? 'text-white/80' : 'text-[#9CA3AF]'}`}>
                  {linked ? '연결됨' : '미등록'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6 flex-1">
          <div className="border border-[#E6E1D6] bg-[#FAF8F4] p-4 space-y-2">
            <div className="text-xs font-semibold text-[#181A1F]">
              GitHub 용량 제한 대응 · 외부 파일 링크 연결 방식
            </div>
            <p className="text-xs text-[#525866] leading-relaxed">
              대용량 원본 PDF 파일(총 171MB)은 저장소에 직접 포함하지 않고, Google Drive · OneDrive · 학교 서버 등에 업로드한 공유 URL을 아래에 등록하여 바로 이동할 수 있도록 구성했습니다.
            </p>
            <div className="pt-2 border-t border-[#E6E1D6] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#525866]">
                대상 원본 파일명: <strong className="text-[#181A1F]">{doc.originalFileName}</strong>
              </span>
              <span className="font-mono-num text-[#163A6B]">
                참조 페이지 p.{page} / 총 {doc.totalPages}p
              </span>
            </div>
          </div>

          {/* Current Link Launch Card */}
          <div className="border border-[#E6E1D6] bg-white p-5">
            <div className="text-xs font-medium text-[#525866] uppercase tracking-wider mb-2">
              연결된 원문 열람
            </div>
            {hasValidSavedUrl && savedItem ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#181A1F]">
                    {savedItem.label || `${doc.shortTitle} 원문 PDF`}
                  </div>
                  <div className="text-xs font-mono-num text-[#525866] truncate mt-1">
                    {savedItem.url}
                  </div>
                </div>
                <a
                  href={savedItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#163A6B] hover:bg-[#102C52] text-white text-xs font-medium whitespace-nowrap shrink-0"
                >
                  <span>외부 원문 열기</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : (
              <div className="py-3 text-xs text-[#525866]">
                아직 <strong className="text-[#181A1F]">{doc.shortTitle}</strong>의 외부 PDF 링크가 등록되지 않았습니다. 아래 입력란에 공유 링크를 등록해 주세요.
              </div>
            )}
          </div>

          {/* URL Configuration Form */}
          <form onSubmit={handleSave} className="border border-[#E6E1D6] bg-white p-5 space-y-4">
            <div className="text-sm font-semibold text-[#181A1F]">
              {doc.numberLabel} ({doc.shortTitle}) 외부 링크 등록 · 수정
            </div>

            <div>
              <label className="block text-xs font-medium text-[#525866] mb-1">
                PDF 공유 URL (https://...)
              </label>
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="예: https://drive.google.com/file/d/.../view"
                className="w-full px-3 py-2 text-sm font-mono-num border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#525866] mb-1">
                링크 설명 / 보관 위치 메모 (선택)
              </label>
              <input
                type="text"
                value={labelInput}
                onChange={(e) => setLabelInput(e.target.value)}
                placeholder="예: 비행교육원 구글 드라이브 공식 문서함"
                className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
              />
            </div>

            {statusMsg && (
              <p className="text-xs text-[#163A6B] bg-[#FAF8F4] border border-[#E6E1D6] px-3 py-2">
                {statusMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              {savedItem?.url ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs border border-[#D4CEC2] text-[#9A3412] hover:border-[#9A3412] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>링크 해제</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#181A1F] hover:bg-[#163A6B] text-white text-xs font-medium cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? '저장 중...' : '외부 링크 저장'}</span>
              </button>
            </div>
          </form>

          {/* All 4 Documents Quick Status Overview */}
          <div className="border border-[#E6E1D6] bg-white">
            <div className="px-4 py-2.5 bg-[#FAF8F4] border-b border-[#E6E1D6] text-xs font-semibold text-[#181A1F]">
              4대 문서 링크 연결 현황 한눈에 보기
            </div>
            <div className="divide-y divide-[#E6E1D6]">
              {DOCUMENTS_META.map((item) => {
                const entry = pdfLinks[item.id];
                const ok = Boolean(entry?.url && isSafeHttpUrl(entry.url));
                return (
                  <div
                    key={item.id}
                    className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeDoc(item.id, 1)}
                      className="text-left min-w-0 flex-1 cursor-pointer group"
                    >
                      <div className="font-medium text-[#181A1F] group-hover:text-[#163A6B] flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-[#163A6B] shrink-0" />
                        <span>
                          {item.numberLabel}. {item.shortTitle}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#525866] truncate mt-0.5">
                        {ok ? entry.url : item.originalFileName}
                      </div>
                    </button>

                    {ok ? (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#163A6B] text-[#163A6B] hover:bg-[#163A6B] hover:text-white font-medium shrink-0"
                      >
                        <span>열기</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onChangeDoc(item.id, 1)}
                        className="px-2.5 py-1 border border-[#D4CEC2] bg-[#FAF8F4] text-[#525866] hover:text-[#181A1F] shrink-0 cursor-pointer"
                      >
                        링크 등록
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
