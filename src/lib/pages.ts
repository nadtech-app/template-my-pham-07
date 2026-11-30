import fs from "node:fs";
import path from "node:path";

export type PageScript = { src?: string; code?: string };
export type Page = { slug: string; title: string; description: string; css: string[]; scripts: PageScript[]; body: string };

const dir = path.join(process.cwd(), "src/data/pages");

export const allPages = (): Page[] =>
  fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));

export const getPage = (slug: string) => allPages().find((p) => p.slug === slug);
