import { readFileSync } from "node:fs";

export const site = JSON.parse(readFileSync(new URL("../site.json", import.meta.url), "utf8"));
