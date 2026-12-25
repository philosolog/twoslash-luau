import assert from "node:assert/strict";
import { test } from "node:test";
import { removeFlag } from "../src/meta.ts";

const untouched = [
	"twoslash /one plain two/",
	'twoslash title="one plain two"',
	"twoslash {1,2}/foo plain bar/",
	'twoslash title="Example"/one plain two/',
	"twoslash {1,2}#a/foo plain bar/",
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

test("removes only the twoslash flag, not the word in a title or highlight", () => {
	const meta = 'title="twoslash demo"/a twoslash b/';
	assert.equal(removeFlag(meta, "twoslash"), meta);
	assert.equal(removeFlag(`${meta} twoslash{1}`, "twoslash"), `${meta} {1}`);
});
