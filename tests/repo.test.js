// SPDX-License-Identifier: AGPL-3.0-or-later
// Author: Pedro Sordo Martinez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("repo files, SPDX, authorship, trilingual markers, screenshot and DOI", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const readme = fs.readFileSync("README.md", "utf8");
  const cff = fs.readFileSync("CITATION.cff", "utf8");
  const license = fs.readFileSync("LICENSE", "utf8");
  assert.ok(html.includes("AGPL-3.0-or-later"));
  assert.ok(html.includes("Pedro Sordo"));
  assert.ok(html.includes("amurlaniakea@gmail.com"));
  assert.ok(license.includes("GNU AFFERO GENERAL PUBLIC LICENSE"));
  assert.ok(license.includes("Version 3"));
  assert.ok(readme.includes("Espanol") || readme.includes("Español"));
  assert.ok(readme.includes("Francais") || readme.includes("Français"));
  assert.ok(readme.includes("English"));
  assert.ok(fs.existsSync("assets/screenshot.png"));
  assert.ok(readme.includes("assets/screenshot.png"));
  assert.ok(cff.includes("10.5281/zenodo.24983414"));
  assert.ok(cff.includes("10.5281/zenodo.24983413"));
  assert.ok(readme.includes("10.5281/zenodo.24983414"));
  assert.ok(readme.includes("10.5281/zenodo.24983413"));
});
