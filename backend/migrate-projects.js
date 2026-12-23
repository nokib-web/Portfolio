/**
 * SAFE, IDEMPOTENT PROJECT MIGRATION
 * -----------------------------------
 * - Never calls deleteMany() or drops collections.
 * - Never modifies blogs, personas, stats, or admin-managed uploads.
 * - Defaults to DRY-RUN mode; pass --apply explicitly to perform writes.
 * - Validates target database URI and requires --allow-production to touch
 *   non-local MongoDB hosts.
 *
 * Usage:
 *   node backend/migrate-projects.js                          (dry-run)
 *   node backend/migrate-projects.js --apply                  (local DB write)
 *   node backend/migrate-projects.js --apply --allow-production
 */

const path = require('path');
const { pathToFileURL } = require('url');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');

dotenv.config({ path: path.join(__dirname, '.env') });

const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const ALLOW_PROD = args.includes('--allow-production');
const MONGODB_URI = process.env.MONGODB_URI;

function isLocalUri(uri) {
  return /^mongodb(\+srv)?:\/\/(localhost|127\.0\.0\.1|::1)(:|\/|$)/i.test(uri);
}

function normalizeKey(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

async function run() {
  if (!MONGODB_URI) {
    console.error('Error: MONGODB_URI is not set.');
    process.exit(1);
  }

  const local = isLocalUri(MONGODB_URI);
  let sanitizedHost = 'unknown';
  try {
    const parsed = new URL(MONGODB_URI.replace('mongodb+srv://', 'https://').replace('mongodb://', 'http://'));
    sanitizedHost = `${parsed.hostname}${parsed.pathname || ''}`;
  } catch {
    sanitizedHost = local ? 'localhost' : 'remote-cluster';
  }

  console.log(`Target DB host/path: ${sanitizedHost} (${local ? 'local' : 'remote'})`);
  console.log(`Mode: ${APPLY ? 'APPLY (writes enabled)' : 'DRY-RUN (read-only)'}`);

  if (APPLY && !local && !ALLOW_PROD) {
    console.error(
      'Refusing to write to a non-local database without --allow-production. Re-run with --dry-run first and verify backups.'
    );
    process.exit(1);
  }

  const siteContentUrl = pathToFileURL(path.join(__dirname, '../src/data/siteContent.js')).href;
  const { SHARED_PROJECTS } = await import(siteContentUrl);

  await mongoose.connect(MONGODB_URI);
  const existing = await Project.find({ personaId: 'developer' }).lean();

  const existingBySlug = new Map();
  const existingByTitle = new Map();
  for (const doc of existing) {
    if (doc.slug) existingBySlug.set(normalizeKey(doc.slug), doc);
    if (doc.title) existingByTitle.set(normalizeKey(doc.title), doc);
  }

  const summary = { create: 0, update: 0, skip: 0, duplicates: [] };

  // Detect any pre-existing duplicates in the DB
  const titleCounts = {};
  for (const doc of existing) {
    const key = normalizeKey(doc.title);
    titleCounts[key] = (titleCounts[key] || 0) + 1;
    if (titleCounts[key] === 2) {
      summary.duplicates.push(doc.title);
    }
  }

  for (const proj of SHARED_PROJECTS) {
    const match =
      existingBySlug.get(normalizeKey(proj.slug)) ||
      existingByTitle.get(normalizeKey(proj.title));

    const safePayload = {
      slug: proj.slug,
      title: proj.title,
      description: proj.description,
      projectType: proj.projectType || '',
      role: proj.role || '',
      techStack: proj.techStack || [],
      keyPoints: proj.keyPoints || [],
      liveLink: proj.liveLink || '',
      githubLink: proj.githubLink || '',
      category: proj.category || 'software',
      featured: Boolean(proj.featured),
      personaId: 'developer',
    };

    if (!match) {
      summary.create += 1;
      console.log(`[CREATE] ${proj.title} (slug: ${proj.slug})`);
      if (APPLY) {
        await Project.create({ ...safePayload, image: proj.image || '' });
      }
      continue;
    }

    // Preserve any admin-uploaded image if the existing record already has one
    const patch = {};
    for (const [key, value] of Object.entries(safePayload)) {
      const current = match[key];
      const differs = JSON.stringify(current ?? null) !== JSON.stringify(value ?? null);
      if (differs) {
        patch[key] = value;
      }
    }
    if (!match.image && proj.image) {
      patch.image = proj.image;
    }

    if (Object.keys(patch).length === 0) {
      summary.skip += 1;
      console.log(`[SKIP]   ${proj.title} (already up to date)`);
    } else {
      summary.update += 1;
      console.log(`[UPDATE] ${proj.title} -> fields: ${Object.keys(patch).join(', ')}`);
      if (APPLY) {
        await Project.updateOne({ _id: match._id }, { $set: patch });
      }
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Create: ${summary.create}, Update: ${summary.update}, Skip: ${summary.skip}`);
  if (summary.duplicates.length > 0) {
    console.warn(`Warning: pre-existing duplicate titles detected: ${summary.duplicates.join(', ')}`);
  }

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
