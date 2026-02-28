#!/usr/bin/env node
/**
 * run-cli.js — External AI CLI runner for kkirikkiri
 *
 * Runs Codex or Gemini CLI in background, writes results to a temp file.
 * Used by the team-builder skill to integrate external models.
 *
 * Usage:
 *   node run-cli.js --provider codex --prompt-file /tmp/task.md --output-file /tmp/result.md
 *   node run-cli.js --provider gemini --prompt-file /tmp/task.md --output-file /tmp/result.md
 *   node run-cli.js --check codex   # Check if CLI is installed
 *   node run-cli.js --check gemini  # Check if CLI is installed
 */
const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const USAGE = {
  message: 'Usage: node run-cli.js --provider <codex|gemini> --prompt-file <prompt.md> --output-file <result.md>',
  examples: [
    'node run-cli.js --provider codex --prompt-file /tmp/task.md --output-file /tmp/result.md',
    'node run-cli.js --provider gemini --prompt-file /tmp/task.md --output-file /tmp/result.md',
    'node run-cli.js --check codex',
    'node run-cli.js --check gemini',
  ],
};

function exitJson(payload, code = 1) {
  console.log(JSON.stringify(payload));
  process.exit(code);
}

function failIfInvalidProvider(provider) {
  if (provider !== 'codex' && provider !== 'gemini') {
    throw new Error(`Unsupported provider: ${provider}`);
  }
}

function checkCli(provider) {
  failIfInvalidProvider(provider);

  try {
    const cliPath = execSync(`which ${provider}`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();

    const version = execSync(`${provider} --version`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
      .toString()
      .trim() || null;

    return {
      installed: true,
      path: cliPath || null,
      version: version || null,
    };
  } catch (error) {
    return {
      installed: false,
      path: null,
      version: null,
    };
  }
}

function writePromptFile(promptPath, content) {
  const target = path.resolve(promptPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, 'utf8');
}

function validatePath(filePath) {
  const resolved = path.resolve(filePath);
  // Block paths with shell metacharacters that could enable injection
  if (/[`$\\!;|&<>(){}]/.test(path.basename(filePath))) {
    throw new Error(`File path contains unsafe characters: ${filePath}`);
  }
  return resolved;
}

function runCliBackground(provider, promptFile, outputFile) {
  failIfInvalidProvider(provider);

  const prompt = validatePath(promptFile);
  const output = validatePath(outputFile);

  if (!fs.existsSync(prompt)) {
    throw new Error(`Prompt file not found: ${prompt}`);
  }

  fs.mkdirSync(path.dirname(output), { recursive: true });

  let child;

  if (provider === 'codex') {
    const args = [
      '--full-auto',
      '--quiet',
      '-m',
      'o3',
      '--output-file',
      output,
      prompt,
    ];

    child = spawn('codex', args, {
      detached: true,
      stdio: 'ignore',
    });
  } else {
    // Gemini: capture stdout to file without shell: true
    const outStream = fs.openSync(output, 'w');
    const args = [
      '--yolo',
      '-m',
      'gemini-2.5-pro',
      prompt,
    ];

    child = spawn('gemini', args, {
      detached: true,
      stdio: ['ignore', outStream, outStream],
    });

    child.on('exit', () => {
      try { fs.closeSync(outStream); } catch (_) { /* already closed */ }
    });
  }

  child.unref();

  return {
    pid: child.pid,
    provider,
    outputFile: output,
    startTime: new Date(),
  };
}

function checkResult(outputFile) {
  const target = path.resolve(outputFile);

  if (!fs.existsSync(target)) {
    return {
      done: false,
      content: null,
      size: 0,
    };
  }

  const stat = fs.statSync(target);

  if (!stat.isFile() || stat.size <= 0) {
    return {
      done: false,
      content: null,
      size: Number(stat.size || 0),
    };
  }

  const content = fs.readFileSync(target, 'utf8');

  return {
    done: content.length > 0,
    content: content || null,
    size: Number(content.length || 0),
  };
}

async function waitForResult(outputFile, timeoutMs = 600000, pollIntervalMs = 5000) {
  const startTime = Date.now();

  while (true) {
    const current = checkResult(outputFile);

    if (current.done) {
      return {
        content: current.content,
        elapsed: Date.now() - startTime,
      };
    }

    if (Date.now() - startTime >= timeoutMs) {
      throw new Error(`Timed out waiting for result: ${outputFile}`);
    }

    await new Promise((resolve) => {
      setTimeout(resolve, pollIntervalMs);
    });
  }
}

async function main() {
  const args = process.argv.slice(2);

  if (!args.length) {
    exitJson({
      error: 'Missing arguments',
      ...USAGE,
    }, 1);
  }

  if (args[0] === '--check') {
    const provider = args[1];

    if (!provider) {
      exitJson({
        error: 'Missing provider for --check',
        ...USAGE,
      }, 1);
    }

    const result = checkCli(provider);
    console.log(JSON.stringify(result));
    process.exit(result.installed ? 0 : 1);
  }

  let provider;
  let promptFile;
  let outputFile;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--provider') {
      provider = args[i + 1];
      i++;
      continue;
    }

    if (args[i] === '--prompt-file') {
      promptFile = args[i + 1];
      i++;
      continue;
    }

    if (args[i] === '--output-file') {
      outputFile = args[i + 1];
      i++;
      continue;
    }
  }

  if (!provider || !promptFile || !outputFile) {
    exitJson({
      error: 'Missing required arguments: --provider, --prompt-file, --output-file',
      ...USAGE,
    }, 1);
  }

  try {
    failIfInvalidProvider(provider);
  } catch (error) {
    exitJson({
      error: error.message,
      ...USAGE,
    }, 1);
  }

  const cliInfo = checkCli(provider);
  if (!cliInfo.installed) {
    exitJson({
      error: `${provider} CLI is not installed`,
      checked: cliInfo,
      ...USAGE,
    }, 1);
  }

  const result = runCliBackground(provider, promptFile, outputFile);
  console.log(JSON.stringify(result));
}

main().catch((err) => {
  console.error(JSON.stringify({ error: err.message }));
  process.exit(1);
});
