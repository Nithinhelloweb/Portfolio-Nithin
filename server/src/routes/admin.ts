import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';
import { z } from 'zod';
import { isDbConnected } from '../config/db.js';
import { requireAuth, signAdminToken, type AuthRequest } from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validate.js';
import { Admin } from '../models/Admin.js';
import { Message } from '../models/Message.js';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

export const adminRouter = Router();

const loginRateLimit = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many login attempts. Please try again later.',
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, 'New password must be at least 8 characters').max(128),
});

const serviceItemSchema = z.object({
  id: z.string().trim().min(1).max(40),
  title: z.string().trim().min(1).max(60),
  description: z.string().trim().min(1).max(600),
  iconKey: z.enum(['design', 'development', 'maintenance']),
});

const socialLinkSchema = z.object({
  platform: z.enum(['email', 'github', 'linkedin', 'facebook', 'instagram']),
  label: z.string().trim().min(1).max(60),
  url: z.string().trim().min(1).max(300),
});

const projectSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, or hyphens'),
  title: z.string().trim().min(1).max(120),
  subtitle: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(400),
  fullCaseStudy: z.string().trim().min(1).max(5000),
  tags: z.array(z.enum(['coded', 'designed'])).min(1, 'Select at least one tag'),
  techStack: z.array(z.string().trim().min(1)).default([]),
  imageUrl: z.string().trim().min(1).max(500),
  demoUrl: z.string().trim().max(500).optional().default(''),
  repoUrl: z.string().trim().max(500).optional().default(''),
  featured: z.boolean().optional().default(false),
  defaultHover: z.boolean().optional().default(false),
  order: z.number().int().min(0).optional().default(0),
});

const skillSchema = z.object({
  name: z.string().trim().min(1).max(60),
  category: z.enum(['USING_NOW', 'LEARNING', 'OTHER_SKILLS']),
  iconKey: z.string().trim().min(1).max(40),
  order: z.number().int().min(0).optional().default(0),
});

const profilePatchSchema = z.object({
  greeting: z.string().trim().min(1).max(60).optional(),
  name: z.string().trim().min(1).max(80).optional(),
  role: z.string().trim().min(1).max(120).optional(),
  mobileGreeting: z.string().trim().min(1).max(80).optional(),
  mobileRole: z.string().trim().min(1).max(120).optional(),
  heroImageUrl: z.string().trim().min(1).max(500).optional(),
  mobileHeroImageUrl: z.string().trim().min(1).max(500).optional(),
  logoText: z.string().trim().min(1).max(6).optional(),
  itBerriesTitle: z.string().trim().min(1).max(60).optional(),
  itBerriesSummary: z.string().trim().min(1).max(1200).optional(),
  itBerriesFullText: z.string().trim().min(1).max(5000).optional(),
  itBerriesLinkUrl: z.string().trim().max(300).optional(),
  aboutHeading: z.string().trim().min(1).max(60).optional(),
  aboutIntro: z.string().trim().min(1).max(1500).optional(),
  aboutExpanded: z.string().trim().min(1).max(4000).optional(),
  services: z.array(serviceItemSchema).max(6).optional(),
  contactIntro: z.string().trim().min(1).max(1000).optional(),
  socialLinks: z.array(socialLinkSchema).max(8).optional(),
  footerCopyright: z.string().trim().min(1).max(160).optional(),
});

const messageStatusSchema = z.object({
  status: z.enum(['unread', 'read', 'archived']),
});

const uploadImageSchema = z.object({
  dataUrl: z.string().min(30),
  filename: z.string().trim().max(120).optional(),
});

const isDuplicateKeyError = (err: unknown): boolean =>
  typeof err === 'object' && err !== null && 'code' in err && (err as { code: number }).code === 11000;

adminRouter.post('/admin/login', loginRateLimit, validateBody(loginSchema), async (req, res) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }

  try {
    const { email, password } = req.body as z.infer<typeof loginSchema>;
    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = signAdminToken(String(admin._id), admin.email);
    res.json({
      token,
      admin: { id: admin._id, email: admin.email, name: admin.name },
    });
  } catch (err) {
    console.error('[POST /api/admin/login]', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Protected routes below
adminRouter.use('/admin', requireAuth);

adminRouter.get('/admin/stats', async (_req, res) => {
  try {
    const [projects, skills, totalMessages, unreadMessages, readMessages, archivedMessages] =
      await Promise.all([
        Project.countDocuments(),
        Skill.countDocuments(),
        Message.countDocuments(),
        Message.countDocuments({ status: 'unread' }),
        Message.countDocuments({ status: 'read' }),
        Message.countDocuments({ status: 'archived' }),
      ]);

    res.json({
      dbConnected: isDbConnected(),
      projects,
      skills,
      messages: {
        total: totalMessages,
        unread: unreadMessages,
        read: readMessages,
        archived: archivedMessages,
      },
    });
  } catch {
    res.status(500).json({ error: 'Failed to load stats' });
  }
});

adminRouter.get('/admin/export', async (_req, res) => {
  try {
    const [profile, skills, projects] = await Promise.all([
      Profile.findOne().select('-__v').lean(),
      Skill.find().sort({ category: 1, order: 1 }).select('-__v').lean(),
      Project.find().sort({ order: 1 }).select('-__v').lean(),
    ]);

    res.setHeader('Content-Disposition', 'attachment; filename="portfolio-backup.json"');
    res.json({ exportedAt: new Date().toISOString(), profile, skills, projects });
  } catch {
    res.status(500).json({ error: 'Failed to export portfolio data' });
  }
});

adminRouter.post('/admin/change-password', validateBody(changePasswordSchema), async (req: AuthRequest, res) => {
  try {
    const { currentPassword, newPassword } = req.body as z.infer<typeof changePasswordSchema>;
    const admin = await Admin.findById(req.adminId);
    if (!admin) {
      res.status(404).json({ error: 'Admin account not found' });
      return;
    }

    const ok = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!ok) {
      res.status(400).json({ error: 'Current password is incorrect' });
      return;
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 10);
    await admin.save();
    res.json({ message: 'Password updated successfully.' });
  } catch {
    res.status(500).json({ error: 'Failed to update password' });
  }
});

adminRouter.post('/admin/upload', validateBody(uploadImageSchema), async (req, res) => {
  try {
    const { dataUrl } = req.body as z.infer<typeof uploadImageSchema>;
    const match = /^data:(image\/(png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      res.status(400).json({ error: 'Only PNG, JPEG, or WebP images are supported.' });
      return;
    }

    const ext = match[2] === 'jpeg' ? 'jpg' : match[2];
    const buffer = Buffer.from(match[3], 'base64');
    if (buffer.length > 5 * 1024 * 1024) {
      res.status(413).json({ error: 'Image must be 5 MB or smaller.' });
      return;
    }

    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const fileName = `${crypto.randomUUID()}.${ext}`;
    await fs.writeFile(path.join(UPLOADS_DIR, fileName), buffer);

    res.status(201).json({ url: `/uploads/${fileName}`, size: buffer.length });
  } catch (err) {
    console.error('[POST /api/admin/upload]', err);
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

adminRouter.patch('/admin/profile', validateBody(profilePatchSchema), async (req, res) => {
  try {
    const updated = await Profile.findOneAndUpdate({}, { $set: req.body }, { new: true }).lean();
    if (!updated) {
      res.status(404).json({ error: 'Profile not found' });
      return;
    }
    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

adminRouter.get('/admin/messages', async (req, res) => {
  try {
    const statusParam = typeof req.query.status === 'string' ? req.query.status : undefined;
    const valid = ['unread', 'read', 'archived'];
    const filter = statusParam && valid.includes(statusParam) ? { status: statusParam } : {};
    const messages = await Message.find(filter).sort({ createdAt: -1 }).lean();
    res.json(messages);
  } catch {
    res.status(500).json({ error: 'Failed to load messages' });
  }
});

adminRouter.patch('/admin/messages/:id', validateBody(messageStatusSchema), async (req, res) => {
  try {
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      { $set: { status: req.body.status } },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ error: 'Message not found' });
      return;
    }
    res.json(updated);
  } catch {
    res.status(400).json({ error: 'Invalid message ID' });
  }
});

adminRouter.delete('/admin/messages/:id', async (req, res) => {
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      res.status(404).json({ error: 'Message not found' });
      return;
    }
    res.status(204).send();
  } catch {
    res.status(400).json({ error: 'Invalid message ID' });
  }
});

adminRouter.post('/admin/projects', validateBody(projectSchema), async (req, res) => {
  try {
    const created = await Project.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    if (isDuplicateKeyError(err)) {
      res.status(409).json({ error: 'A project with this slug already exists.' });
      return;
    }
    console.error('[POST /api/admin/projects]', err);
    res.status(400).json({ error: 'Failed to create project' });
  }
});

adminRouter.put('/admin/projects/:id', validateBody(projectSchema.partial()), async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true }).lean();
    if (!updated) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json(updated);
  } catch (err) {
    if (isDuplicateKeyError(err)) {
      res.status(409).json({ error: 'A project with this slug already exists.' });
      return;
    }
    res.status(400).json({ error: 'Failed to update project' });
  }
});

adminRouter.delete('/admin/projects/:id', async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.status(204).send();
  } catch {
    res.status(400).json({ error: 'Invalid project ID' });
  }
});

adminRouter.post('/admin/skills', validateBody(skillSchema), async (req, res) => {
  try {
    const created = await Skill.create(req.body);
    res.status(201).json(created);
  } catch {
    res.status(400).json({ error: 'Failed to create skill' });
  }
});

adminRouter.put('/admin/skills/:id', validateBody(skillSchema.partial()), async (req, res) => {
  try {
    const updated = await Skill.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true }).lean();
    if (!updated) {
      res.status(404).json({ error: 'Skill not found' });
      return;
    }
    res.json(updated);
  } catch {
    res.status(400).json({ error: 'Failed to update skill' });
  }
});

adminRouter.delete('/admin/skills/:id', async (req, res) => {
  try {
    const deleted = await Skill.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      res.status(404).json({ error: 'Skill not found' });
      return;
    }
    res.status(204).send();
  } catch {
    res.status(400).json({ error: 'Invalid skill ID' });
  }
});
