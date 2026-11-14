#!/usr/bin/env node
/*
 * Static build script. Reads full-page HTML sources from src/pages/, replaces
 * <!-- INCLUDE:name --> markers with the matching partial from src/partials/,
 * and writes the result to its mapped output path. No bundler, no runtime
 * framework — the output is plain static HTML/CSS/JS served as-is.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PAGES_DIR = path.join(ROOT, "src", "pages");
const PARTIALS_DIR = path.join(ROOT, "src", "partials");

// src page (relative to src/pages/) -> output path (relative to repo root)
const PAGE_MAP = {
  "index.html": "index.html",
  "leistungen/index.html": "leistungen/index.html",
  "leistungen/architekturmodelle.html": "leistungen/architekturmodelle/index.html",
  "leistungen/produkt-designmodelle.html": "leistungen/produkt-designmodelle/index.html",
  "leistungen/praesentationsmodelle.html": "leistungen/praesentationsmodelle/index.html",
  "projekte/index.html": "projekte/index.html",
  "projekte/logo-wandschild.html": "projekte/logo-wandschild/index.html",
  "ueber-uns/index.html": "ueber-uns/index.html",
  "kontakt/index.html": "kontakt/index.html",
  "impressum/index.html": "impressum/index.html"
};

const partialCache = new Map();

function readPartial(name) {
  if (partialCache.has(name)) return partialCache.get(name);
  const file = path.join(PARTIALS_DIR, `${name}.html`);
  const content = fs.readFileSync(file, "utf8");
  partialCache.set(name, content);
  return content;
}

function resolveIncludes(html, depth) {
  if (depth > 5) throw new Error("Include recursion too deep — check for a cycle.");
  return html.replace(/<!--\s*INCLUDE:([a-zA-Z0-9/_-]+)\s*-->/g, (_, name) => {
    return resolveIncludes(readPartial(name), depth + 1);
  });
}

function build() {
  let count = 0;
  for (const [srcRel, outRel] of Object.entries(PAGE_MAP)) {
    const srcPath = path.join(PAGES_DIR, srcRel);
    const outPath = path.join(ROOT, outRel);
    const raw = fs.readFileSync(srcPath, "utf8");
    const resolved = resolveIncludes(raw, 0);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, resolved, "utf8");
    console.log(`built  ${srcRel}  ->  ${outRel}`);
    count++;
  }
  console.log(`\n${count} page(s) built.`);
}

build();
