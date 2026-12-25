/**
 * Remove a flag from a code block's meta string.
 *
 * Quoted values and /word/ highlights are matched to be left alone. A highlight
 * may follow a space, `title="..."`, `caption="..."`, `{1,2}` or `{1,2}#id`; any
 * other slash is taken to be part of a path or URL. It cannot run into a title or
 * caption, which rehype-pretty-code takes out first.
 */
export function removeFlag(meta: string, flag: "plain" | "twoslash"): string {
	return meta.replace(
		/(?<=^|[\s}]|(?:title|caption)="[^"]*"|\}#[a-zA-Z0-9]+)\/(?:(?!(?:title|caption)=")[^/])+\/|"[^"]*"|'[^']*'|(?<!\S)(?:plain|twoslash)(?![^\s{])/g,
		(match) => (match === flag ? "" : match),
	);
}
