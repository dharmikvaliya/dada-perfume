import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { env, validateProductionConfig } from '../config/env.js';
import { AdminUser } from '../models/index.js';
import type { LocalAdminRecord } from '../routes/adminRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DEMO_DATA_DIR || path.resolve(__dirname, '../../data');
const ADMIN_FILE = path.join(DATA_DIR, 'admin-users.json');

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return undefined;
}

async function prompt(rl: readline.Interface, q: string): Promise<string> {
  return new Promise((resolve) => rl.question(q, (ans) => resolve(ans.trim())));
}

async function run(): Promise<void> {
  let email = getArg('--email');
  let password = getArg('--password');
  let name = getArg('--name');

  if (!email || !password || !name) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    email = email || (await prompt(rl, 'Admin Email: '));
    name = name || (await prompt(rl, 'Admin Name (e.g. Ashish Dhola): '));
    password = password || (await prompt(rl, 'Admin Password (min 6 chars): '));
    rl.close();
  }

  if (!email || !password || password.length < 6) {
    console.error('Valid email and password (min 6 chars) are required.');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const normalizedEmail = email.toLowerCase();

  if (env.APP_MODE === 'demo') {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    let admins: LocalAdminRecord[] = [];
    if (fs.existsSync(ADMIN_FILE)) {
      admins = JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf-8')) as LocalAdminRecord[];
    }
    const existing = admins.find((a) => a.email.toLowerCase() === normalizedEmail);
    if (existing) {
      existing.name = name || existing.name;
      existing.passwordHash = passwordHash;
      existing.isActive = true;
    } else {
      admins.push({
        id: `adm_${Date.now()}`,
        email: normalizedEmail,
        name: name || 'Dada Perfume Admin',
        passwordHash,
        role: 'owner',
        isActive: true,
      });
    }
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(admins, null, 2), 'utf-8');
    console.log(`Local demo admin saved for ${normalizedEmail} in ${ADMIN_FILE}`);
    return;
  }

  validateProductionConfig();
  await mongoose.connect(env.MONGODB_URI);
  await AdminUser.findOneAndUpdate(
    { email: normalizedEmail },
    { email: normalizedEmail, name: name || 'Dada Perfume Admin', passwordHash, role: 'owner', isActive: true },
    { upsert: true, new: true }
  );
  console.log(`Production MongoDB admin saved for ${normalizedEmail}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Failed to create admin:', err);
  process.exit(1);
});
