import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';
import { isMongoConnected } from '../config/db.ts';
import { VisitModel } from '../models/Visit.ts';
import { sendVisitorNotification } from '../services/emailService.ts';
import { SlidingWindowRateLimiter } from '../utils/rateLimiter.ts';

const VISIT_COOLDOWN_MS = 60 * 60 * 1000;
const visitRateLimiter = new SlidingWindowRateLimiter(1, VISIT_COOLDOWN_MS);
const LOCAL_DATA_DIR = path.resolve(process.cwd(), '.data');
const LOCAL_VISITS_FILE = path.join(LOCAL_DATA_DIR, 'visits.json');

const BOT_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|headless|phantom|selenium|puppeteer|playwright|curl|wget|python-requests|go-http-client|uptime|pingdom|lighthouse/i;

interface StoredLocalVisit {
  id: string;
  ipHash: string;
  path: string;
  referrer: string;
  userAgent: string;
  screen: string;
  notified: boolean;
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

function normalizeField(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') {
    return fallback;
  }
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

export function isLikelyBot(userAgent: string): boolean {
  if (!userAgent.trim()) {
    return true;
  }
  return BOT_PATTERN.test(userAgent);
}

async function saveVisitLocally(
  record: Omit<StoredLocalVisit, 'id' | 'createdAt'>
): Promise<string> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });

  let existing: StoredLocalVisit[] = [];
  try {
    const raw = await fs.readFile(LOCAL_VISITS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  const id = crypto.randomUUID();
  existing.push({
    id,
    ...record,
    createdAt: new Date().toISOString(),
  });

  await fs.writeFile(LOCAL_VISITS_FILE, JSON.stringify(existing, null, 2), 'utf8');
  return id;
}

export async function recordVisit(
  req: Request,
  res: Response,
  next: NextFunction,
  limiter: SlidingWindowRateLimiter = visitRateLimiter
): Promise<void> {
  try {
    const userAgent = normalizeField(req.headers['user-agent'], '', 512);
    if (isLikelyBot(userAgent)) {
      res.status(200).json({
        success: true,
        recorded: false,
        notified: false,
        reason: 'bot_filtered',
      });
      return;
    }

    const ipHash = hashIp(getClientIp(req));
    const rateCheck = limiter.check(ipHash);

    if (!rateCheck.allowed) {
      res.status(200).json({
        success: true,
        recorded: false,
        notified: false,
        reason: 'cooldown',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const visitPath = normalizeField(body.path, '/', 256);
    const referrer = normalizeField(body.referrer, 'Direct', 512);
    const screen = normalizeField(body.screen, 'Unknown', 64);
    const visitedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium',
    });

    const emailResult = await sendVisitorNotification({
      path: visitPath,
      referrer,
      userAgent,
      screen,
      ipHash,
      visitedAt: `${visitedAt} IST`,
    });

    const visitRecord = {
      ipHash,
      path: visitPath,
      referrer,
      userAgent,
      screen,
      notified: emailResult.sent,
    };

    if (isMongoConnected()) {
      await VisitModel.create(visitRecord);
    } else {
      await saveVisitLocally(visitRecord);
    }

    res.status(201).json({
      success: true,
      recorded: true,
      notified: emailResult.sent,
    });
  } catch (error) {
    next(error);
  }
}
