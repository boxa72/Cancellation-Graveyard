import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import Ajv, { type AnySchema } from "ajv";
import addFormats from "ajv-formats";

const RECIPES_DIR = join(import.meta.dirname, "..", "src", "recipes");
const SCHEMA_PATH = join(RECIPES_DIR, "schema.json");

function main(): void {
  const schema = JSON.parse(readFileSync(SCHEMA_PATH, "utf-8")) as AnySchema;
  const ajv = new Ajv({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);

  const parsedIndex: unknown = JSON.parse(
    readFileSync(join(RECIPES_DIR, "index.json"), "utf-8"),
  );
  if (
    !Array.isArray(parsedIndex) ||
    !parsedIndex.every((file): file is string => typeof file === "string")
  ) {
    throw new Error("index.json must contain an array of filenames");
  }
  const index = parsedIndex;
  const jsonFiles = readdirSync(RECIPES_DIR).filter(
    (f) => f.endsWith(".json") && f !== "schema.json" && f !== "index.json",
  );

  let failed = false;

  for (const file of jsonFiles) {
    if (!index.includes(file)) {
      console.error(`✗ ${file}: present on disk but missing from index.json`);
      failed = true;
      continue;
    }

    const data: unknown = JSON.parse(readFileSync(join(RECIPES_DIR, file), "utf-8"));
    const valid = validate(data);

    if (valid !== true) {
      failed = true;
      console.error(`✗ ${file}:`);
      for (const err of validate.errors ?? []) {
        console.error(`    ${err.instancePath === "" ? "/" : err.instancePath} ${err.message ?? "validation error"}`);
      }
    } else {
      console.log(`✓ ${file}`);
    }
  }

  for (const file of index) {
    if (!jsonFiles.includes(file)) {
      console.error(`✗ index.json references missing file: ${file}`);
      failed = true;
    }
  }

  if (failed) {
    console.error("\nRecipe validation failed.");
    process.exit(1);
  }

  console.log("\nAll recipes valid.");
}

main();
