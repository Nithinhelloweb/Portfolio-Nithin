import type { AdminStats, ContactMessage, ContactPayload, PortfolioPayload, Profile, Project, Skill } from './types';

const API_BASE = '/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (res.status === 204) {
    return undefined as T;
  }

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const details = Array.isArray(data.details)
      ? (data.details as Array<{ message?: string }>).map((d) => d.message).filter(Boolean).join(' ')
      : '';
    const message = details || (typeof data.error === 'string' ? data.error : `Request failed (${res.status})`);
    throw new Error(message);
  }
  return data as T;
}

export function fetchPortfolio(): Promise<PortfolioPayload> {
  return request<PortfolioPayload>('/portfolio');
}

export function fetchProjects(tag?: string): Promise<Project[]> {
  const query = tag && tag !== 'all' ? `?tag=${encodeURIComponent(tag)}` : '';
  return request<Project[]>(`/projects${query}`);
}

export function submitContact(payload: ContactPayload): Promise<{ id: string; message: string; createdAt: string }> {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// Admin API
export function adminLogin(
  email: string,
  password: string
): Promise<{ token: string; admin: { id: string; email: string; name: string } }> {
  return request('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

function authHeader(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}` };
}

export function adminFetchStats(token: string): Promise<AdminStats> {
  return request('/admin/stats', { headers: authHeader(token) });
}

export function adminChangePassword(
  token: string,
  currentPassword: string,
  newPassword: string
): Promise<{ message: string }> {
  return request('/admin/change-password', {
    method: 'POST',
    headers: authHeader(token),
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}

export async function adminExportBackup(token: string): Promise<Blob> {
  const res = await fetch(`${API_BASE}/admin/export`, { headers: authHeader(token) });
  if (!res.ok) {
    throw new Error('Failed to export backup');
  }
  return res.blob();
}

export function adminUploadImage(
  token: string,
  dataUrl: string,
  filename?: string
): Promise<{ url: string; size: number }> {
  return request('/admin/upload', {
    method: 'POST',
    headers: authHeader(token),
    body: JSON.stringify({ dataUrl, filename }),
  });
}

export function adminUpdateProfile(token: string, patch: Partial<Profile>): Promise<Profile> {
  return request('/admin/profile', {
    method: 'PATCH',
    headers: authHeader(token),
    body: JSON.stringify(patch),
  });
}

export function adminFetchMessages(token: string, status?: string): Promise<ContactMessage[]> {
  const query = status && status !== 'all' ? `?status=${encodeURIComponent(status)}` : '';
  return request(`/admin/messages${query}`, { headers: authHeader(token) });
}

export function adminUpdateMessageStatus(
  token: string,
  id: string,
  status: 'unread' | 'read' | 'archived'
): Promise<ContactMessage> {
  return request(`/admin/messages/${id}`, {
    method: 'PATCH',
    headers: authHeader(token),
    body: JSON.stringify({ status }),
  });
}

export function adminDeleteMessage(token: string, id: string): Promise<void> {
  return request(`/admin/messages/${id}`, {
    method: 'DELETE',
    headers: authHeader(token),
  });
}

export function adminCreateProject(token: string, project: Omit<Project, '_id'>): Promise<Project> {
  return request('/admin/projects', {
    method: 'POST',
    headers: authHeader(token),
    body: JSON.stringify(project),
  });
}

export function adminUpdateProject(token: string, id: string, project: Partial<Project>): Promise<Project> {
  return request(`/admin/projects/${id}`, {
    method: 'PUT',
    headers: authHeader(token),
    body: JSON.stringify(project),
  });
}

export function adminDeleteProject(token: string, id: string): Promise<void> {
  return request(`/admin/projects/${id}`, {
    method: 'DELETE',
    headers: authHeader(token),
  });
}

export function adminCreateSkill(token: string, skill: Omit<Skill, '_id'>): Promise<Skill> {
  return request('/admin/skills', {
    method: 'POST',
    headers: authHeader(token),
    body: JSON.stringify(skill),
  });
}

export function adminUpdateSkill(token: string, id: string, skill: Partial<Skill>): Promise<Skill> {
  return request(`/admin/skills/${id}`, {
    method: 'PUT',
    headers: authHeader(token),
    body: JSON.stringify(skill),
  });
}

export function adminDeleteSkill(token: string, id: string): Promise<void> {
  return request(`/admin/skills/${id}`, {
    method: 'DELETE',
    headers: authHeader(token),
  });
}
