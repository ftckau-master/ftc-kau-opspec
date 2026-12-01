import React, { useState } from 'react';
import { Lock, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface PasswordGateProps {
  showPasswordHint: boolean;
  hintPassword: string | null;
  onUnlock: (password: string) => Promise<{ ok: boolean; message?: string }>;
}

export const PasswordGate: React.FC<PasswordGateProps> = ({
  showPasswordHint,
  hintPassword,
  onUnlock,
}) => {
  const [password, setPassword] = useState('');
  const [showChars, setShowChars] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('접속 비밀번호를 입력해 주세요.');
      return;
    }
    setSubmitting(true);
    setError(null);
    const result = await onUnlock(password.trim());
    setSubmitting(false);
    if (!result.ok) {
      setError(result.message || '비밀번호가 일치하지 않습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-between px-4 py-10">
      <div className="max-w-3xl w-full mx-auto pt-4">
        <div className="flex items-center justify-between text-xs tracking-widest uppercase text-[#525866] border-b border-[#E6E1D6] pb-3">
          <span>KOREA AEROSPACE UNIVERSITY · FLIGHT TRAINING CENTER</span>
          <span className="font-mono-num">ATO NO. 1986-ATO-F-001-04</span>
        </div>
      </div>

      <main className="max-w-3xl w-full mx-auto my-8">
        <div className="bg-white border border-[#E6E1D6] p-8 sm:p-10">
          <div className="mb-8 border-b border-[#E6E1D6] pb-6">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#163A6B] uppercase mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>관계자 열람 제한 문서</span>
              <span className="text-[#9CA3AF]">/</span>
              <span>Authorized Personnel Only</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#181A1F] leading-snug">
              한국항공대학교 비행교육원
              <br />
              4대 공식 규정 통합 전자책
            </h1>
            <p className="mt-3 text-sm text-[#525866] leading-relaxed">
              전문교육기관 지정서 · 훈련운영기준 · 교육규정 · 교육규정 부록(1~6)이 위계별·주제별로 유기적으로 연동되어 있는 관계자 전용 전자규정집입니다.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="ebook-password"
                className="block text-xs font-medium tracking-wide text-[#525866] uppercase mb-2"
              >
                비밀번호 접속 탭 (Access Password)
              </label>

              {/* Password tab + side guidance box */}
              <div className="flex flex-col sm:flex-row sm:items-stretch gap-3">
                <div className="flex-1 flex items-center border border-[#D4CEC2] bg-[#FAF8F4] focus-within:border-[#163A6B] focus-within:bg-white transition-colors">
                  <div className="pl-3.5 text-[#525866]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="ebook-password"
                    type={showChars ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="비밀번호 입력"
                    autoFocus
                    className="w-full px-3 py-3 text-base font-mono-num tracking-widest bg-transparent text-[#181A1F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowChars((v) => !v)}
                    aria-label={showChars ? '비밀번호 숨기기' : '비밀번호 보기'}
                    className="px-3 py-3 text-[#525866] hover:text-[#181A1F]"
                  >
                    {showChars ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Right-side guidance box next to password input */}
                <div className="sm:w-60 border border-[#E6E1D6] bg-[#F4F1EA] px-4 py-2.5 flex flex-col justify-center">
                  {showPasswordHint && hintPassword ? (
                    <>
                      <span className="text-[11px] font-medium text-[#525866]">
                        접속 비밀번호 안내
                      </span>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-xs text-[#525866]">비밀번호:</span>
                        <span className="font-mono-num text-base font-semibold text-[#163A6B] tracking-widest">
                          {hintPassword}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] font-medium text-[#525866]">보안 모드 활성</span>
                      <span className="text-xs text-[#181A1F] mt-0.5">
                        관계자 전용 (관리자 문의)
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {error && (
              <p className="text-sm text-[#9A3412] font-medium" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
              <p className="text-xs text-[#525866]">
                접속 후 상단 보안 설정에서 비밀번호 안내 문구 표시 여부를 전환할 수 있습니다.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#163A6B] hover:bg-[#102C52] text-white text-sm font-medium whitespace-nowrap transition-colors disabled:opacity-60 cursor-pointer"
              >
                <span>{submitting ? '확인 중...' : '전자규정집 열람하기'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-[#E6E1D6] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <div className="text-[#525866] mb-1">문서 1</div>
              <div className="font-medium text-[#181A1F]">전문교육기관 지정서</div>
            </div>
            <div>
              <div className="text-[#525866] mb-1">문서 2</div>
              <div className="font-medium text-[#181A1F]">훈련운영기준 (개정 11)</div>
            </div>
            <div>
              <div className="text-[#525866] mb-1">문서 3</div>
              <div className="font-medium text-[#181A1F]">교육규정 (개정 10)</div>
            </div>
            <div>
              <div className="text-[#525866] mb-1">문서 4</div>
              <div className="font-medium text-[#181A1F]">교육규정 부록 (1~6)</div>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-3xl w-full mx-auto border-t border-[#E6E1D6] pt-3 flex flex-wrap justify-between gap-2 text-xs text-[#525866]">
        <span>경기도 고양시 덕양구 항공대학로 76 · 제주비행훈련원 · 울진비행훈련원</span>
        <span className="font-mono-num">시행일 2026.10.27.</span>
      </footer>
    </div>
  );
};
