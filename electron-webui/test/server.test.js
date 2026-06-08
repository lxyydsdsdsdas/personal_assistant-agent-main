const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const path = require("node:path");
const test = require("node:test");

const { backendArgs, buildRuntime, parseArgs, waitForServer } = require("../server");

test("parseArgs reads desktop options", () => {
  assert.deepEqual(
    parseArgs(["--dev", "--root", "repo", "--host", "0.0.0.0", "--port", "9000"]),
    { dev: true, root: "repo", host: "0.0.0.0", port: "9000" },
  );
});

test("buildRuntime uses a reachable browser host", () => {
  const runtime = buildRuntime(
    ["--root", "repo", "--host", "0.0.0.0", "--port", "9000"],
    {},
    path.join("workspace", "electron-webui"),
  );

  assert.equal(runtime.host, "0.0.0.0");
  assert.equal(runtime.webuiUrl, "http://127.0.0.1:9000");
  assert.equal(runtime.windowUrl, runtime.webuiUrl);
  assert.equal(runtime.healthUrl, "http://127.0.0.1:9000/api/diagnostics");
});

test("backendArgs starts the project CLI without opening a browser", () => {
  const runtime = buildRuntime(["--root", "repo"], {}, path.join("workspace", "electron-webui"));
  const args = backendArgs(runtime, { command: "python", prefix: [], kind: "python" });

  assert.deepEqual(args.slice(0, 5), ["-m", "agent.cli", "--root", runtime.root, "web"]);
  assert.ok(args.includes("--no-open"));
});

test("backendArgs starts a frozen backend directly", () => {
  const runtime = buildRuntime(["--root", "repo"], {}, path.join("workspace", "electron-webui"));
  const args = backendArgs(runtime, { command: "backend.exe", prefix: [], kind: "frozen" });

  assert.deepEqual(args.slice(0, 3), ["--root", runtime.root, "web"]);
  assert.ok(args.includes("--no-open"));
});

test("waitForServer reports a backend that already exited", async () => {
  const child = new EventEmitter();
  child.exitCode = 1;

  await assert.rejects(
    waitForServer("http://127.0.0.1:1/api/diagnostics", 100, child),
    /退出码：1/,
  );
});
