const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { readBounds } = require("../pet");

test("readBounds falls back and enforces minimum pet size", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "personal-assistant-pet-"));
  const boundsPath = path.join(dir, "window.json");

  assert.deepEqual(readBounds(boundsPath), { width: 300, height: 340 });
  fs.writeFileSync(boundsPath, JSON.stringify({ x: 12.4, y: 9.7, width: 50, height: 60 }));
  assert.deepEqual(readBounds(boundsPath), { x: 12, y: 10, width: 300, height: 340 });
});
