import { Router } from 'express';
import { isDbConnected } from '../config/db.js';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import type { ProjectTag } from '../types/shared.js';

export const portfolioRouter = Router();

portfolioRouter.get('/portfolio', async (_req, res) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }

  try {
    const [profile, skills, projects] = await Promise.all([
      Profile.findOne().lean(),
      Skill.find().sort({ category: 1, order: 1 }).lean(),
      Project.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    if (!profile) {
      res.status(404).json({ error: 'Portfolio profile not seeded yet. Run npm run seed.' });
      return;
    }

    res.json({ profile, skills, projects });
  } catch (err) {
    console.error('[GET /api/portfolio]', err);
    res.status(500).json({ error: 'Failed to load portfolio data' });
  }
});

portfolioRouter.get('/profile', async (_req, res) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }
  try {
    const profile = await Profile.findOne().lean();
    if (!profile) {
      res.status(404).json({ error: 'Profile not found' });
      return;
    }
    res.json(profile);
  } catch {
    res.status(500).json({ error: 'Failed to load profile' });
  }
});

portfolioRouter.get('/skills', async (req, res) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const filter = category ? { category } : {};
    const skills = await Skill.find(filter).sort({ category: 1, order: 1 }).lean();
    res.json(skills);
  } catch {
    res.status(500).json({ error: 'Failed to load skills' });
  }
});

portfolioRouter.get('/projects', async (req, res) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }
  try {
    const tagParam = typeof req.query.tag === 'string' ? req.query.tag.toLowerCase() : undefined;
    const validTags: ProjectTag[] = ['coded', 'designed'];
    const filter =
      tagParam && tagParam !== 'all' && validTags.includes(tagParam as ProjectTag)
        ? { tags: tagParam }
        : {};

    const projects = await Project.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    res.json(projects);
  } catch {
    res.status(500).json({ error: 'Failed to load projects' });
  }
});

portfolioRouter.get('/projects/:slug', async (req, res) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }
  try {
    const project = await Project.findOne({ slug: req.params.slug.toLowerCase() }).lean();
    if (!project) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json(project);
  } catch {
    res.status(500).json({ error: 'Failed to load project' });
  }
});
