import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  changeAdminPassword,
  compressImageToDataUrl,
  createProject,
  createSkill,
  deleteMessage,
  deleteProject,
  deleteSkill,
  exportBackupBlob,
  getAdminEmail,
  getAdminStats,
  hasAdminSession,
  importBackupJson,
  loadMessages,
  loginAdmin,
  logoutAdmin,
  resetPortfolioToDefaults,
  updateMessageStatus,
  updateProfile,
  updateProject,
  updateSkill,
} from '../store';
import type {
  AdminStats,
  ContactMessage,
  Profile,
  Project,
  ProjectTag,
  ServiceItem,
  Skill,
  SkillCategory,
  SocialLink,
} from '../types';
import { CloseIcon, SkillIcon } from './Icons';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  onDataChanged: () => void;
}

type TabKey = 'messages' | 'profile' | 'projects' | 'skills' | 'security';
type MsgFilter = 'all' | 'unread' | 'read' | 'archived';

const SKILL_ICON_OPTIONS = [
  'html5',
  'css3',
  'sass',
  'javascript',
  'react',
  'bootstrap',
  'git',
  'figma',
  'nodejs',
  'mysql',
  'mongodb',
  'typescript',
  'flag_uk',
  'flag_es',
  'cpp',
  'c',
];

export function AdminModal({
  open,
  onClose,
  profile,
  skills,
  projects,
  onDataChanged,
}: AdminModalProps) {
  const [signedIn, setSignedIn] = useState<boolean>(() => hasAdminSession());
  const [email, setEmail] = useState(() => getAdminEmail());
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<TabKey>('messages');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [msgFilter, setMsgFilter] = useState<MsgFilter>('all');
  const [msgQuery, setMsgQuery] = useState('');
  const [uploading, setUploading] = useState(false);

  const [draftProfile, setDraftProfile] = useState<Profile>(profile);

  // Project create/edit state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projSlug, setProjSlug] = useState('');
  const [projSubtitle, setProjSubtitle] = useState('coded, designed');
  const [projDesc, setProjDesc] = useState('');
  const [projCaseStudy, setProjCaseStudy] = useState('');
  const [projTags, setProjTags] = useState<ProjectTag[]>(['coded']);
  const [projTechCsv, setProjTechCsv] = useState('React.js, TypeScript');
  const [projImage, setProjImage] = useState('/images/project-eatsome.jpg');
  const [projDemoUrl, setProjDemoUrl] = useState('');
  const [projRepoUrl, setProjRepoUrl] = useState('');
  const [projOrder, setProjOrder] = useState<number>(projects.length + 1);
  const [projFeatured, setProjFeatured] = useState(false);
  const [projDefaultHover, setProjDefaultHover] = useState(false);

  // Skill create/edit state
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillName, setSkillName] = useState('');
  const [skillCategory, setSkillCategory] = useState<SkillCategory>('USING_NOW');
  const [skillIconKey, setSkillIconKey] = useState('react');
  const [skillOrder, setSkillOrder] = useState<number>(1);

  // Passcode change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    setDraftProfile(profile);
  }, [profile]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const refreshAdminData = () => {
    setMessages(loadMessages());
    setStats(getAdminStats());
  };

  useEffect(() => {
    if (!open || !signedIn) return;
    refreshAdminData();
  }, [open, signedIn]);

  const filteredMessages = useMemo(() => {
    const q = msgQuery.trim().toLowerCase();
    return messages.filter((m) => {
      const matchesStatus = msgFilter === 'all' || m.status === msgFilter;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [messages, msgFilter, msgQuery]);

  if (!open) return null;

  const showOk = (text: string) => setStatusMsg({ type: 'ok', text });
  const showErr = (err: unknown, fallback: string) =>
    setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : fallback });

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      await loginAdmin(email, password);
      setSignedIn(true);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setSignedIn(false);
    setMessages([]);
    setStats(null);
    setStatusMsg(null);
  };

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>, onUrl: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMsg(null);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onUrl(dataUrl);
      showOk('Image embedded locally. Click Save to apply.');
    } catch (err) {
      showErr(err, 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    try {
      updateProfile({
        greeting: draftProfile.greeting,
        name: draftProfile.name,
        role: draftProfile.role,
        mobileGreeting: draftProfile.mobileGreeting,
        mobileRole: draftProfile.mobileRole,
        heroImageUrl: draftProfile.heroImageUrl,
        mobileHeroImageUrl: draftProfile.mobileHeroImageUrl,
        logoText: draftProfile.logoText,
        itBerriesTitle: draftProfile.itBerriesTitle,
        itBerriesSummary: draftProfile.itBerriesSummary,
        itBerriesFullText: draftProfile.itBerriesFullText,
        itBerriesLinkUrl: draftProfile.itBerriesLinkUrl,
        aboutHeading: draftProfile.aboutHeading,
        aboutIntro: draftProfile.aboutIntro,
        aboutExpanded: draftProfile.aboutExpanded,
        services: draftProfile.services,
        contactIntro: draftProfile.contactIntro,
        socialLinks: draftProfile.socialLinks,
        footerCopyright: draftProfile.footerCopyright,
      });
      onDataChanged();
      refreshAdminData();
      showOk('All profile changes saved locally.');
    } catch (err) {
      showErr(err, 'Failed to save profile.');
    }
  };

  const updateService = (idx: number, patch: Partial<ServiceItem>) => {
    setDraftProfile((prev) => ({
      ...prev,
      services: prev.services.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const updateSocial = (idx: number, patch: Partial<SocialLink>) => {
    setDraftProfile((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjTitle('');
    setProjSlug('');
    setProjSubtitle('coded, designed');
    setProjDesc('');
    setProjCaseStudy('');
    setProjTags(['coded']);
    setProjTechCsv('React.js, TypeScript');
    setProjImage('/images/project-eatsome.jpg');
    setProjDemoUrl('');
    setProjRepoUrl('');
    setProjOrder(projects.length + 1);
    setProjFeatured(false);
    setProjDefaultHover(false);
  };

  const startEditProject = (p: Project) => {
    setEditingProjectId(p._id || null);
    setProjTitle(p.title);
    setProjSlug(p.slug);
    setProjSubtitle(p.subtitle);
    setProjDesc(p.description);
    setProjCaseStudy(p.fullCaseStudy);
    setProjTags(p.tags.length > 0 ? p.tags : ['coded']);
    setProjTechCsv(p.techStack.join(', '));
    setProjImage(p.imageUrl);
    setProjDemoUrl(p.demoUrl || '');
    setProjRepoUrl(p.repoUrl || '');
    setProjOrder(p.order);
    setProjFeatured(Boolean(p.featured));
    setProjDefaultHover(Boolean(p.defaultHover));
    setStatusMsg(null);
  };

  const toggleProjectTag = (tag: ProjectTag) => {
    setProjTags((prev) =>
      prev.includes(tag)
        ? prev.length > 1
          ? prev.filter((t) => t !== tag)
          : prev
        : [...prev, tag]
    );
  };

  const handleSaveProject = (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const payload = {
      slug: projSlug.trim().toLowerCase(),
      title: projTitle.trim(),
      subtitle: projSubtitle.trim(),
      description: projDesc.trim(),
      fullCaseStudy: projCaseStudy.trim() || projDesc.trim(),
      tags: projTags,
      techStack: projTechCsv
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      imageUrl: projImage.trim(),
      demoUrl: projDemoUrl.trim(),
      repoUrl: projRepoUrl.trim(),
      featured: projFeatured,
      defaultHover: projDefaultHover,
      order: Number(projOrder) || 0,
    };

    try {
      if (editingProjectId) {
        updateProject(editingProjectId, payload);
        showOk('Project updated.');
      } else {
        createProject(payload);
        showOk('Project added.');
      }
      resetProjectForm();
      onDataChanged();
      refreshAdminData();
    } catch (err) {
      showErr(err, 'Failed to save project.');
    }
  };

  const resetSkillForm = () => {
    setEditingSkillId(null);
    setSkillName('');
    setSkillCategory('USING_NOW');
    setSkillIconKey('react');
    setSkillOrder(skills.length + 1);
  };

  const startEditSkill = (s: Skill) => {
    setEditingSkillId(s._id || null);
    setSkillName(s.name.replace(/\n/g, '\\n'));
    setSkillCategory(s.category);
    setSkillIconKey(s.iconKey);
    setSkillOrder(s.order);
    setStatusMsg(null);
  };

  const handleSaveSkill = (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const payload = {
      name: skillName.trim().replace(/\\n/g, '\n'),
      category: skillCategory,
      iconKey: skillIconKey.trim(),
      order: Number(skillOrder) || 0,
    };

    try {
      if (editingSkillId) {
        updateSkill(editingSkillId, payload);
        showOk('Skill updated.');
      } else {
        createSkill(payload);
        showOk('Skill added.');
      }
      resetSkillForm();
      onDataChanged();
      refreshAdminData();
    } catch (err) {
      showErr(err, 'Failed to save skill.');
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    if (newPassword !== confirmPassword) {
      setStatusMsg({ type: 'err', text: 'New passcodes do not match.' });
      return;
    }
    try {
      const msg = await changeAdminPassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      showOk(msg);
    } catch (err) {
      showErr(err, 'Failed to update passcode.');
    }
  };

  const handleExport = () => {
    const blob = exportBackupBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showOk('JSON backup downloaded.');
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMsg(null);
    try {
      const text = await file.text();
      importBackupJson(text);
      onDataChanged();
      refreshAdminData();
      showOk('JSON backup imported successfully.');
    } catch (err) {
      showErr(err, 'Failed to import JSON backup.');
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = () => {
    resetPortfolioToDefaults();
    onDataChanged();
    refreshAdminData();
    showOk('Portfolio content reset to default static data.');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-title"
      onClick={onClose}
    >
      <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-card__close"
          aria-label="Close admin panel"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        <div className="modal-card__body">
          <p className="modal-card__kicker">Static Client-Side CMS (localStorage)</p>
          <h3 id="admin-title" className="modal-card__title">
            PORTFOLIO ADMIN
          </h3>

          {!signedIn ? (
            <form className="admin-form" onSubmit={handleLogin}>
              <label className="admin-label">
                Admin Email
                <input
                  type="email"
                  className="admin-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <label className="admin-label">
                Passcode
                <input
                  type="password"
                  className="admin-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Default: ChangeMe123!"
                  required
                />
              </label>
              <p style={{ fontSize: '0.78rem', color: '#555' }}>
                Static mode stores edits and inquiries inside this browser&apos;s <code>localStorage</code>.
                Use Export/Import JSON in Security to move changes across devices.
              </p>
              {authError && <p className="contact__feedback contact__feedback--error">{authError}</p>}
              <div>
                <button type="submit" className="bar-btn">
                  SIGN IN
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="admin-stats">
                <div className="admin-stat">
                  <span className="admin-stat__label">Mode</span>
                  <strong className="admin-stat__value">STATIC</strong>
                </div>
                <div className="admin-stat">
                  <span className="admin-stat__label">Projects</span>
                  <strong className="admin-stat__value">{stats?.projects ?? projects.length}</strong>
                </div>
                <div className="admin-stat">
                  <span className="admin-stat__label">Skills</span>
                  <strong className="admin-stat__value">{stats?.skills ?? skills.length}</strong>
                </div>
                <div className="admin-stat">
                  <span className="admin-stat__label">Unread</span>
                  <strong className="admin-stat__value">{stats?.messages.unread ?? 0}</strong>
                </div>
              </div>

              <div className="admin-tabs">
                {(['messages', 'profile', 'projects', 'skills', 'security'] as TabKey[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`admin-tab ${tab === t ? 'admin-tab--active' : ''}`}
                    onClick={() => {
                      setTab(t);
                      setStatusMsg(null);
                    }}
                  >
                    {t}
                    {t === 'messages' && (stats?.messages.unread ?? 0) > 0
                      ? ` (${stats?.messages.unread})`
                      : ''}
                  </button>
                ))}
                <button
                  type="button"
                  className="admin-tab"
                  style={{ marginLeft: 'auto' }}
                  onClick={handleLogout}
                >
                  LOG OUT
                </button>
              </div>

              {statusMsg && (
                <p
                  className={`contact__feedback ${
                    statusMsg.type === 'ok'
                      ? 'contact__feedback--success'
                      : 'contact__feedback--error'
                  }`}
                  style={{ marginBottom: 20 }}
                  role="status"
                >
                  {statusMsg.text}
                </p>
              )}

              {tab === 'messages' && (
                <div>
                  <div className="admin-toolbar">
                    <div className="admin-pills">
                      {(['all', 'unread', 'read', 'archived'] as MsgFilter[]).map((f) => (
                        <button
                          key={f}
                          type="button"
                          className={`admin-mini-btn ${
                            msgFilter === f ? 'admin-mini-btn--active' : ''
                          }`}
                          onClick={() => setMsgFilter(f)}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                    <input
                      type="search"
                      className="admin-input admin-search"
                      placeholder="Search name, email, message..."
                      value={msgQuery}
                      onChange={(e) => setMsgQuery(e.target.value)}
                    />
                  </div>

                  <div className="admin-list">
                    {filteredMessages.length === 0 ? (
                      <p>No matching messages.</p>
                    ) : (
                      filteredMessages.map((msg) => (
                        <div key={msg._id} className="admin-item">
                          <div>
                            <div className="admin-item__meta">
                              <strong>{msg.name}</strong> ({msg.email})
                              {msg.phone ? ` · ${msg.phone}` : ''} ·{' '}
                              <span className={`admin-badge admin-badge--${msg.status}`}>
                                {msg.status}
                              </span>
                              {msg.createdAt
                                ? ` · ${new Date(msg.createdAt).toLocaleDateString()}`
                                : ''}
                            </div>
                            <p>{msg.message}</p>
                          </div>
                          <div className="admin-item__actions">
                            {msg.status !== 'read' && (
                              <button
                                type="button"
                                className="admin-mini-btn"
                                onClick={() => {
                                  updateMessageStatus(msg._id, 'read');
                                  refreshAdminData();
                                }}
                              >
                                Read
                              </button>
                            )}
                            {msg.status !== 'unread' && (
                              <button
                                type="button"
                                className="admin-mini-btn"
                                onClick={() => {
                                  updateMessageStatus(msg._id, 'unread');
                                  refreshAdminData();
                                }}
                              >
                                Unread
                              </button>
                            )}
                            {msg.status !== 'archived' && (
                              <button
                                type="button"
                                className="admin-mini-btn"
                                onClick={() => {
                                  updateMessageStatus(msg._id, 'archived');
                                  refreshAdminData();
                                }}
                              >
                                Archive
                              </button>
                            )}
                            <button
                              type="button"
                              className="admin-mini-btn admin-mini-btn--danger"
                              onClick={() => {
                                deleteMessage(msg._id);
                                refreshAdminData();
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {tab === 'profile' && (
                <form className="admin-form" onSubmit={handleSaveProfile}>
                  <h4 className="admin-section-heading">Hero &amp; Brand</h4>
                  <div className="admin-row">
                    <label className="admin-label">
                      Greeting
                      <input
                        className="admin-input"
                        value={draftProfile.greeting}
                        onChange={(e) => setDraftProfile({ ...draftProfile, greeting: e.target.value })}
                      />
                    </label>
                    <label className="admin-label">
                      Logo Monogram
                      <input
                        className="admin-input"
                        maxLength={6}
                        value={draftProfile.logoText}
                        onChange={(e) => setDraftProfile({ ...draftProfile, logoText: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="admin-row">
                    <label className="admin-label">
                      Display Name
                      <input
                        className="admin-input"
                        value={draftProfile.name}
                        onChange={(e) => setDraftProfile({ ...draftProfile, name: e.target.value })}
                      />
                    </label>
                    <label className="admin-label">
                      Role Title
                      <input
                        className="admin-input"
                        value={draftProfile.role}
                        onChange={(e) => setDraftProfile({ ...draftProfile, role: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="admin-row">
                    <label className="admin-label">
                      Mobile Greeting
                      <input
                        className="admin-input"
                        value={draftProfile.mobileGreeting}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, mobileGreeting: e.target.value })
                        }
                      />
                    </label>
                    <label className="admin-label">
                      Mobile Role
                      <input
                        className="admin-input"
                        value={draftProfile.mobileRole}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, mobileRole: e.target.value })
                        }
                      />
                    </label>
                  </div>
                  <div className="admin-row">
                    <label className="admin-label">
                      Hero Portrait URL
                      <input
                        className="admin-input"
                        value={draftProfile.heroImageUrl}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, heroImageUrl: e.target.value })
                        }
                      />
                    </label>
                    <label className="admin-label">
                      Upload New Portrait (PNG/JPG/WebP)
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="admin-input"
                        disabled={uploading}
                        onChange={(e) =>
                          handleUpload(e, (url) =>
                            setDraftProfile((prev) => ({ ...prev, heroImageUrl: url }))
                          )
                        }
                      />
                    </label>
                  </div>

                  <h4 className="admin-section-heading">IT Berries / Featured Banner</h4>
                  <label className="admin-label">
                    Banner Title
                    <input
                      className="admin-input"
                      value={draftProfile.itBerriesTitle}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, itBerriesTitle: e.target.value })
                      }
                    />
                  </label>
                  <label className="admin-label">
                    Summary
                    <textarea
                      className="admin-input"
                      rows={3}
                      value={draftProfile.itBerriesSummary}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, itBerriesSummary: e.target.value })
                      }
                    />
                  </label>
                  <label className="admin-label">
                    Full Modal Text
                    <textarea
                      className="admin-input"
                      rows={3}
                      value={draftProfile.itBerriesFullText}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, itBerriesFullText: e.target.value })
                      }
                    />
                  </label>

                  <h4 className="admin-section-heading">About Me &amp; Services</h4>
                  <label className="admin-label">
                    About Intro
                    <textarea
                      className="admin-input"
                      rows={3}
                      value={draftProfile.aboutIntro}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, aboutIntro: e.target.value })
                      }
                    />
                  </label>
                  <label className="admin-label">
                    Expanded Bio (shown when clicking EXPLORE)
                    <textarea
                      className="admin-input"
                      rows={3}
                      value={draftProfile.aboutExpanded}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, aboutExpanded: e.target.value })
                      }
                    />
                  </label>
                  {draftProfile.services.map((srv, idx) => (
                    <div key={srv.id} className="admin-subbox">
                      <div className="admin-row">
                        <label className="admin-label">
                          Service {idx + 1} Title
                          <input
                            className="admin-input"
                            value={srv.title}
                            onChange={(e) => updateService(idx, { title: e.target.value })}
                          />
                        </label>
                        <label className="admin-label">
                          Service {idx + 1} Description
                          <input
                            className="admin-input"
                            value={srv.description}
                            onChange={(e) => updateService(idx, { description: e.target.value })}
                          />
                        </label>
                      </div>
                    </div>
                  ))}

                  <h4 className="admin-section-heading">Contact, Socials &amp; Footer</h4>
                  <label className="admin-label">
                    Contact Intro
                    <textarea
                      className="admin-input"
                      rows={2}
                      value={draftProfile.contactIntro}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, contactIntro: e.target.value })
                      }
                    />
                  </label>
                  {draftProfile.socialLinks.map((soc, idx) => (
                    <div key={soc.platform} className="admin-row">
                      <label className="admin-label">
                        {soc.platform} Label
                        <input
                          className="admin-input"
                          value={soc.label}
                          onChange={(e) => updateSocial(idx, { label: e.target.value })}
                        />
                      </label>
                      <label className="admin-label">
                        {soc.platform} URL
                        <input
                          className="admin-input"
                          value={soc.url}
                          onChange={(e) => updateSocial(idx, { url: e.target.value })}
                        />
                      </label>
                    </div>
                  ))}
                  <label className="admin-label">
                    Footer Copyright
                    <input
                      className="admin-input"
                      value={draftProfile.footerCopyright}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, footerCopyright: e.target.value })
                      }
                    />
                  </label>

                  <div>
                    <button type="submit" className="bar-btn">
                      SAVE ALL PROFILE SETTINGS
                    </button>
                  </div>
                </form>
              )}

              {tab === 'projects' && (
                <div>
                  <form className="admin-form" onSubmit={handleSaveProject} style={{ marginBottom: 28 }}>
                    <h4 className="admin-section-heading">
                      {editingProjectId ? 'Edit Project' : 'Add New Project'}
                    </h4>
                    <div className="admin-row">
                      <label className="admin-label">
                        Title
                        <input
                          className="admin-input"
                          value={projTitle}
                          onChange={(e) => setProjTitle(e.target.value)}
                          required
                        />
                      </label>
                      <label className="admin-label">
                        Slug (lowercase-hyphens)
                        <input
                          className="admin-input"
                          value={projSlug}
                          onChange={(e) => setProjSlug(e.target.value)}
                          placeholder="my-new-project"
                          required
                        />
                      </label>
                    </div>
                    <div className="admin-row">
                      <label className="admin-label">
                        Subtitle
                        <input
                          className="admin-input"
                          value={projSubtitle}
                          onChange={(e) => setProjSubtitle(e.target.value)}
                          required
                        />
                      </label>
                      <label className="admin-label">
                        Display Order
                        <input
                          type="number"
                          min={0}
                          className="admin-input"
                          value={projOrder}
                          onChange={(e) => setProjOrder(Number(e.target.value))}
                        />
                      </label>
                    </div>

                    <div className="admin-row">
                      <div className="admin-label">
                        Tags (select one or both)
                        <div className="admin-checkbox-row">
                          {(['coded', 'designed'] as ProjectTag[]).map((tag) => (
                            <label key={tag} className="admin-checkbox">
                              <input
                                type="checkbox"
                                checked={projTags.includes(tag)}
                                onChange={() => toggleProjectTag(tag)}
                              />
                              <span>{tag.toUpperCase()}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <label className="admin-label">
                        Tech Stack (comma-separated)
                        <input
                          className="admin-input"
                          value={projTechCsv}
                          onChange={(e) => setProjTechCsv(e.target.value)}
                          placeholder="React.js, TypeScript"
                        />
                      </label>
                    </div>

                    <div className="admin-row">
                      <label className="admin-label">
                        Image URL
                        <input
                          className="admin-input"
                          value={projImage}
                          onChange={(e) => setProjImage(e.target.value)}
                          required
                        />
                      </label>
                      <label className="admin-label">
                        Upload Project Image
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          className="admin-input"
                          disabled={uploading}
                          onChange={(e) => handleUpload(e, setProjImage)}
                        />
                      </label>
                    </div>

                    <div className="admin-row">
                      <label className="admin-label">
                        Demo URL (optional)
                        <input
                          className="admin-input"
                          value={projDemoUrl}
                          onChange={(e) => setProjDemoUrl(e.target.value)}
                          placeholder="https://..."
                        />
                      </label>
                      <label className="admin-label">
                        Repository URL (optional)
                        <input
                          className="admin-input"
                          value={projRepoUrl}
                          onChange={(e) => setProjRepoUrl(e.target.value)}
                          placeholder="https://github.com/..."
                        />
                      </label>
                    </div>

                    <label className="admin-label">
                      Card Description
                      <textarea
                        className="admin-input"
                        rows={2}
                        value={projDesc}
                        onChange={(e) => setProjDesc(e.target.value)}
                        required
                      />
                    </label>
                    <label className="admin-label">
                      Full Case Study (shown in MORE modal)
                      <textarea
                        className="admin-input"
                        rows={3}
                        value={projCaseStudy}
                        onChange={(e) => setProjCaseStudy(e.target.value)}
                      />
                    </label>

                    <div className="admin-checkbox-row">
                      <label className="admin-checkbox">
                        <input
                          type="checkbox"
                          checked={projFeatured}
                          onChange={(e) => setProjFeatured(e.target.checked)}
                        />
                        <span>Featured</span>
                      </label>
                      <label className="admin-checkbox">
                        <input
                          type="checkbox"
                          checked={projDefaultHover}
                          onChange={(e) => setProjDefaultHover(e.target.checked)}
                        />
                        <span>Always show overlay (like eatsome.)</span>
                      </label>
                    </div>

                    <div className="admin-item__actions">
                      <button type="submit" className="bar-btn">
                        {editingProjectId ? 'UPDATE PROJECT' : 'ADD PROJECT'}
                      </button>
                      {editingProjectId && (
                        <button type="button" className="bar-btn" onClick={resetProjectForm}>
                          CANCEL
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="admin-list">
                    {projects.map((p) => (
                      <div key={p._id ?? p.slug} className="admin-item">
                        <div>
                          <div className="admin-item__meta">
                            <strong>{p.title}</strong> · #{p.order} · {p.tags.join(', ')}
                            {p.featured ? ' · FEATURED' : ''}
                          </div>
                          <p>{p.description}</p>
                        </div>
                        <div className="admin-item__actions">
                          {p._id && (
                            <>
                              <button
                                type="button"
                                className="admin-mini-btn"
                                onClick={() => startEditProject(p)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="admin-mini-btn admin-mini-btn--danger"
                                onClick={() => {
                                  deleteProject(p._id!);
                                  onDataChanged();
                                  refreshAdminData();
                                }}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'skills' && (
                <div>
                  <form className="admin-form" onSubmit={handleSaveSkill} style={{ marginBottom: 28 }}>
                    <h4 className="admin-section-heading">
                      {editingSkillId ? 'Edit Skill' : 'Add New Skill'}
                    </h4>
                    <div className="admin-row">
                      <label className="admin-label">
                        Skill Name (use \n for 2 lines)
                        <input
                          className="admin-input"
                          value={skillName}
                          onChange={(e) => setSkillName(e.target.value)}
                          required
                        />
                      </label>
                      <label className="admin-label">
                        Category
                        <select
                          className="admin-input"
                          value={skillCategory}
                          onChange={(e) => setSkillCategory(e.target.value as SkillCategory)}
                        >
                          <option value="USING_NOW">USING NOW</option>
                          <option value="LEARNING">LEARNING</option>
                          <option value="OTHER_SKILLS">OTHER SKILLS</option>
                        </select>
                      </label>
                    </div>
                    <div className="admin-row">
                      <label className="admin-label">
                        Icon Preset
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <select
                            className="admin-input"
                            style={{ flex: 1 }}
                            value={skillIconKey}
                            onChange={(e) => setSkillIconKey(e.target.value)}
                          >
                            {SKILL_ICON_OPTIONS.map((key) => (
                              <option key={key} value={key}>
                                {key}
                              </option>
                            ))}
                          </select>
                          <span className="admin-icon-preview">
                            <SkillIcon iconKey={skillIconKey} />
                          </span>
                        </div>
                      </label>
                      <label className="admin-label">
                        Display Order
                        <input
                          type="number"
                          min={0}
                          className="admin-input"
                          value={skillOrder}
                          onChange={(e) => setSkillOrder(Number(e.target.value))}
                        />
                      </label>
                    </div>
                    <div className="admin-item__actions">
                      <button type="submit" className="bar-btn">
                        {editingSkillId ? 'UPDATE SKILL' : 'ADD SKILL'}
                      </button>
                      {editingSkillId && (
                        <button type="button" className="bar-btn" onClick={resetSkillForm}>
                          CANCEL
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="admin-list">
                    {skills.map((s) => (
                      <div key={s._id ?? s.name} className="admin-item">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span className="admin-icon-preview">
                            <SkillIcon iconKey={s.iconKey} />
                          </span>
                          <div>
                            <strong>{s.name.replace('\n', ' ')}</strong>
                            <div className="admin-item__meta">
                              {s.category} · #{s.order}
                            </div>
                          </div>
                        </div>
                        <div className="admin-item__actions">
                          {s._id && (
                            <>
                              <button
                                type="button"
                                className="admin-mini-btn"
                                onClick={() => startEditSkill(s)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="admin-mini-btn admin-mini-btn--danger"
                                onClick={() => {
                                  deleteSkill(s._id!);
                                  onDataChanged();
                                  refreshAdminData();
                                }}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'security' && (
                <div className="admin-form">
                  <form className="admin-form" onSubmit={handleChangePassword} style={{ marginBottom: 24 }}>
                    <h4 className="admin-section-heading">Change Local Passcode</h4>
                    <label className="admin-label">
                      Current Passcode
                      <input
                        type="password"
                        className="admin-input"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                      />
                    </label>
                    <div className="admin-row">
                      <label className="admin-label">
                        New Passcode (min 8 chars)
                        <input
                          type="password"
                          className="admin-input"
                          value={newPassword}
                          minLength={8}
                          onChange={(e) => setNewPassword(e.target.value)}
                          required
                        />
                      </label>
                      <label className="admin-label">
                        Confirm New Passcode
                        <input
                          type="password"
                          className="admin-input"
                          value={confirmPassword}
                          minLength={8}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required
                        />
                      </label>
                    </div>
                    <div>
                      <button type="submit" className="bar-btn">
                        UPDATE PASSCODE
                      </button>
                    </div>
                  </form>

                  <div className="admin-subbox">
                    <h4 className="admin-section-heading" style={{ marginTop: 0 }}>
                      Backup &amp; Restore Data (JSON)
                    </h4>
                    <p style={{ fontSize: '0.88rem', marginBottom: 14 }}>
                      Export your Profile, Skills, Projects, and Messages as JSON—or import a saved backup.
                    </p>
                    <div className="admin-item__actions" style={{ flexWrap: 'wrap' }}>
                      <button type="button" className="bar-btn" onClick={handleExport}>
                        EXPORT JSON
                      </button>
                      <label className="bar-btn" style={{ cursor: 'pointer' }}>
                        IMPORT JSON
                        <input
                          type="file"
                          accept="application/json"
                          style={{ display: 'none' }}
                          onChange={handleImport}
                        />
                      </label>
                      <button type="button" className="bar-btn" onClick={handleReset}>
                        RESET DEFAULTS
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
