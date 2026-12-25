/**
 * Remove the first use of a flag from a code block's meta string.
 *
 * Quoted values and /word/ highlights are matched to be left alone. A highlight
 * may follow a space, `title="..."`, `caption="..."`, `{1,2}` or `{1,2}#id`; any
 * other slash is taken to be part of a path or URL. A title or caption inside a
 * highlight is skipped whole, because rehype-pretty-code takes those out first.
 */
export function removeFlag(meta: string, flag: "plain" | "twoslash"): string {
	let found = false;
	return meta.replace(
		/(?<=^|[\s}]|(?:title|caption)="[^"]*"|\}#[a-zA-Z0-9]+)\/(?:(?:title|caption)="[^"]*"|(?!(?:title|caption)=")[^/])+\/|"[^"]*"|(?<![^\s=])'[^']*'|(?<!\S)plain(?!\S)|\btwoslash\b/g,
		(match) => {
			if (found || match !== flag) return match;
			found = true;
			return "";
		},
	);
}
