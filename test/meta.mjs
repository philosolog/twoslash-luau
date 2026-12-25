import assert from "node:assert/strict";
import { test } from "node:test";
import { removePlainFlag } from "../src/meta.ts";

const untouched = [
	"twoslash /one plain two/",
	'twoslash title="one plain two"',
	"twoslash {1,2}/foo plain bar/",
	'twoslash title="Example"/one plain two/',
	"twoslash {1,2}#a/foo plain bar/",
];
for (const meta of untouched) {
	test(`keeps: ${meta}`, () => assert.equal(removePlainFlag(meta), meta));
}

const flagged = [
	["twoslash plain", "twoslash "],
	['twoslash file="src"/a.luau plain dir=src/b', 'twoslash file="src"/a.luau  dir=src/b'],
	["twoslash url=https://a.dev/x plain ref=b/c", "twoslash url=https://a.dev/x  ref=b/c"],
	['twoslash title="src/a.luau" plain /foo/', 'twoslash title="src/a.luau"  /foo/'],
	['twoslash title="Example"/foo/ plain', 'twoslash title="Example"/foo/ '],
	["twoslash {1}#a/foo/ plain", "twoslash {1}#a/foo/ "],
];
for (const [meta, expected] of flagged) {
	test(`removes: ${meta}`, () => assert.equal(removePlainFlag(meta), expected));
}
