#!/usr/bin/env node
/**
 * PDF-Export der Präsentation via decktape.
 *
 * Voraussetzung: Vite-Dev-Server läuft (npm run dev).
 * Wenn nicht, wird er hier kurz gestartet, das PDF erzeugt und der Server beendet.
 */

import { spawn } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const PORT = 5173;
const URL = `http://localhost:${PORT}/?print-pdf`;
const OUT_DIR = resolve(process.cwd(), 'dist');
const OUT_FILE = resolve(OUT_DIR, 'jagdgefaehrte-handout.pdf');

if (!existsSync(OUT_DIR)) {
  mkdirSync(OUT_DIR, { recursive: true });
}

async function isServerUp() {
  try {
    const res = await fetch(`http://localhost:${PORT}/`, { method: 'HEAD' });
    return res.ok || res.status < 500;
  } catch {
    return false;
  }
}

async function waitFor(predicate, timeoutMs = 20000, intervalMs = 300) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (await predicate()) return true;
    await new Promise(r => setTimeout(r, intervalMs));
  }
  return false;
}

function runDecktape() {
  return new Promise((resolveProc, rejectProc) => {
    const args = [
      'decktape',
      'reveal',
      '--size', '1280x800',
      '--pause', '300',
      URL,
      OUT_FILE
    ];
    console.log(`\n→ decktape ${args.slice(1).join(' ')}\n`);
    const proc = spawn('npx', args, { stdio: 'inherit' });
    proc.on('close', code => {
      if (code === 0) resolveProc();
      else rejectProc(new Error(`decktape beendet mit Code ${code}`));
    });
  });
}

async function main() {
  let serverProc = null;

  if (!(await isServerUp())) {
    console.log('→ Vite-Dev-Server nicht erreichbar — starte ihn nun...');
    serverProc = spawn('npx', ['vite', '--port', String(PORT)], {
      stdio: ['ignore', 'pipe', 'pipe']
    });

    serverProc.stdout.on('data', d => process.stdout.write(`[vite] ${d}`));
    serverProc.stderr.on('data', d => process.stderr.write(`[vite] ${d}`));

    const ready = await waitFor(isServerUp, 30000);
    if (!ready) {
      serverProc.kill();
      throw new Error('Vite-Server nicht innerhalb von 30 s gestartet.');
    }
  } else {
    console.log('→ Vite-Server läuft bereits.');
  }

  try {
    await runDecktape();
    console.log(`\n✓ PDF erzeugt: ${OUT_FILE}`);
  } finally {
    if (serverProc) {
      serverProc.kill();
    }
  }
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
