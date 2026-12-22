// PreToolUse hook: blocks Edit/Write on env files and the pnpm lockfile.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const { tool_input: input } = JSON.parse(readFileSync(0, 'utf8'));
const name = basename(input?.file_path ?? '');

let reason = '';
if (/^\.env(\..+)?$/.test(name) && name !== '.env.example') {
  reason = `${name} holds secrets. Ask the user to change it, or edit .env.example instead.`;
} else if (name === 'pnpm-lock.yaml') {
  reason = 'pnpm-lock.yaml is generated. Change dependencies with pnpm add/remove/install instead.';
}

if (reason) {
  console.error(`Blocked: ${reason}`);
  process.exit(2);
}
