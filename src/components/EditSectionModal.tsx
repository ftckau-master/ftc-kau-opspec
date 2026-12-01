import React, { useState } from 'react';
import { X, Save, RotateCcw } from 'lucide-react';
import { EbookSection } from '../types/ebook';
import { DOC_MAP } from '../data/documentsMeta';
import { formatSectionPlainText } from '../data/allData';

interface EditSectionModalProps {
  section: EbookSection;
  hasOverride: boolean;
  onClose: () => void;
  onSaveEdit: (payload: {
    sectionId: string;
    docId: string;
    sectionCode: string;
    sectionTitle: string;
    summary: string;
    content: string[];
    editorName: string;
    editorRole: string;
    changeType: string;
    reason: string;
    beforeText: string;
    afterText: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  onResetSection: (payload: {
    sectionId: string;
    docId: string;
    sectionCode: string;
    sectionTitle: string;
    editorName: string;
    editorRole: string;
    reason: string;
    beforeText: string;
    afterText: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  originalSection: EbookSection;
}

export const EditSectionModal: React.FC<EditSectionModalProps> = ({
  section,
  hasOverride,
  onClose,
  onSaveEdit,
  onResetSection,
  originalSection,
}) => {
  const [editorName, setEditorName] = useState('');
  const [editorRole, setEditorRole] = useState('교육품질관리팀');
  const [changeType, setChangeType] = useState('내용 수정');
  const [reason, setReason] = useState('');
  const [summary, setSummary] = useState(section.summary);
  const [bodyText, setBodyText] = useState(section.content.join('\n\n'));
  const [confirmReset, setConfirmReset] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const doc = DOC_MAP[section.docId];
  const beforeText = formatSectionPlainText(section);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editorName.trim()) {
      setError('수정한 사람(성명)을 반드시 입력해 주세요. 수정 로그는 영구 기록됩니다.');
      return;
    }
    if (!reason.trim()) {
      setError('개정/수정 사유를 간단히 입력해 주세요.');
      return;
    }

    const paragraphs = bodyText
      .split(/\n{2,}|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (!summary.trim() || paragraphs.length === 0) {
      setError('요약과 본문 내용은 비워둘 수 없습니다.');
      return;
    }

    const afterText = [summary.trim(), ...paragraphs].join('\n\n');
    setSaving(true);
    setError(null);

    const res = await onSaveEdit({
      sectionId: section.id,
      docId: section.docId,
      sectionCode: section.code,
      sectionTitle: section.title,
      summary: summary.trim(),
      content: paragraphs,
      editorName: editorName.trim(),
      editorRole: editorRole.trim() || '담당자',
      changeType,
      reason: reason.trim(),
      beforeText,
      afterText,
    });

    setSaving(false);
    if (res.ok) {
      onClose();
    } else {
      setError(res.message || '저장에 실패했습니다.');
    }
  };

  const handleReset = async () => {
    if (!editorName.trim()) {
      setError('원문 복원 이력 기록을 위해 수정자 성명을 입력해 주세요.');
      return;
    }
    setSaving(true);
    setError(null);
    const res = await onResetSection({
      sectionId: section.id,
      docId: section.docId,
      sectionCode: section.code,
      sectionTitle: section.title,
      editorName: editorName.trim(),
      editorRole: editorRole.trim() || '담당자',
      reason: reason.trim() || '공식 원문 기준으로 복원',
      beforeText,
      afterText: formatSectionPlainText(originalSection),
    });
    setSaving(false);
    if (res.ok) {
      onClose();
    } else {
      setError(res.message || '복원에 실패했습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E6E1D6] max-w-3xl w-full p-6 my-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#E6E1D6] pb-4 mb-5">
          <div>
            <div className="text-xs font-mono-num text-[#163A6B]">
              {doc.numberLabel} · {doc.shortTitle} · {section.code}
            </div>
            <h2 className="text-xl font-semibold text-[#181A1F] mt-1">
              조항 수정 및 개정 로그 기록
            </h2>
            <p className="text-xs text-[#525866] mt-1">
              저장 시 수정 일시, 수정자, 변경 전·후 원문 비교가 「개정·수정 로그」에 영구 기록됩니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#525866] hover:text-[#181A1F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#525866] mb-1">
                수정한 사람 (필수)
              </label>
              <input
                type="text"
                value={editorName}
                onChange={(e) => setEditorName(e.target.value)}
                placeholder="예: 홍길동 교관"
                className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#525866] mb-1">소속 / 직책</label>
              <input
                type="text"
                value={editorRole}
                onChange={(e) => setEditorRole(e.target.value)}
                placeholder="예: 교육품질관리팀"
                className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#525866] mb-1">변경 구분</label>
              <select
                value={changeType}
                onChange={(e) => setChangeType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
              >
                <option value="내용 수정">내용 수정</option>
                <option value="조항 개정">조항 개정</option>
                <option value="문구 보완">문구 보완</option>
                <option value="수치 현행화">수치 현행화</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">
              개정 / 수정 사유 (필수)
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="예: 국토교통부 승인 개정 사항 반영 및 세부 기준 명확화"
              className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">조항 핵심 요약</label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">
              조항 본문 (줄바꿈으로 문단 구분)
            </label>
            <textarea
              rows={7}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none leading-relaxed"
            />
          </div>

          {error && (
            <p className="text-sm text-[#9A3412] font-medium" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6E1D6]">
            <div>
              {hasOverride && !confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs border border-[#D4CEC2] text-[#525866] hover:text-[#9A3412] hover:border-[#9A3412] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>공식 원문으로 복원</span>
                </button>
              )}
              {hasOverride && confirmReset && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs bg-[#9A3412] text-white cursor-pointer"
                  >
                    <span>복원 확정 (로그 기록)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2 py-2 text-xs text-[#525866] hover:text-[#181A1F] cursor-pointer"
                  >
                    취소
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm border border-[#D4CEC2] text-[#525866] hover:text-[#181A1F] cursor-pointer"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#163A6B] hover:bg-[#102C52] text-white text-sm font-medium cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? '저장 중...' : '수정 저장 및 로그 기록'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
