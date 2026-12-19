import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { Request, Response, NextFunction } from 'express';
import { isMongoConnected } from '../config/db.ts';
import { ContactModel } from '../models/Contact.ts';
import { isResendConfigured, sendContactNotification } from '../services/emailService.ts';
import { validateContactPayload } from '../utils/contactValidation.ts';
import { SlidingWindowRateLimiter } from '../utils/rateLimiter.ts';

const contactRateLimiter = new SlidingWindowRateLimiter(5, 15 * 60 * 1000);
const LOCAL_DATA_DIR = path.resolve(process.cwd(), '.data');
const LOCAL_CONTACT_FILE = path.join(LOCAL_DATA_DIR, 'contact-messages.json');

interface StoredLocalMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  ipHash: string;
  createdAt: string;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

async function saveToLocalFallback(record: Omit<StoredLocalMessage, 'id' | 'createdAt'>): Promise<string> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });

  let existing: StoredLocalMessage[] = [];
  try {
    const raw = await fs.readFile(LOCAL_CONTACT_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  const id = crypto.randomUUID();
  const entry: StoredLocalMessage = {
    id,
    ...record,
    createdAt: new Date().toISOString(),
  };

  existing.push(entry);
  await fs.writeFile(LOCAL_CONTACT_FILE, JSON.stringify(existing, null, 2), 'utf8');
  return id;
}

export async function createContactMessage(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const ip = getClientIp(req);
    const ipHash = hashIp(ip);
    const rateCheck = contactRateLimiter.check(ipHash);

    if (!rateCheck.allowed) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSeconds));
      res.status(429).json({
        success: false,
        message: `Too many messages sent recently. Please try again in ${Math.ceil(rateCheck.retryAfterSeconds / 60)} minute(s).`,
      });
      return;
    }

    const validation = validateContactPayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        success: false,
        message: 'Please review the highlighted form fields.',
        errors: validation.errors,
      });
      return;
    }

    const { name, email, subject, message } = validation.data;

    let recordId: string;

    if (isMongoConnected()) {
      const saved = await ContactModel.create({
        name,
        email,
        subject,
        message,
        ipHash,
      });
      recordId = String(saved._id);
    } else {
      recordId = await saveToLocalFallback({
        name,
        email,
        subject,
        message,
        ipHash,
      });
    }

    const emailResult = await sendContactNotification({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out. Your message has been received.',
      id: recordId,
      emailSent: emailResult.sent,
    });
  } catch (error) {
    next(error);
  }
}

export function getHealthStatus(_req: Request, res: Response): void {
  res.status(200).json({
    status: 'ok',
    storage: isMongoConnected() ? 'mongodb' : 'local',
    emailConfigured: isResendConfigured(),
  });
}
