import { mkdir, writeFile } from "node:fs/promises";

const outputDirectory = new URL("../dist/server/", import.meta.url);

await mkdir(outputDirectory, { recursive: true });
await writeFile(
  new URL("index.js", outputDirectory),
  `export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
`,
);
