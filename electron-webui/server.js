const fs = require("fs");
const http = require("http");
const path = require("path");
const { spawn, spawnSync } = require("child_process");

function parseArgs(argv) {
  const values = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--dev") values.dev = true;
    if (arg === "--root" && argv[index + 1]) values.root = argv[index + 1];
    if (arg === "--host" && argv[index + 1]) values.host = argv[index + 1];
    if (arg === "--port" && argv[index + 1]) values.port = argv[index + 1];
    if (arg === "--dev-url" && argv[index + 1]) values.devUrl = argv[index + 1];
  }
  return values;
}

function buildRuntime(argv, env, dirname) {
  const args = parseArgs(argv);
  const root = path.resolve(args.root || env.PERSONAL_ASSISTANT_AGENT_ROOT || path.join(dirname, ".."));
  const host = args.host || env.PERSONAL_ASSISTANT_AGENT_WEBUI_HOST || "127.0.0.1";
  const port = validPort(args.port || env.PERSONAL_ASSISTANT_AGENT_WEBUI_PORT, 8765);
  const browserHost = host === "0.0.0.0" ? "127.0.0.1" : host;
  const webuiUrl = `http://${browserHost}:${port}`;
  const dev = Boolean(args.dev);

  return {
    root,
    host,
    port,
    dev,
    webuiUrl,
    healthUrl: `${webuiUrl}/api/diagnostics`,
    windowUrl: dev ? args.devUrl || env.PERSONAL_ASSISTANT_AGENT_WEBUI_DEV_URL || "http://127.0.0.1:5173" : webuiUrl,
    startupTimeoutMs: validPositiveInt(env.PERSONAL_ASSISTANT_AGENT_DESKTOP_STARTUP_TIMEOUT_MS, 30000),
  };
}

function validPort(value, fallback) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : fallback;
}

function validPositiveInt(value, fallback) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function pythonCandidates(root) {
  const candidates = [];
  if (process.env.PERSONAL_ASSISTANT_AGENT_PYTHON) {
    candidates.push({ command: process.env.PERSONAL_ASSISTANT_AGENT_PYTHON, prefix: [] });
  }
  if (process.platform === "win32") {
    candidates.push({ command: path.join(root, ".venv-desktop", "Scripts", "python.exe"), prefix: [] });
    candidates.push({ command: path.join(root, ".venv", "Scripts", "python.exe"), prefix: [] });
    candidates.push({ command: "py", prefix: ["-3"] });
  } else {
    candidates.push({ command: path.join(root, ".venv-desktop", "bin", "python"), prefix: [] });
    candidates.push({ command: path.join(root, ".venv", "bin", "python"), prefix: [] });
    candidates.push({ command: "python3", prefix: [] });
  }
  candidates.push({ command: "python", prefix: [] });
  return candidates;
}

function findBackend(root) {
  const bundled = process.env.PERSONAL_ASSISTANT_AGENT_BACKEND;
  if (bundled && fs.existsSync(bundled)) {
    return { command: bundled, prefix: [], kind: "frozen" };
  }

  for (const candidate of pythonCandidates(root)) {
    if (path.isAbsolute(candidate.command) && !fs.existsSync(candidate.command)) {
      continue;
    }
    const result = spawnSync(candidate.command, [
      ...candidate.prefix,
      "-c",
      "import agent.cli; import aiohttp; import loguru",
    ], {
      cwd: root,
      encoding: "utf8",
      windowsHide: true,
    });
    if (result.status === 0) {
      return { ...candidate, kind: "python" };
    }
  }
  return null;
}

function backendArgs(runtime, backend) {
  const commandArgs = [
    "--root",
    runtime.root,
    "web",
    "--host",
    runtime.host,
    "--port",
    String(runtime.port),
    "--no-open",
  ];
  if (backend.kind === "frozen") {
    return commandArgs;
  }
  return [...backend.prefix, "-m", "agent.cli", ...commandArgs];
}

function startBackend(runtime, backend) {
  const child = spawn(backend.command, backendArgs(runtime, backend), {
    cwd: runtime.root,
    env: {
      ...process.env,
      PERSONAL_ASSISTANT_AGENT_ROOT: runtime.root,
      PYTHONUNBUFFERED: "1",
    },
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  child.stdout.on("data", (chunk) => console.log(`[backend] ${chunk.toString().trimEnd()}`));
  child.stderr.on("data", (chunk) => console.error(`[backend] ${chunk.toString().trimEnd()}`));
  return child;
}

function isServerReady(url, timeoutMs = 1200) {
  return new Promise((resolve) => {
    const request = http.get(url, { timeout: timeoutMs }, (response) => {
      response.resume();
      resolve(response.statusCode === 200);
    });
    request.on("timeout", () => request.destroy());
    request.on("error", () => resolve(false));
  });
}

async function waitForServer(url, timeoutMs, child) {
  const deadline = Date.now() + timeoutMs;
  let exitCode = child.exitCode;
  let spawnError = null;
  const onExit = (code) => {
    exitCode = code;
  };
  const onError = (error) => {
    spawnError = error;
  };
  child.once("exit", onExit);
  child.once("error", onError);

  try {
    while (Date.now() < deadline) {
      if (spawnError) {
        throw new Error(`无法启动 Python 后端：${spawnError.message}`);
      }
      if (exitCode !== null) {
        throw new Error(`Python 后端启动失败，退出码：${exitCode}`);
      }
      if (await isServerReady(url)) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
    throw new Error(`等待 Python 后端启动超时（${Math.round(timeoutMs / 1000)} 秒）。`);
  } finally {
    child.off("exit", onExit);
    child.off("error", onError);
  }
}

function stopBackend(child) {
  if (child && child.exitCode === null && !child.killed) {
    child.kill();
  }
}

module.exports = {
  backendArgs,
  buildRuntime,
  findBackend,
  findPython: findBackend,
  isServerReady,
  parseArgs,
  startBackend,
  stopBackend,
  waitForServer,
};
