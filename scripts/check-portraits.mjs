import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { selectEdition } from '../locales/editions.js';
import { makePortrait } from '../assets/portraits.js';

class Element {
  constructor(tag) { this.tag = tag; this.children = []; }
  append(...children) { this.children.push(...children); }
  addEventListener() {}
}

globalThis.document = { createElement: (tag) => new Element(tag) };
const { graph } = selectEdition('ja');
const seen = new Set();
for (const person of graph.people) {
  assert.ok(graph.nodes.some((node) => node.id === person.anchor), `Missing detail: ${person.id}`);
  const figure = makePortrait(person.id);
  assert.ok(figure, `Missing portrait: ${person.id}`);
  const [img, caption] = figure.children;
  assert.equal(img.tag, 'img');
  assert.equal(img.width, 640);
  assert.equal(img.height, 640);
  assert.ok(img.alt.startsWith(person.name), `Unexpected alt: ${person.id}`);
  assert.equal(caption.textContent, person.name);
  assert.ok(!seen.has(img.src), `Reused portrait: ${person.id}`);
  seen.add(img.src);
  const file = readFileSync(new URL(img.src));
  assert.equal(file.toString('ascii', 0, 4), 'RIFF');
  assert.equal(file.toString('ascii', 8, 12), 'WEBP');
}
console.log(`Verified distinct portrait files and detail routes for ${graph.people.length} public figures.`);
