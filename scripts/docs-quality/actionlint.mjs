#!/usr/bin/env node
// Lints the GitHub Actions workflows in .github/workflows with the pinned
// actionlint, which also checks every `run:` script with the pinned
// shellcheck. Both are installed first if needed, so your computer and CI use
// the same versions.
//
// Usage: npm run lint:workflows   (extra arguments go to actionlint)

import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toolPath } from './install-tools.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(here, '..', '..');

const install = spawnSync(process.execPath, [join(here, 'install-tools.mjs'), 'actionlint', 'shellcheck'], { stdio: 'inherit' });
if (install.status !== 0) process.exit(install.status ?? 1);

const args = ['-shellcheck', toolPath('shellcheck'), ...process.argv.slice(2)];
const result = spawnSync(toolPath('actionlint'), args, { cwd: ROOT, stdio: 'inherit' });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
