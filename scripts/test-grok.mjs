import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const installer = fileURLToPath(new URL('./install-grok.mjs', import.meta.url));
const source = readFileSync(new URL('../skills/glowup-ui/SKILL.md', import.meta.url));
for (const host of ['.grok', '.agents']) {
  test(host + ' installation, read-only verification and conflict handling', t => {
    const project = mkdtempSync(join(tmpdir(), 'grok project '));
    t.after(() => rmSync(project, { recursive: true, force: true }));
    const skill = join(project, host, 'skills', 'glowup-ui');
    const file = join(skill, 'SKILL.md');
    const flags = host === '.agents' ? ['--window'] : [];
    function run(status, ...args) {
      const result = spawnSync(process.execPath, [installer, ...flags, ...args, project], {
        cwd: project, encoding: 'utf8'
      });
      assert.equal(result.status, status, result.stderr);
    }
    run(1, '--check');
    assert.equal(existsSync(join(project, host)), false);
    run(0);
    run(0);
    run(0, '--check');
    assert.deepEqual(readFileSync(file), source);
    assert.equal(existsSync(join(project, host === '.agents' ? '.grok' : '.agents')), false);
    const changed = join(skill, 'references', 'create-mode.md');
    writeFileSync(changed, 'local customization');
    run(1, '--check');
    run(1);
    assert.equal(readFileSync(changed, 'utf8'), 'local customization');
  });
}
