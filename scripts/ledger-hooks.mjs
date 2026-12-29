// Lets plain Node import the content modules: adds ".ts" to bare relative paths and reads .json imports.
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
export async function resolve(spec, ctx, next) {
  if (spec.startsWith("@/")) spec = pathToFileURL(path.resolve("src", spec.slice(2))).href;
  if ((spec.startsWith(".") || spec.startsWith("file:")) && !path.extname(spec)) {
    const base = spec.startsWith("file:") ? fileURLToPath(spec) : path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec);
    for (const ext of [".ts", ".tsx"]) if (existsSync(base + ext)) return next(pathToFileURL(base + ext).href, ctx);
  }
  if (spec.endsWith(".json")) return next(spec, { ...ctx, importAttributes: { type: "json" } });
  return next(spec, ctx);
}
export async function load(url, ctx, next) {
  if (url.endsWith(".json")) return next(url, { ...ctx, importAttributes: { type: "json" } });
  return next(url, ctx);
}
