import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
    removeDtsMapComments,
    withoutMapComment,
} from "../../scripts/dts-map-comment.ts";

// The packages build no declaration map: their tsdown configs run scripts/dts-map-comment.ts.
describe("the declarations' source map comment", () => {
    it("is removed from the end of a declaration file", () => {
        expect(
            withoutMapComment(
                "export { a };\n//# sourceMappingURL=index.d.ts.map",
            ),
        ).toBe("export { a };\n");
        expect(
            withoutMapComment(
                "export { a };\n//# sourceMappingURL=index.d.mts.map\n",
            ),
        ).toBe("export { a };\n");
    });

    it("leaves a file without one, and a comment that is not the last line, as they are", () => {
        const plain = "export { a };\n";
        expect(withoutMapComment(plain)).toBe(plain);
        const inside = "//# sourceMappingURL=index.d.ts.map\nexport { a };\n";
        expect(withoutMapComment(inside)).toBe(inside);
    });

    it("rewrites only the built declarations", async () => {
        const outDir = await mkdtemp(join(tmpdir(), "dts-map-comment-"));
        try {
            const script = "export {};\n//# sourceMappingURL=index.js.map";
            const types = "export {};\n//# sourceMappingURL=index.d.ts.map";
            await writeFile(join(outDir, "index.js"), script);
            await writeFile(join(outDir, "index.d.ts"), types);
            await removeDtsMapComments({
                chunks: [
                    { fileName: "index.js", outDir },
                    { fileName: "index.d.ts", outDir },
                ],
            });
            expect(await readFile(join(outDir, "index.js"), "utf8")).toBe(
                script,
            );
            expect(await readFile(join(outDir, "index.d.ts"), "utf8")).toBe(
                "export {};\n",
            );
        } finally {
            await rm(outDir, { recursive: true });
        }
    });
});
