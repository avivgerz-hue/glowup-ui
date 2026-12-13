// Standalone, project-local installer. Run with Node 20+ from a source checkout.
import { lstatSync, mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { install, SKILL_NAME as name } from '../lib/install.mjs';
import { inspectPayload } from '../lib/doctor.mjs';

function directory(path, create) {
  if (create) {
    try { mkdirSync(path); } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
  if (!lstatSync(path).isDirectory()) throw new Error('Expected a real directory: ' + path);
  return path;
}

function main() {
  const { values, positionals } = parseArgs({
    options: { window: { type: 'boolean' }, check: { type: 'boolean' } },
    allowPositionals: true
  });
  if (positionals.length !== 1 || !positionals[0]) {
    throw new Error('Usage: node scripts/install-grok.mjs [--window] [--check] <existing-project>');
  }
  const root = realpathSync(positionals[0]);
  const host = directory(join(root, values.window ? '.agents' : '.grok'), !values.check);
  const skills = directory(join(host, 'skills'), !values.check);
  const target = join(skills, name);
  if (lstatSync(target, { throwIfNoEntry: false })) directory(target, false);
  if (!values.check) {
    const [result] = install({ dest: skills, project: root, scope: 'project' });
    if (result.action === 'conflict') throw new Error('Review existing skill in ' + target);
  }
  const check = inspectPayload(target);
  if (check.status !== 'readable' || !check.matchesCanonical || check.name !== name) {
    throw new Error('Missing, invalid or modified skill in ' + target);
  }
  console.log('Verified ' + target);
}

try { main(); } catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
