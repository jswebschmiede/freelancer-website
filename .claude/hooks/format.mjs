// PostToolUse hook: formats the edited file with the project's Prettier.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { isAbsolute, join, relative } from 'node:path';

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const { tool_input: input } = JSON.parse(readFileSync(0, 'utf8'));
const file = input?.file_path;
const prettier = join(root, 'node_modules/prettier/bin/prettier.cjs');

if (!file || !existsSync(file) || !existsSync(prettier)) process.exit(0);

const path = relative(root, file);
if (path.startsWith('..') || isAbsolute(path)) process.exit(0);

const result = spawnSync(process.execPath, [prettier, '--write', '--ignore-unknown', path], {
  cwd: root,
  encoding: 'utf8',
});

// Exit code 2 reports the problem (usually a syntax error) back to Claude
if (result.status !== 0) {
  console.error(`Prettier could not format ${path}:\n${result.stderr}`);
  process.exit(2);
}
