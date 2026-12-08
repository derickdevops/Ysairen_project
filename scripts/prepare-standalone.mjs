import { cpSync } from "node:fs";

// Next.js standalone output omits these assets; include them for local production runs.
cpSync("public", ".next/standalone/public", { recursive: true });
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
