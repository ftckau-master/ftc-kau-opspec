import React, { useState } from 'react';
import {
  BookOpen,
  ListTree,
  BookmarkCheck,
  History,
  Search,
  FileText,
  Lock,
  Settings,
  X,
  Check,
} from 'lucide-react';

export type AppView = 'toc' | 'reader' | 'index' | 'revisions' | 'search';

interface TopNavProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  onOpenPdf: () => void;
  onLock: () => void;
  showPasswordHint: boolean;
  onUpdateSecuritySettings: (payload: {
    showPasswordHint?: boolean;
    currentPassword?: string;
    newPassword?: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  userLogCount: number;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onChangeView,
  onOpenPdf,
  onLock,
  showPasswordHint,
  onUpdateSecuritySettings,
  userLogCount,
}) => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const navItems: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'toc', label: '목록표', icon: <ListTree className="w-4 h-4" /> },
    { id: 'reader', label: '본문 열람', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'index', label: '인덱스 · 용어', icon: <BookmarkCheck className="w-4 h-4" /> },
    {
      id: 'revisions',
      label: userLogCount > 0 ? `개정·수정 로그 (${userLogCount})` : '개정·수정 로그',
      icon: <History className="w-4 h-4" />,
    },
    { id: 'search', label: '통합 검색', icon: <Search className="w-4 h-4" /> },
  ];

  const handleToggleHint = async () => {
    setSaving(true);
    setStatusMsg(null);
    const res = await onUpdateSecuritySettings({ showPasswordHint: !showPasswordHint });
    setSaving(false);
    if (res.ok) {
      setStatusMsg(
        !showPasswordHint
          ? '접속 화면에 비밀번호 안내를 표시하도록 변경했습니다.'
          : '접속 화면에서 비밀번호 안내를 숨김 처리했습니다.'
      );
    } else {
      setStatusMsg(res.message || '설정을 변경하지 못했습니다.');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.trim().length < 4) {
      setStatusMsg('새 비밀번호는 4자 이상 입력해 주세요.');
      return;
    }
    setSaving(true);
    setStatusMsg(null);
    const res = await onUpdateSecuritySettings({
      currentPassword: currentPassword.trim(),
      newPassword: newPassword.trim(),
    });
    setSaving(false);
    if (res.ok) {
      setCurrentPassword('');
      setNewPassword('');
      setStatusMsg('접속 비밀번호가 안전하게 변경되었습니다.');
    } else {
      setStatusMsg(res.message || '현재 비밀번호가 일치하지 않습니다.');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onChangeView('toc')}
            className="text-left shrink-0 group cursor-pointer"
          >
            <div className="text-[11px] font-mono-num tracking-wider text-[#525866] uppercase">
              1986-ATO-F-001-04
            </div>
            <div className="text-sm sm:text-base font-semibold text-[#181A1F] group-hover:text-[#163A6B] transition-colors whitespace-nowrap">
              한국항공대 비행교육원 전자규정집
            </div>
          </button>

          {/* Zone 2: Navigation Links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-1 overflow-x-auto"
          >
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeView(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'border-[#163A6B] text-[#163A6B] font-semibold'
                      : 'border-transparent text-[#525866] hover:text-[#181A1F]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary CTA + Compact Security Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#163A6B] hover:bg-[#102C52] text-white text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>원문 링크</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStatusMsg(null);
                setSettingsOpen(true);
              }}
              title="비밀번호 안내 설정"
              aria-label="비밀번호 안내 설정"
              className="p-2 border border-[#E6E1D6] bg-white hover:border-[#163A6B] text-[#525866] hover:text-[#181A1F] transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onLock}
              title="전자책 잠금"
              aria-label="전자책 잠금"
              className="p-2 border border-[#E6E1D6] bg-white hover:border-[#9A3412] text-[#525866] hover:text-[#9A3412] transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <div className="md:hidden border-t border-[#E6E1D6] px-2 flex items-center overflow-x-auto gap-1 bg-[#F4F1EA]">
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeView(item.id)}
                className={`inline-flex items-center gap-1 px-3 py-2 text-xs whitespace-nowrap shrink-0 border-b-2 ${
                  active
                    ? 'border-[#163A6B] text-[#163A6B] font-semibold'
                    : 'border-transparent text-[#525866]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Security & Password Hint Configuration Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E6E1D6] max-w-md w-full p-6">
            <div className="flex items-center justify-between border-b border-[#E6E1D6] pb-3 mb-5">
              <h2 className="text-lg font-semibold text-[#181A1F]">접속 비밀번호 및 안내 설정</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-1 text-[#525866] hover:text-[#181A1F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="p-4 bg-[#FAF8F4] border border-[#E6E1D6]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-[#181A1F]">
                      로그인 화면 비밀번호 안내 표시
                    </div>
                    <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                      초기 운영 시에는 입력칸 옆에 비밀번호(0000)를 안내하고, 추후 비공개 운영 전환 시 안내 문구를 숨길 수 있습니다.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleToggleHint}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      showPasswordHint
                        ? 'bg-[#163A6B] text-white border-[#163A6B]'
                        : 'bg-white text-[#181A1F] border-[#D4CEC2]'
                    }`}
                  >
                    {showPasswordHint ? '안내 표시 중' : '안내 숨김 중'}
                  </button>
                </div>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-3 border-t border-[#E6E1D6] pt-4">
                <div className="text-sm font-semibold text-[#181A1F]">접속 비밀번호 변경</div>
                <div>
                  <label className="block text-xs text-[#525866] mb-1">현재 비밀번호</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="현재 비밀번호 입력"
                    className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#525866] mb-1">새 비밀번호 (4자 이상)</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="새 비밀번호 입력"
                    className="w-full px-3 py-2 text-sm border border-[#D4CEC2] bg-[#FAF8F4] focus:bg-white focus:border-[#163A6B] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#181A1F] hover:bg-[#163A6B] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>비밀번호 변경 저장</span>
                </button>
              </form>

              {statusMsg && (
                <p className="text-xs text-[#163A6B] bg-[#F4F1EA] border border-[#E6E1D6] px-3 py-2">
                  {statusMsg}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
