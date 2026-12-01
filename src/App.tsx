import { useEffect, useState } from 'react';
import { PasswordGate } from './components/PasswordGate';
import { TopNav, AppView } from './components/TopNav';
import { TocView } from './components/TocView';
import { ReaderView } from './components/ReaderView';
import { IndexGlossaryView } from './components/IndexGlossaryView';
import { RevisionLogView } from './components/RevisionLogView';
import { SearchView } from './components/SearchView';
import { PdfDrawer } from './components/PdfDrawer';
import { EditSectionModal } from './components/EditSectionModal';
import { SECTIONS_BY_ID } from './data/allData';
import { DocId, EbookSection, PdfLinkItem, SectionOverride, UserAuditLog } from './types/ebook';

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('kau_ato_unlocked') === 'true';
    } catch {
      return false;
    }
  });
  const [showPasswordHint, setShowPasswordHint] = useState<boolean>(true);
  const [hintPassword, setHintPassword] = useState<string | null>('0000');

  const [activeView, setActiveView] = useState<AppView>('toc');
  const [currentSectionId, setCurrentSectionId] = useState<string>('doc1-cert-overview');
  const [history, setHistory] = useState<string[]>(['doc1-cert-overview']);
  const [highlightQuery, setHighlightQuery] = useState<string | undefined>(undefined);

  const [overrides, setOverrides] = useState<Record<string, SectionOverride>>({});
  const [logs, setLogs] = useState<UserAuditLog[]>([]);
  const [pdfLinks, setPdfLinks] = useState<Record<string, PdfLinkItem>>({});

  const [pdfOpen, setPdfOpen] = useState(false);
  const [pdfDocId, setPdfDocId] = useState<DocId>('doc1');
  const [pdfPage, setPdfPage] = useState<number>(1);

  const [editingSection, setEditingSection] = useState<EbookSection | null>(null);

  // Load auth hint config on boot
  useEffect(() => {
    fetch('/api/auth/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.showPasswordHint === 'boolean') {
          setShowPasswordHint(data.showPasswordHint);
          setHintPassword(data.hintPassword ?? null);
        }
      })
      .catch(() => {
        // Fallback defaults already set
      });
  }, []);

  // Load persisted overrides & revision logs once unlocked
  useEffect(() => {
    if (!unlocked) return;
    fetch('/api/ebook-state')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          if (data.overrides) setOverrides(data.overrides);
          if (Array.isArray(data.logs)) setLogs(data.logs);
          if (data.pdfLinks) setPdfLinks(data.pdfLinks);
          if (typeof data.showPasswordHint === 'boolean') {
            setShowPasswordHint(data.showPasswordHint);
          }
        }
      })
      .catch(() => {
        // Silent fallback
      });
  }, [unlocked]);

  const handleUnlock = async (password: string): Promise<{ ok: boolean; message?: string }> => {
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        try {
          sessionStorage.setItem('kau_ato_unlocked', 'true');
        } catch {
          // ignore
        }
        setUnlocked(true);
        return { ok: true };
      }
      return { ok: false, message: data.message || '비밀번호가 일치하지 않습니다.' };
    } catch {
      if (password === '0000') {
        setUnlocked(true);
        return { ok: true };
      }
      return { ok: false, message: '서버 연결에 실패했습니다.' };
    }
  };

  const handleLock = () => {
    try {
      sessionStorage.removeItem('kau_ato_unlocked');
    } catch {
      // ignore
    }
    setUnlocked(false);
    // Refresh hint state for lock screen
    fetch('/api/auth/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.showPasswordHint === 'boolean') {
          setShowPasswordHint(data.showPasswordHint);
          setHintPassword(data.hintPassword ?? null);
        }
      })
      .catch(() => {});
  };

  const handleUpdateSecuritySettings = async (payload: {
    showPasswordHint?: boolean;
    currentPassword?: string;
    newPassword?: string;
  }): Promise<{ ok: boolean; message?: string }> => {
    try {
      const res = await fetch('/api/auth/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setShowPasswordHint(Boolean(data.showPasswordHint));
        setHintPassword(data.hintPassword ?? null);
        return { ok: true };
      }
      return { ok: false, message: data.message || '설정 저장에 실패했습니다.' };
    } catch {
      return { ok: false, message: '서버 통신 오류가 발생했습니다.' };
    }
  };

  const navigateToSection = (sectionId: string, queryToHighlight?: string) => {
    setCurrentSectionId(sectionId);
    setHighlightQuery(queryToHighlight);
    setHistory((prev) =>
      prev[prev.length - 1] === sectionId ? prev : [...prev, sectionId]
    );
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBackHistory = () => {
    if (history.length <= 1) return;
    const nextHistory = history.slice(0, -1);
    const prevId = nextHistory[nextHistory.length - 1];
    setHistory(nextHistory);
    setCurrentSectionId(prevId);
    setHighlightQuery(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPdf = (docId?: DocId, page?: number) => {
    const activeSec = SECTIONS_BY_ID[currentSectionId];
    setPdfDocId(docId ?? activeSec?.docId ?? 'doc1');
    setPdfPage(page ?? activeSec?.pdfPage ?? 1);
    setPdfOpen(true);
  };

  const handleSavePdfLink = async (
    docId: DocId,
    url: string,
    label?: string
  ): Promise<{ ok: boolean; message?: string }> => {
    try {
      const res = await fetch('/api/pdf-links', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docId, url, label }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setPdfLinks(data.pdfLinks || {});
        return { ok: true };
      }
      return { ok: false, message: data.message || '링크 저장에 실패했습니다.' };
    } catch {
      return { ok: false, message: '서버 통신 오류가 발생했습니다.' };
    }
  };

  const handleSaveEdit = async (payload: {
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
  }): Promise<{ ok: boolean; message?: string }> => {
    try {
      const res = await fetch(`/api/sections/${payload.sectionId}/edit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setOverrides((prev) => ({
          ...prev,
          [payload.sectionId]: data.override,
        }));
        setLogs((prev) => [data.logEntry, ...prev]);
        return { ok: true };
      }
      return { ok: false, message: data.message || '저장에 실패했습니다.' };
    } catch {
      return { ok: false, message: '서버 저장 중 오류가 발생했습니다.' };
    }
  };

  const handleResetSection = async (payload: {
    sectionId: string;
    docId: string;
    sectionCode: string;
    sectionTitle: string;
    editorName: string;
    editorRole: string;
    reason: string;
    beforeText: string;
    afterText: string;
  }): Promise<{ ok: boolean; message?: string }> => {
    try {
      const res = await fetch(`/api/sections/${payload.sectionId}/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setOverrides((prev) => {
          const next = { ...prev };
          delete next[payload.sectionId];
          return next;
        });
        setLogs((prev) => [data.logEntry, ...prev]);
        return { ok: true };
      }
      return { ok: false, message: data.message || '복원에 실패했습니다.' };
    } catch {
      return { ok: false, message: '서버 복원 중 오류가 발생했습니다.' };
    }
  };

  if (!unlocked) {
    return (
      <PasswordGate
        showPasswordHint={showPasswordHint}
        hintPassword={hintPassword}
        onUnlock={handleUnlock}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col">
      <TopNav
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPdf={() => handleOpenPdf()}
        onLock={handleLock}
        showPasswordHint={showPasswordHint}
        onUpdateSecuritySettings={handleUpdateSecuritySettings}
        userLogCount={logs.length}
      />

      <main className="flex-1">
        {activeView === 'toc' && (
          <TocView
            onSelectSection={(id) => navigateToSection(id)}
            onOpenPdf={(docId, page) => handleOpenPdf(docId, page)}
            overrides={overrides}
          />
        )}

        {activeView === 'reader' && (
          <ReaderView
            sectionId={currentSectionId}
            history={history}
            overrides={overrides}
            highlightQuery={highlightQuery}
            onSelectSection={(id) => navigateToSection(id)}
            onGoBackHistory={handleGoBackHistory}
            onReturnToToc={() => {
              setActiveView('toc');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPdf={(docId, page) => handleOpenPdf(docId, page)}
            onOpenEditModal={(sec) => setEditingSection(sec)}
          />
        )}

        {activeView === 'index' && (
          <IndexGlossaryView onSelectSection={(id) => navigateToSection(id)} />
        )}

        {activeView === 'revisions' && (
          <RevisionLogView
            logs={logs}
            onSelectSection={(id) => navigateToSection(id)}
          />
        )}

        {activeView === 'search' && (
          <SearchView
            overrides={overrides}
            onSelectSection={(id, q) => navigateToSection(id, q)}
          />
        )}
      </main>

      <footer className="border-t border-[#E6E1D6] bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#525866]">
          <div>
            한국항공대학교 비행교육원 전자규정집 · 지정번호{' '}
            <span className="font-mono-num text-[#181A1F]">1986-ATO-F-001-04</span>
          </div>
          <div className="font-mono-num">
            문서 1(지정서) → 문서 2(훈련운영기준 rev.11) → 문서 3(교육규정 rev.10) → 문서 4(부록 Ver.1)
          </div>
        </div>
      </footer>

      <PdfDrawer
        isOpen={pdfOpen}
        docId={pdfDocId}
        page={pdfPage}
        pdfLinks={pdfLinks}
        onChangeDoc={(docId, page) => {
          setPdfDocId(docId);
          setPdfPage(page ?? 1);
        }}
        onSavePdfLink={handleSavePdfLink}
        onClose={() => setPdfOpen(false)}
      />

      {editingSection && (
        <EditSectionModal
          section={editingSection}
          originalSection={SECTIONS_BY_ID[editingSection.id]}
          hasOverride={Boolean(overrides[editingSection.id])}
          onClose={() => setEditingSection(null)}
          onSaveEdit={handleSaveEdit}
          onResetSection={handleResetSection}
        />
      )}
    </div>
  );
}
