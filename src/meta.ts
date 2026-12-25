/**
 * Remove the `plain` flag from a code block's meta string.
 *
 * Quoted values and /word/ highlights are matched to be left alone. A highlight
 * may follow a space, `title="..."`, `caption="..."`, `{1,2}` or `{1,2}#id`; any
 * other slash is taken to be part of a path or URL.
 */
export function removePlainFlag(meta: string): string {
	return meta.replace(
		/(?<=^|[\s}]|(?:title|caption)="[^"]*"|\}#[a-zA-Z0-9]+)\/[^/]+\/|"[^"]*"|'[^']*'|(?<!\S)plain(?!\S)/g,
		(match) => (match === "plain" ? "" : match),
	);
}
