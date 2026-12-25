import { FALLBACK_DATA } from './data/fallback';
import type {
  AdminStats,
  ContactMessage,
  ContactPayload,
  PortfolioPayload,
  Profile,
  Project,
  Skill,
} from './types';

const KEYS = {
  portfolio: 'nv_portfolio_data_v1',
  messages: 'nv_portfolio_messages_v1',
  adminEmail: 'nv_portfolio_admin_email_v1',
  adminPassHash: 'nv_portfolio_admin_pass_hash_v1',
  adminSession: 'nv_portfolio_admin_session_v1',
} as const;

const DEFAULT_ADMIN_EMAIL = 'admin@nuvaminfotech.com';
const DEFAULT_ADMIN_PASS = 'ChangeMe123!';

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error('Browser storage quota exceeded. Try a smaller image or external image URL.');
  }
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

async function sha256(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic digest if Web Crypto is unavailable in an insecure context
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv_${(h >>> 0).toString(16)}`;
}

function ensureIds(data: PortfolioPayload): PortfolioPayload {
  return {
    profile: { ...data.profile, _id: data.profile._id || 'profile_main' },
    skills: data.skills.map((s, idx) => ({
      ...s,
      _id: s._id || `skill_${idx + 1}_${s.iconKey}`,
    })),
    projects: data.projects.map((p, idx) => ({
      ...p,
      _id: p._id || `proj_${idx + 1}_${p.slug}`,
    })),
  };
}

export function loadPortfolio(): PortfolioPayload {
  const stored = safeReadJson<PortfolioPayload | null>(KEYS.portfolio, null);
  if (stored && stored.profile && Array.isArray(stored.skills) && Array.isArray(stored.projects)) {
    return ensureIds(stored);
  }
  const seeded = ensureIds(structuredClone(FALLBACK_DATA));
  safeWriteJson(KEYS.portfolio, seeded);
  return seeded;
}

function savePortfolio(data: PortfolioPayload): PortfolioPayload {
  const normalized = ensureIds(data);
  safeWriteJson(KEYS.portfolio, normalized);
  return normalized;
}

export function resetPortfolioToDefaults(): PortfolioPayload {
  const seeded = ensureIds(structuredClone(FALLBACK_DATA));
  safeWriteJson(KEYS.portfolio, seeded);
  return seeded;
}

export function filterProjects(tag?: string): Project[] {
  const { projects } = loadPortfolio();
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  if (!tag || tag === 'all') return sorted;
  return sorted.filter((p) => p.tags.includes(tag as 'coded' | 'designed'));
}

// Contact inquiries stored locally in browser
export function loadMessages(status?: string): ContactMessage[] {
  const list = safeReadJson<ContactMessage[]>(KEYS.messages, []);
  const sorted = [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  if (!status || status === 'all') return sorted;
  return sorted.filter((m) => m.status === status);
}

export function saveContactMessage(payload: ContactPayload): { id: string; message: string; createdAt: string } {
  const list = loadMessages();
  const entry: ContactMessage = {
    _id: createId('msg'),
    name: payload.name,
    email: payload.email,
    phone: payload.phone || '',
    message: payload.message,
    status: 'unread',
    createdAt: new Date().toISOString(),
  };
  safeWriteJson(KEYS.messages, [entry, ...list]);
  return {
    id: entry._id,
    message: 'Your message has been saved locally (Static Mode). You can view it inside Admin CMS.',
    createdAt: entry.createdAt,
  };
}

export function updateMessageStatus(id: string, status: 'unread' | 'read' | 'archived'): ContactMessage {
  const list = loadMessages();
  let updated: ContactMessage | undefined;
  const next = list.map((m) => {
    if (m._id === id) {
      updated = { ...m, status };
      return updated;
    }
    return m;
  });
  if (!updated) throw new Error('Message not found.');
  safeWriteJson(KEYS.messages, next);
  return updated;
}

export function deleteMessage(id: string): void {
  const list = loadMessages();
  safeWriteJson(
    KEYS.messages,
    list.filter((m) => m._id !== id)
  );
}

// Admin Auth (local static mode)
async function getAdminPassHash(): Promise<string> {
  const existing = localStorage.getItem(KEYS.adminPassHash);
  if (existing) return existing;
  const initialHash = await sha256(DEFAULT_ADMIN_PASS);
  localStorage.setItem(KEYS.adminPassHash, initialHash);
  return initialHash;
}

export function getAdminEmail(): string {
  return localStorage.getItem(KEYS.adminEmail) || DEFAULT_ADMIN_EMAIL;
}

export function hasAdminSession(): boolean {
  return localStorage.getItem(KEYS.adminSession) === 'active';
}

export async function loginAdmin(email: string, password: string): Promise<{ email: string }> {
  const storedEmail = getAdminEmail().toLowerCase();
  const storedHash = await getAdminPassHash();
  const candidateHash = await sha256(password);

  if (email.trim().toLowerCase() !== storedEmail || candidateHash !== storedHash) {
    throw new Error('Invalid email or passcode. Default: admin@nuvaminfotech.com / ChangeMe123!');
  }
  localStorage.setItem(KEYS.adminSession, 'active');
  return { email: storedEmail };
}

export function logoutAdmin(): void {
  localStorage.removeItem(KEYS.adminSession);
}

export async function changeAdminPassword(currentPassword: string, newPassword: string): Promise<string> {
  if (newPassword.length < 8) {
    throw new Error('New passcode must be at least 8 characters.');
  }
  const storedHash = await getAdminPassHash();
  const currentHash = await sha256(currentPassword);
  if (currentHash !== storedHash) {
    throw new Error('Current passcode is incorrect.');
  }
  const nextHash = await sha256(newPassword);
  localStorage.setItem(KEYS.adminPassHash, nextHash);
  return 'Local admin passcode updated successfully.';
}

// Stats & Export / Import
export function getAdminStats(): AdminStats {
  const { projects, skills } = loadPortfolio();
  const messages = loadMessages();
  return {
    dbConnected: true,
    projects: projects.length,
    skills: skills.length,
    messages: {
      total: messages.length,
      unread: messages.filter((m) => m.status === 'unread').length,
      read: messages.filter((m) => m.status === 'read').length,
      archived: messages.filter((m) => m.status === 'archived').length,
    },
  };
}

export function exportBackupBlob(): Blob {
  const data = loadPortfolio();
  const messages = loadMessages();
  const payload = {
    exportedAt: new Date().toISOString(),
    mode: 'static',
    ...data,
    messages,
  };
  return new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
}

export function importBackupJson(jsonText: string): PortfolioPayload {
  const parsed = JSON.parse(jsonText) as Partial<PortfolioPayload> & { messages?: ContactMessage[] };
  if (!parsed.profile || !Array.isArray(parsed.skills) || !Array.isArray(parsed.projects)) {
    throw new Error('Invalid backup JSON. Expected profile, skills, and projects.');
  }
  const saved = savePortfolio({
    profile: parsed.profile,
    skills: parsed.skills,
    projects: parsed.projects,
  });
  if (Array.isArray(parsed.messages)) {
    safeWriteJson(KEYS.messages, parsed.messages);
  }
  return saved;
}

// Profile, Project, Skill CRUD
export function updateProfile(patch: Partial<Profile>): Profile {
  const data = loadPortfolio();
  const updatedProfile: Profile = { ...data.profile, ...patch };
  savePortfolio({ ...data, profile: updatedProfile });
  return updatedProfile;
}

export function createProject(project: Omit<Project, '_id'>): Project {
  const data = loadPortfolio();
  const slug = project.slug.trim().toLowerCase();
  if (data.projects.some((p) => p.slug === slug)) {
    throw new Error('A project with this slug already exists.');
  }
  const created: Project = { ...project, slug, _id: createId('proj') };
  savePortfolio({
    ...data,
    projects: [...data.projects, created].sort((a, b) => a.order - b.order),
  });
  return created;
}

export function updateProject(id: string, patch: Partial<Project>): Project {
  const data = loadPortfolio();
  if (patch.slug) {
    const slug = patch.slug.trim().toLowerCase();
    if (data.projects.some((p) => p.slug === slug && p._id !== id)) {
      throw new Error('A project with this slug already exists.');
    }
    patch = { ...patch, slug };
  }
  let updated: Project | undefined;
  const next = data.projects
    .map((p) => {
      if (p._id === id) {
        updated = { ...p, ...patch };
        return updated;
      }
      return p;
    })
    .sort((a, b) => a.order - b.order);

  if (!updated) throw new Error('Project not found.');
  savePortfolio({ ...data, projects: next });
  return updated;
}

export function deleteProject(id: string): void {
  const data = loadPortfolio();
  savePortfolio({
    ...data,
    projects: data.projects.filter((p) => p._id !== id),
  });
}

export function createSkill(skill: Omit<Skill, '_id'>): Skill {
  const data = loadPortfolio();
  const created: Skill = { ...skill, _id: createId('skill') };
  savePortfolio({
    ...data,
    skills: [...data.skills, created].sort((a, b) => a.order - b.order),
  });
  return created;
}

export function updateSkill(id: string, patch: Partial<Skill>): Skill {
  const data = loadPortfolio();
  let updated: Skill | undefined;
  const next = data.skills
    .map((s) => {
      if (s._id === id) {
        updated = { ...s, ...patch };
        return updated;
      }
      return s;
    })
    .sort((a, b) => a.order - b.order);

  if (!updated) throw new Error('Skill not found.');
  savePortfolio({ ...data, skills: next });
  return updated;
}

export function deleteSkill(id: string): void {
  const data = loadPortfolio();
  savePortfolio({
    ...data,
    skills: data.skills.filter((s) => s._id !== id),
  });
}

// Client-side image compression to fit cleanly inside localStorage
export async function compressImageToDataUrl(file: File, maxDimension = 1200): Promise<string> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    throw new Error('Only PNG, JPEG, or WebP images are supported.');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.readAsDataURL(file);
  });

  // Preserve transparent PNGs as PNG if under 1.2 MB, else scale cleanly on canvas
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Invalid image file.'));
    el.src = rawDataUrl;
  });

  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  if (scale === 1 && file.size <= 900 * 1024) {
    return rawDataUrl;
  }

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawDataUrl;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const mime = file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
  return canvas.toDataURL(mime, 0.86);
}
