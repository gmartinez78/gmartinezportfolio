import { existsSync } from "node:fs";
const launching = process.env.NEXT_PUBLIC_SPANISH_LAUNCH === "1";
const reviewing = process.env.NEXT_PUBLIC_SPANISH_REVIEW === "1";
if (launching && reviewing) throw new Error("Review and launch cannot be enabled together.");
if (launching && existsSync(".spanish-review-only")) throw new Error("Cannot publish from a review-only checkout.");
if (process.env.NEXT_PUBLIC_SPANISH_BLOG === "1") throw new Error("The blog is intentionally excluded from this Spanish release.");
