import express, { NextFunction, Request, Response } from 'express';
import path from 'node:path';
import crypto from 'node:crypto';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import {
  store,
  verifyPassword,
  signToken,
  verifyToken,
  TokenPayload,
} from './server/store';
import type { CommunityContribution, HeritagePlace, LanguageCode } from './src/types/heritage';

dotenv.config();

const app = express();
app.use(express.json({ limit: '5mb' }));

interface AuthRequest extends Request {
  auth?: TokenPayload;
}

function extractBearer(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim();
}

function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = extractBearer(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  req.auth = payload;
  next();
}

function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  const token = extractBearer(req);
  if (!token) {
    res.status(401).json({ error: 'Curator admin authorization required.' });
    return;
  }
  const payload = verifyToken(token);
  if (!payload || payload.role !== 'admin') {
    res.status(403).json({ error: 'Curator admin privileges required.' });
    return;
  }
  req.auth = payload;
  next();
}

function cleanStr(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isSafeImageDataUrl(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  return /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(val) && val.length <= 2_500_000;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Digital Heritage System (Moodbidre & Manglore) API' });
});

// Public catalog endpoint
app.get('/api/catalog', (_req, res) => {
  res.json({
    places: store.places,
    festivals: store.festivals,
    arts: store.arts,
    festivalSongs: store.festivalSongs,
    languages: store.languages,
    archive: store.archive,
    oralHistories: store.oralHistories,
    timeline: store.timeline,
    approvedContributions: store.contributions.filter((c) => c.status === 'approved'),
  });
});

// User registration
app.post('/api/auth/register', (req, res) => {
  const name = cleanStr(req.body?.name, 80);
  const email = cleanStr(req.body?.email, 120).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const preferredLanguage: LanguageCode = req.body?.preferredLanguage === 'kn' ? 'kn' : 'en';

  if (name.length < 2) {
    res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (password.length < 8) {
    res.status(400).json({ error: 'Password must be at least 8 characters.' });
    return;
  }
  if (store.findUserByEmail(email)) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const user = store.createUser(name, email, password, preferredLanguage);
  const token = signToken({ sub: user.id, role: user.role });
  res.status(201).json({ user, token });
});

// User login
app.post('/api/auth/login', (req, res) => {
  const email = cleanStr(req.body?.email, 120).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const user = store.findUserByEmail(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = signToken({ sub: user.id, role: user.role });
  res.json({ user: store.sanitizeUser(user), token });
});

// Forgot password initiation & reset
app.post('/api/auth/forgot-password', (req, res) => {
  const email = cleanStr(req.body?.email, 120).toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: 'Please provide a valid registered email.' });
    return;
  }
  const resetCode = store.createPasswordReset(email);
  if (!resetCode) {
    // Do not leak whether email exists; give clear neutral guidance
    res.json({
      message: 'If an account matches this email, a verification code has been generated.',
      demoVerificationHint: null,
    });
    return;
  }
  res.json({
    message: 'Password reset code generated. Enter the 6-digit verification code below to set a new password.',
    demoVerificationHint: resetCode,
  });
});

app.post('/api/auth/reset-password', (req, res) => {
  const email = cleanStr(req.body?.email, 120).toLowerCase();
  const code = cleanStr(req.body?.code, 12);
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
  if (newPassword.length < 8) {
    res.status(400).json({ error: 'New password must be at least 8 characters.' });
    return;
  }
  const ok = store.resetPasswordWithCode(email, code, newPassword);
  if (!ok) {
    res.status(400).json({ error: 'Invalid or expired verification code.' });
    return;
  }
  res.json({ message: 'Password updated successfully. You may now sign in.' });
});

// Current authenticated user profile
app.get('/api/auth/me', requireAuth, (req: AuthRequest, res) => {
  const user = store.findUserById(req.auth!.sub);
  if (!user) {
    res.status(404).json({ error: 'Account not found.' });
    return;
  }
  const userContributions = store.contributions.filter(
    (c) => c.contributorEmail?.toLowerCase() === user.email.toLowerCase(),
  );
  res.json({ user: store.sanitizeUser(user), contributions: userContributions });
});

// Update user preferences & favourites
app.patch('/api/auth/preferences', requireAuth, (req: AuthRequest, res) => {
  const user = store.findUserById(req.auth!.sub);
  if (!user) {
    res.status(404).json({ error: 'Account not found.' });
    return;
  }
  if (Array.isArray(req.body?.favourites)) {
    user.favourites = req.body.favourites.filter((v: unknown) => typeof v === 'string').slice(0, 100);
  }
  if (Array.isArray(req.body?.favouriteFestivals)) {
    user.favouriteFestivals = req.body.favouriteFestivals.filter((v: unknown) => typeof v === 'string').slice(0, 50);
  }
  if (Array.isArray(req.body?.savedTrails)) {
    user.savedTrails = req.body.savedTrails.filter((v: unknown) => typeof v === 'string').slice(0, 30);
  }
  if (Array.isArray(req.body?.recentlyViewed)) {
    user.recentlyViewed = req.body.recentlyViewed.filter((v: unknown) => typeof v === 'string').slice(0, 20);
  }
  if (req.body?.preferredLanguage === 'en' || req.body?.preferredLanguage === 'kn') {
    user.preferredLanguage = req.body.preferredLanguage;
  }
  if (req.body?.preferredTheme === 'light' || req.body?.preferredTheme === 'dark') {
    user.preferredTheme = req.body.preferredTheme;
  }
  store.saveUsersToDisk();
  res.json({ user: store.sanitizeUser(user) });
});

// Submit a community contribution (always enters pending state for curator review)
app.post('/api/contributions', (req, res) => {
  const type = cleanStr(req.body?.type, 60) as CommunityContribution['type'];
  const title = cleanStr(req.body?.title, 140);
  const placeName = cleanStr(req.body?.placeName, 120);
  const category = cleanStr(req.body?.category, 80);
  const yearOrDate = cleanStr(req.body?.yearOrDate, 80) || 'Date unknown';
  const sourceCitation = cleanStr(req.body?.sourceCitation, 240);
  const description = cleanStr(req.body?.description, 2500);
  const contributorName = cleanStr(req.body?.contributorName, 80);
  const contributorEmail = cleanStr(req.body?.contributorEmail, 120);
  const copyrightConfirmed = req.body?.copyrightConfirmed === true;
  const attachmentName = cleanStr(req.body?.attachmentName, 120) || undefined;
  const attachmentPreviewData = isSafeImageDataUrl(req.body?.attachmentPreviewData)
    ? req.body.attachmentPreviewData
    : undefined;

  if (!type || title.length < 4 || !placeName || !sourceCitation || description.length < 15 || !contributorName) {
    res.status(400).json({
      error: 'Please complete title, place, source citation, description (min 15 chars), and contributor name.',
    });
    return;
  }
  if (!copyrightConfirmed) {
    res.status(400).json({
      error: 'You must confirm copyright ownership or archival permission before submitting.',
    });
    return;
  }

  const item: CommunityContribution = {
    id: `contrib-${crypto.randomUUID()}`,
    type,
    title,
    placeName,
    category: category || 'Cultural Heritage',
    yearOrDate,
    sourceCitation,
    description,
    contributorName,
    contributorEmail: contributorEmail || undefined,
    copyrightConfirmed,
    attachmentName,
    attachmentPreviewData,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  store.contributions.unshift(item);
  res.status(201).json({ contribution: item });
});

// Report incorrect historical or visitor info
app.post('/api/report-issue', (req, res) => {
  const targetType = cleanStr(req.body?.targetType, 40);
  const targetId = cleanStr(req.body?.targetId, 80);
  const targetTitle = cleanStr(req.body?.targetTitle, 140);
  const note = cleanStr(req.body?.note, 1000);
  const reporterEmail = cleanStr(req.body?.reporterEmail, 120) || undefined;

  if (!targetId || note.length < 8) {
    res.status(400).json({ error: 'Please describe the correction (at least 8 characters).' });
    return;
  }

  const report = {
    id: `rep-${crypto.randomUUID()}`,
    targetType: targetType || 'heritage',
    targetId,
    targetTitle,
    note,
    reporterEmail,
    createdAt: new Date().toISOString(),
    status: 'open' as const,
  };
  store.issueReports.unshift(report);
  res.status(201).json({ report });
});

// Curator Admin status, first-run claim, login & moderation
app.get('/api/admin/status', (_req, res) => {
  res.json({
    adminConfigured: store.isAdminClaimed(),
    envPasscodeActive: store.isEnvAdminPasscodeConfigured(),
  });
});

app.post('/api/admin/claim', (req, res) => {
  if (store.isAdminClaimed()) {
    res.status(409).json({ error: 'Curator admin access has already been claimed. Please sign in.' });
    return;
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
  if (passcode.length < 8) {
    res.status(400).json({ error: 'Please choose an admin passcode of at least 8 characters.' });
    return;
  }
  const ok = store.claimInitialAdmin(passcode);
  if (!ok) {
    res.status(409).json({ error: 'Unable to claim admin access.' });
    return;
  }
  const token = signToken({ sub: 'curator-admin', role: 'admin' });
  res.status(201).json({ token, message: 'Curator admin passcode claimed for this server session.' });
});

app.post('/api/admin/login', (req, res) => {
  if (!store.isAdminClaimed()) {
    res.status(400).json({ error: 'Admin passcode is not set up yet. Complete first-run setup first.' });
    return;
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
  if (!store.verifyAdminCredential(passcode)) {
    res.status(401).json({ error: 'Incorrect curator admin passcode.' });
    return;
  }
  const token = signToken({ sub: 'curator-admin', role: 'admin' });
  res.json({ token });
});

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  res.json({
    stats: {
      placesCount: store.places.length,
      festivalsCount: store.festivals.length,
      archiveCount: store.archive.length,
      oralHistoriesCount: store.oralHistories.length,
      pendingContributions: store.contributions.filter((c) => c.status === 'pending').length,
      approvedContributions: store.contributions.filter((c) => c.status === 'approved').length,
      registeredUsers: store.users.length,
      openIssueReports: store.issueReports.filter((r) => r.status === 'open').length,
    },
    contributions: store.contributions,
    issueReports: store.issueReports,
    users: store.users.map((u) => store.sanitizeUser(u)),
  });
});

app.patch('/api/admin/contributions/:id', requireAdmin, (req, res) => {
  const id = req.params.id;
  const status = req.body?.status;
  const reviewNote = cleanStr(req.body?.reviewNote, 400);
  if (status !== 'approved' && status !== 'rejected' && status !== 'pending') {
    res.status(400).json({ error: 'Invalid status value.' });
    return;
  }
  const item = store.contributions.find((c) => c.id === id);
  if (!item) {
    res.status(404).json({ error: 'Submission not found.' });
    return;
  }
  item.status = status;
  if (reviewNote) item.reviewNote = reviewNote;
  res.json({ contribution: item });
});

app.post('/api/admin/places', requireAdmin, (req, res) => {
  const name = cleanStr(req.body?.name, 140);
  const nameKn = cleanStr(req.body?.nameKn, 140) || name;
  const district = req.body?.district === 'Moodbidri' ? 'Moodbidri' : 'Mangaluru';
  const category = cleanStr(req.body?.category, 60) as HeritagePlace['category'];
  const summary = cleanStr(req.body?.summary, 500);
  const lat = Number(req.body?.lat);
  const lng = Number(req.body?.lng);
  const source = cleanStr(req.body?.source, 200) || 'Curator Admin Verified Entry';

  if (!name || !summary || Number.isNaN(lat) || Number.isNaN(lng)) {
    res.status(400).json({ error: 'Name, summary, and valid coordinates are required.' });
    return;
  }

  const newPlace: HeritagePlace = {
    id: `place-${crypto.randomUUID().slice(0, 8)}`,
    accessionNumber: `KHE-${district === 'Moodbidri' ? 'MDB' : 'MNG'}-${String(store.places.length + 1).padStart(3, '0')}`,
    name,
    nameKn,
    district,
    category: category || 'Cultural Landmark',
    period: 'Colonial & 19th–20th Century',
    heritageType: 'Architectural',
    established: cleanStr(req.body?.established, 80) || 'Date unknown',
    summary,
    summaryKn: summary,
    history: cleanStr(req.body?.history, 1500) || summary,
    architecture: cleanStr(req.body?.architecture, 800) || 'Coastal Karnataka vernacular and masonry construction.',
    culturalSignificance: 'Documented regional heritage site.',
    coordinates: { lat, lng },
    address: cleanStr(req.body?.address, 200) || `${district}, Dakshina Kannada, Karnataka`,
    openingHours: 'Verify timings locally.',
    visitorInfo: 'Added by portal curator.',
    timeline: [{ year: cleanStr(req.body?.established, 60) || 'Date unknown', event: 'Cataloged in portal.' }],
    relatedFestivals: [],
    nearbyPlaceIds: [],
    sources: [source],
    layerGroup:
      category === 'Jain Basadi'
        ? 'jain'
        : category === 'Temple' || category === 'Well & Tank'
          ? 'temples'
          : category === 'Fort' || category === 'Monument'
            ? 'forts'
            : category === 'Historic Port'
              ? 'ports'
              : 'cultural',
  };
  store.places.push(newPlace);
  res.status(201).json({ place: newPlace });
});

app.delete('/api/admin/places/:id', requireAdmin, (req, res) => {
  const idx = store.places.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Heritage place not found.' });
    return;
  }
  const [removed] = store.places.splice(idx, 1);
  res.json({ deletedId: removed.id });
});

// Server-side Gemini AI Heritage Guide ("Karavali Heritage Guide")
app.post('/api/heritage-guide', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error:
        'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets to enable Karavali Heritage Guide.',
    });
    return;
  }

  const question = cleanStr(req.body?.question, 800);
  const language: LanguageCode = req.body?.language === 'kn' ? 'kn' : 'en';
  if (question.length < 2) {
    res.status(400).json({ error: 'Please enter a heritage question.' });
    return;
  }

  const groundedCatalog = {
    places: store.places.map((p) => ({
      id: p.id,
      name: p.name,
      nameKn: p.nameKn,
      district: p.district,
      category: p.category,
      established: p.established,
      summary: p.summary,
      history: p.history,
      architecture: p.architecture,
      openingHours: p.openingHours,
      coordinates: p.coordinates,
      sources: p.sources,
    })),
    festivals: store.festivals.map((f) => ({
      id: f.id,
      name: f.name,
      nameKn: f.nameKn,
      seasonalTiming: f.seasonalTiming,
      culturalMeaning: f.culturalMeaning,
      sources: f.sources,
    })),
    arts: store.arts.map((a) => ({
      id: a.id,
      artGroup: a.artGroup,
      name: a.name,
      category: a.category,
      description: a.description,
      instruments: a.instruments,
    })),
    festivalSongs: store.festivalSongs.map((s) => ({
      id: s.id,
      title: s.title,
      festivalName: s.festivalName,
      language: s.language,
      instruments: s.instruments,
      culturalContext: s.culturalContext,
    })),
    languages: store.languages.map((l) => ({
      name: l.name,
      writingSystem: l.writingSystem,
      regionAndBackground: l.regionAndBackground,
    })),
  };

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `You are "Karavali Heritage Guide", the official digital museum assistant for Moodbidri and Mangaluru, Karnataka.
STRICT GROUNDING RULES:
1. Answer ONLY using the verified heritage database provided below and well-established historical consensus of Moodbidri and Mangaluru.
2. NEVER invent exact opening hours, ticket prices, phone numbers, dates, or historical facts when uncertain. If something is missing or uncertain, explicitly populate "uncertaintyNote" and state clearly that local verification is recommended.
3. Respond in ${language === 'kn' ? 'Kannada (ಕನ್ನಡ)' : 'English'}.
4. Cite matching place IDs in "citedPlaceIds" and source titles in "citedSources".
5. Keep the answer respectful, clear, and concise (around 90-180 words).

VERIFIED DATABASE:
${JSON.stringify(groundedCatalog)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: question,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: {
              type: Type.STRING,
              description: 'Helpful, accurate cultural/historical answer in the requested language.',
            },
            citedPlaceIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of place IDs from the database referenced in this answer.',
            },
            citedSources: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Verified archive or gazetteer sources supporting the answer.',
            },
            uncertaintyNote: {
              type: Type.STRING,
              description: 'Empty string if fully verified, or a clear notice if exact dates/timings are uncertain.',
            },
            suggestedTrail: {
              type: Type.STRING,
              description: 'Optional brief trail suggestion connecting relevant sites.',
            },
          },
          required: ['answer', 'citedPlaceIds', 'citedSources', 'uncertaintyNote'],
        },
      },
    });

    const rawText = response.text?.trim() || '{}';
    const parsed = JSON.parse(rawText);
    res.json(parsed);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach Gemini heritage service.';
    res.status(502).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Digital Heritage System (Moodbidre & Manglore) running on http://0.0.0.0:${port}`);
  });
}

startServer();
