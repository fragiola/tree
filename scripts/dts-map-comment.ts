// From Dockable (fragiola/dockable, scripts/dts-map-comment.ts), same author and licence.
// The declarations a package ships end with no `//# sourceMappingURL=` comment. With `sourcemap`
// on (the JavaScript's), tsdown writes that comment in `index.d.ts` too, while no declaration map
// is built (`declarationMap` is off) or packed: the line pointed at a file that does not exist.
// Each package's tsdown config runs this once its build is done.
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const MAP_COMMENT = /\n?\/\/# sourceMappingURL=\S+\.d\.[cm]?ts\.map\s*$/;

/** The declaration source without its trailing source map comment. */
export function withoutMapComment(source: string): string {
    return source.replace(MAP_COMMENT, "\n");
}

/** A tsdown `build:done` hook: rewrites the built declarations without the comment. */
export async function removeDtsMapComments(context: {
    chunks: readonly { fileName: string; outDir: string }[];
}): Promise<void> {
    for (const chunk of context.chunks) {
        if (!/\.d\.[cm]?ts$/.test(chunk.fileName)) {
            continue;
        }
        const file = join(chunk.outDir, chunk.fileName);
        const source = await readFile(file, "utf8");
        const cleaned = withoutMapComment(source);
        if (cleaned !== source) {
            await writeFile(file, cleaned);
        }
    }
}
