import assert from "node:assert/strict";
import { test } from "node:test";
import { removeFlag } from "../src/meta.ts";

const untouched = [
	"twoslash /one plain two/",
	'twoslash title="one plain two"',
	"twoslash {1,2}/foo plain bar/",
	'twoslash title="Example"/one plain two/',
	"twoslash {1,2}#a/foo plain bar/",
	'twoslash /one plain title="A"two/',
];
for (const meta of untouched) {
	test(`keeps: ${meta}`, () => assert.equal(removeFlag(meta, "plain"), meta));
}

const flagged = [
	["twoslash plain", "twoslash "],
	['twoslash file="src"/a.luau plain dir=src/b', 'twoslash file="src"/a.luau  dir=src/b'],
	["twoslash url=https://a.dev/x/y plain ref=b/c", "twoslash url=https://a.dev/x/y  ref=b/c"],
	['twoslash title="src/a.luau" plain /foo/', 'twoslash title="src/a.luau"  /foo/'],
	['twoslash title="A"/tmp plain caption="src/b"', 'twoslash title="A"/tmp  caption="src/b"'],
	['twoslash title="Example"/foo/ plain', 'twoslash title="Example"/foo/ '],
];
for (const [meta, expected] of flagged) {
	test(`removes: ${meta}`, () => assert.equal(removeFlag(meta, "plain"), expected));
}

const twoslash = [
	['title="twoslash demo"/a twoslash b/', 'title="twoslash demo"/a twoslash b/'],
	['title="twoslash demo" twoslash{1}', 'title="twoslash demo" {1}'],
	['title="A"twoslash/foo/', 'title="A"/foo/'],
	["twoslash showLineNumbers/a twoslash b/", " showLineNumbers/a twoslash b/"],
	[`file=O'Brien.luau twoslash title="What's new"`, `file=O'Brien.luau  title="What's new"`],
];
for (const [meta, expected] of twoslash) {
	test(`reads twoslash in: ${meta}`, () => assert.equal(removeFlag(meta, "twoslash"), expected));
}
