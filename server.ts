import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface SectionOverride {
  sectionId: string;
  summary: string;
  content: string[];
  updatedAt: string;
  updatedBy: string;
}

interface UserAuditLog {
  id: string;
  timestamp: string;
  editorName: string;
  editorRole: string;
  docId: string;
  sectionId: string;
  sectionCode: string;
  sectionTitle: string;
  changeType: string;
  reason: string;
  beforeText: string;
  afterText: string;
}

interface PdfLinkItem {
  url: string;
  label?: string;
  updatedAt?: string;
}

interface PersistedState {
  password: string;
  showPasswordHint: boolean;
  overrides: Record<string, SectionOverride>;
  logs: UserAuditLog[];
  pdfLinks: Record<string, PdfLinkItem>;
}

const DATA_DIR = path.resolve(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'ebook-state.json');

const DEFAULT_STATE: PersistedState = {
  password: process.env.EBOOK_PASSWORD || '0000',
  showPasswordHint: true,
  overrides: {},
  logs: [],
  pdfLinks: {},
};

function loadState(): PersistedState {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STATE_FILE)) {
      fs.writeFileSync(STATE_FILE, JSON.stringify(DEFAULT_STATE, null, 2), 'utf-8');
      return { ...DEFAULT_STATE, overrides: {}, logs: [] };
    }
    const raw = fs.readFileSync(STATE_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      password: typeof parsed.password === 'string' && parsed.password.length > 0 ? parsed.password : '0000',
      showPasswordHint: typeof parsed.showPasswordHint === 'boolean' ? parsed.showPasswordHint : true,
      overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      pdfLinks: parsed.pdfLinks && typeof parsed.pdfLinks === 'object' ? parsed.pdfLinks : {},
    };
  } catch (err) {
    console.error('Failed to load ebook state:', err);
    return { ...DEFAULT_STATE, overrides: {}, logs: [], pdfLinks: {} };
  }
}

function saveState(state: PersistedState): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Serve public assets explicitly so PDFs in /public/assets/aistudio always resolve
  app.use('/assets', express.static(path.resolve(__dirname, 'public', 'assets')));

  app.get('/api/auth/config', (_req, res) => {
    const state = loadState();
    res.json({
      showPasswordHint: state.showPasswordHint,
      hintPassword: state.showPasswordHint ? state.password : null,
    });
  });

  app.post('/api/auth', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    const state = loadState();
    if (password === state.password) {
      res.json({ ok: true });
      return;
    }
    res.status(401).json({ ok: false, message: '비밀번호가 일치하지 않습니다.' });
  });

  app.put('/api/auth/settings', (req, res) => {
    const state = loadState();
    const { showPasswordHint, newPassword, currentPassword } = req.body ?? {};

    if (typeof currentPassword === 'string' && currentPassword !== state.password) {
      res.status(401).json({ ok: false, message: '현재 비밀번호가 올바르지 않습니다.' });
      return;
    }

    if (typeof showPasswordHint === 'boolean') {
      state.showPasswordHint = showPasswordHint;
    }

    if (typeof newPassword === 'string' && newPassword.trim().length >= 4) {
      state.password = newPassword.trim();
    }

    saveState(state);
    res.json({
      ok: true,
      showPasswordHint: state.showPasswordHint,
      hintPassword: state.showPasswordHint ? state.password : null,
    });
  });

  app.get('/api/ebook-state', (_req, res) => {
    const state = loadState();
    res.json({
      showPasswordHint: state.showPasswordHint,
      overrides: state.overrides,
      logs: state.logs,
      pdfLinks: state.pdfLinks,
    });
  });

  app.put('/api/pdf-links', (req, res) => {
    const { docId, url, label } = req.body ?? {};
    const allowedDocs = new Set(['doc1', 'doc2', 'doc3', 'doc4']);
    if (typeof docId !== 'string' || !allowedDocs.has(docId)) {
      res.status(400).json({ ok: false, message: '올바른 문서 ID가 아닙니다.' });
      return;
    }

    const trimmedUrl = typeof url === 'string' ? url.trim() : '';
    if (trimmedUrl.length > 0) {
      try {
        const parsed = new URL(trimmedUrl);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          res.status(400).json({ ok: false, message: 'http:// 또는 https:// 로 시작하는 URL만 등록할 수 있습니다.' });
          return;
        }
      } catch {
        res.status(400).json({ ok: false, message: '올바른 URL 형식을 입력해 주세요.' });
        return;
      }
    }

    const state = loadState();
    if (!trimmedUrl) {
      delete state.pdfLinks[docId];
    } else {
      state.pdfLinks[docId] = {
        url: trimmedUrl,
        label: typeof label === 'string' ? label.trim() : '',
        updatedAt: new Date().toISOString(),
      };
    }
    saveState(state);

    res.json({
      ok: true,
      pdfLinks: state.pdfLinks,
    });
  });

  app.post('/api/sections/:sectionId/edit', (req, res) => {
    const { sectionId } = req.params;
    const {
      docId,
      sectionCode,
      sectionTitle,
      summary,
      content,
      editorName,
      editorRole,
      changeType,
      reason,
      beforeText,
      afterText,
    } = req.body ?? {};

    if (
      typeof editorName !== 'string' ||
      !editorName.trim() ||
      !Array.isArray(content) ||
      typeof summary !== 'string'
    ) {
      res.status(400).json({ ok: false, message: '수정자 성명과 수정 내용을 모두 입력해 주세요.' });
      return;
    }

    const state = loadState();
    const now = new Date().toISOString();

    const override: SectionOverride = {
      sectionId,
      summary: summary.trim(),
      content: content.map((item: unknown) => String(item)),
      updatedAt: now,
      updatedBy: editorName.trim(),
    };

    const logEntry: UserAuditLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: now,
      editorName: editorName.trim(),
      editorRole: typeof editorRole === 'string' && editorRole.trim() ? editorRole.trim() : '담당자',
      docId: typeof docId === 'string' ? docId : 'doc3',
      sectionId,
      sectionCode: typeof sectionCode === 'string' ? sectionCode : sectionId,
      sectionTitle: typeof sectionTitle === 'string' ? sectionTitle : sectionId,
      changeType: typeof changeType === 'string' && changeType.trim() ? changeType.trim() : '내용 수정',
      reason: typeof reason === 'string' && reason.trim() ? reason.trim() : '내용 현행화',
      beforeText: typeof beforeText === 'string' ? beforeText : '',
      afterText: typeof afterText === 'string' ? afterText : '',
    };

    state.overrides[sectionId] = override;
    state.logs = [logEntry, ...state.logs];
    saveState(state);

    res.json({
      ok: true,
      override,
      logEntry,
    });
  });

  app.post('/api/sections/:sectionId/reset', (req, res) => {
    const { sectionId } = req.params;
    const {
      docId,
      sectionCode,
      sectionTitle,
      editorName,
      editorRole,
      reason,
      beforeText,
      afterText,
    } = req.body ?? {};

    const state = loadState();
    const now = new Date().toISOString();

    delete state.overrides[sectionId];

    const logEntry: UserAuditLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: now,
      editorName: typeof editorName === 'string' && editorName.trim() ? editorName.trim() : '관리자',
      editorRole: typeof editorRole === 'string' && editorRole.trim() ? editorRole.trim() : '규정관리',
      docId: typeof docId === 'string' ? docId : 'doc3',
      sectionId,
      sectionCode: typeof sectionCode === 'string' ? sectionCode : sectionId,
      sectionTitle: typeof sectionTitle === 'string' ? sectionTitle : sectionId,
      changeType: '원문 복원',
      reason: typeof reason === 'string' && reason.trim() ? reason.trim() : '공식 원문 기준으로 복원',
      beforeText: typeof beforeText === 'string' ? beforeText : '',
      afterText: typeof afterText === 'string' ? afterText : '',
    };

    state.logs = [logEntry, ...state.logs];
    saveState(state);

    res.json({
      ok: true,
      logEntry,
    });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KAU ATO E-Book server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
