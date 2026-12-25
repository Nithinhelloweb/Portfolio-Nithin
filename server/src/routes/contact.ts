import { Router } from 'express';
import { z } from 'zod';
import { isDbConnected } from '../config/db.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validate.js';
import { Message } from '../models/Message.js';

export const contactRouter = Router();

const contactRateLimit = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many messages sent. Please wait a few minutes and try again.',
});

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(180),
  phone: z.string().trim().max(40).optional().default(''),
  message: z.string().trim().min(10, 'Please enter a message (at least 10 characters)').max(3000),
});

contactRouter.post('/contact', contactRateLimit, validateBody(contactSchema), async (req, res) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database unavailable. Please try again later.' });
    return;
  }

  try {
    const { name, email, phone, message } = req.body as z.infer<typeof contactSchema>;
    const saved = await Message.create({
      name,
      email,
      phone: phone || '',
      message,
      status: 'unread',
    });

    res.status(201).json({
      id: saved._id,
      message: 'Your message has been sent successfully.',
      createdAt: saved.createdAt,
    });
  } catch (err) {
    console.error('[POST /api/contact]', err);
    res.status(500).json({ error: 'Failed to submit contact message' });
  }
});
