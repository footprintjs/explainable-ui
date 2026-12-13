import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { isAbsolute, join } from "node:path";
import { rollup } from "rollup";
import { dts } from "rollup-plugin-dts";
import { defineConfig } from "tsup";
import type { Options } from "tsup";

// A .ts entry can make rollup-plugin-dts retain a TypeScript program for
// each external declaration it follows. Give it an emitted .d.ts entry
// instead. Keep the tree inside this project so peer imports still resolve.
async function writeGraphDeclarations(name: string) {
  const directory = mkdtempSync(join(process.cwd(), ".graph-declarations-"));
  try {
    const local = createRequire(join(process.cwd(), "package.json"));
    execFileSync(process.execPath, [
      local.resolve("typescript/bin/tsc"), "--project", "tsconfig.json",
      "--emitDeclarationOnly", "--noEmitOnError", "--declarationMap", "false",
      "--rootDir", ".", "--outDir", directory,
    ], { stdio: "inherit" });

    // Graph-only hosts omit the reader. Inline its types and leave other
    // peers external. The separate /record build keeps its reader imports.
    const bundle = await rollup({
      input: join(directory, "src", `${name}.d.ts`),
      external: id => !id.startsWith(".") && !isAbsolute(id) &&
        id !== "foottrace" && !id.startsWith("foottrace/"),
      plugins: [dts({ respectExternal: true })],
    });
    try {
      for (const extension of ["ts", "cts"]) {
        await bundle.write({ file: `dist/${name}.d.${extension}`, format: "es" });
      }
    } finally {
      await bundle.close();
    }
  } finally {
    rmSync(directory, { recursive: true });
  }
}

// Keep the independent JS builds. Each caller receives its own failure,
// and a failed watch build cannot prevent a later rebuild from starting.
let declarations = Promise.resolve();
function graphEntry(name: string, input: string): Options {
  return {
    entry: { [name]: input },
    format: ["esm", "cjs"],
    sourcemap: true,
    external: ["react", "react-dom", "@xyflow/react", "dagre"],
    esbuildOptions(options) {
      options.jsx = "automatic";
    },
    onSuccess() {
      const build = () => writeGraphDeclarations(name);
      declarations = declarations.then(build, build);
      return declarations;
    },
  };
}

export default defineConfig([
  graphEntry("index", "src/index.ts"),
  graphEntry("flowchart", "src/flowchart.ts"),
  {
    entry: { record: "src/record/index.ts" },
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    external: ["react", "foottrace"],
    esbuildOptions(options) {
      options.jsx = "automatic";
    },
  },
]);
