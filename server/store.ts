import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  ARCHIVE_PHOTOS,
  FESTIVALS,
  FESTIVAL_SONGS,
  HERITAGE_PLACES,
  LANGUAGES_DATA,
  ORAL_HISTORIES,
  PERFORMING_ARTS,
  TIMELINE_EVENTS,
} from '../src/data/karavaliData';
import type {
  CommunityContribution,
  HeritagePlace,
  LanguageCode,
  UserProfile,
} from '../src/types/heritage';

interface StoredUser extends UserProfile {
  passwordHash: string;
}

export interface IssueReport {
  id: string;
  targetType: string;
  targetId: string;
  targetTitle: string;
  note: string;
  reporterEmail?: string;
  createdAt: string;
  status: 'open' | 'reviewed';
}

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export interface TokenPayload {
  sub: string;
  role: 'visitor' | 'contributor' | 'admin';
  exp: number;
}

export function signToken(payload: Omit<TokenPayload, 'exp'>, ttlSeconds = 60 * 60 * 12): string {
  const fullPayload: TokenPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const body = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function verifyToken(token: string): TokenPayload | null {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as TokenPayload;
    if (!parsed.sub || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

class HeritageStore {
  public places: HeritagePlace[] = [...HERITAGE_PLACES];
  public festivals = [...FESTIVALS];
  public arts = [...PERFORMING_ARTS];
  public festivalSongs = [...FESTIVAL_SONGS];
  public languages = [...LANGUAGES_DATA];
  public archive = [...ARCHIVE_PHOTOS];
  public oralHistories = [...ORAL_HISTORIES];
  public timeline = [...TIMELINE_EVENTS];

  private readonly usersFilePath = path.resolve(process.cwd(), '.data', 'users.json');
  public users: StoredUser[] = this.loadUsersFromDisk();
  public contributions: CommunityContribution[] = [
    {
      id: 'contrib-sample-01',
      type: 'Local Story',
      title: 'Memory of Mangalore Tile Kilns along Gurupura Bank',
      placeName: 'Boloor & Old Bunder, Mangaluru',
      category: 'Maritime & Trade',
      yearOrDate: 'Mid-20th Century Family Recollection',
      sourceCitation: 'Family recollection submitted by R. Alva, Mangaluru',
      description:
        'Describes how red clay was transported by wooden barges along the river to brick-and-tile factories near Boloor and Morgan’s Gate.',
      contributorName: 'Raghavendra Alva',
      copyrightConfirmed: true,
      status: 'approved',
      reviewNote: 'Verified historical context; approved for community exhibition.',
      createdAt: '2026-11-18T09:15:00.000Z',
    },
    {
      id: 'contrib-sample-02',
      type: 'Historical Photograph',
      title: 'Moodbidri Jain Pet Car Festival Lamp Procession (Archival Scan)',
      placeName: 'Moodbidri',
      category: 'Festivals',
      yearOrDate: 'Date unknown (Family album)',
      sourceCitation: 'Submitted by Kusuma Jain family archive',
      description:
        'Awaiting curator scan verification and source attribution review before public archive display.',
      contributorName: 'Kusuma Jain',
      copyrightConfirmed: true,
      status: 'pending',
      createdAt: '2026-11-28T14:20:00.000Z',
    },
  ];
  public issueReports: IssueReport[] = [];

  private claimedAdminPasswordHash: string | null = null;
  private passwordResetRequests = new Map<string, { code: string; expiresAt: number }>();

  public isEnvAdminPasscodeConfigured(): boolean {
    return Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
  }

  public isAdminClaimed(): boolean {
    return this.isEnvAdminPasscodeConfigured() || this.claimedAdminPasswordHash !== null;
  }

  public claimInitialAdmin(passcode: string): boolean {
    if (this.isAdminClaimed()) return false;
    this.claimedAdminPasswordHash = hashPassword(passcode);
    return true;
  }

  public verifyAdminCredential(passcode: string): boolean {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      const a = Buffer.from(passcode);
      const b = Buffer.from(envPass);
      return a.length === b.length && crypto.timingSafeEqual(a, b);
    }
    if (this.claimedAdminPasswordHash) {
      return verifyPassword(passcode, this.claimedAdminPasswordHash);
    }
    return false;
  }

  public findUserByEmail(email: string): StoredUser | undefined {
    return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  public findUserById(id: string): StoredUser | undefined {
    return this.users.find((u) => u.id === id);
  }

  private loadUsersFromDisk(): StoredUser[] {
    try {
      if (!fs.existsSync(this.usersFilePath)) return [];
      const raw = fs.readFileSync(this.usersFilePath, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public saveUsersToDisk(): void {
    try {
      const dir = path.dirname(this.usersFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.usersFilePath, JSON.stringify(this.users, null, 2), 'utf8');
    } catch {
      // Non-fatal fallback to memory if filesystem is read-only
    }
  }

  public createUser(name: string, email: string, password: string, preferredLanguage: LanguageCode = 'en'): UserProfile {
    const user: StoredUser = {
      id: `usr-${crypto.randomUUID()}`,
      name,
      email: email.toLowerCase(),
      role: 'contributor',
      passwordHash: hashPassword(password),
      favourites: ['saavira-kambada-basadi', 'mangaladevi-temple'],
      favouriteFestivals: ['kambala'],
      savedTrails: ['trail-moodbidri-basadi'],
      recentlyViewed: ['saavira-kambada-basadi'],
      preferredLanguage,
      preferredTheme: 'light',
    };
    this.users.push(user);
    this.saveUsersToDisk();
    return this.sanitizeUser(user);
  }

  public sanitizeUser(u: StoredUser): UserProfile {
    const { passwordHash: _ignored, ...profile } = u;
    return profile;
  }

  public createPasswordReset(email: string): string | null {
    const user = this.findUserByEmail(email);
    if (!user) return null;
    const code = crypto.randomInt(100000, 999999).toString();
    this.passwordResetRequests.set(email.toLowerCase(), {
      code,
      expiresAt: Date.now() + 15 * 60 * 1000,
    });
    return code;
  }

  public resetPasswordWithCode(email: string, code: string, newPassword: string): boolean {
    const entry = this.passwordResetRequests.get(email.toLowerCase());
    if (!entry || entry.expiresAt < Date.now() || entry.code !== code) return false;
    const user = this.findUserByEmail(email);
    if (!user) return false;
    user.passwordHash = hashPassword(newPassword);
    this.passwordResetRequests.delete(email.toLowerCase());
    this.saveUsersToDisk();
    return true;
  }
}

export const store = new HeritageStore();
