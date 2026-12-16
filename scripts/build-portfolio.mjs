import { spawnSync } from "node:child_process";

// Production CI runs npm run build. A private review must opt out of indexing.
// Spanish blog remains a separate, off-by-default rollout.
const env = { ...process.env };
if (!env.NEXT_PUBLIC_SPANISH_LAUNCH) {
  env.NEXT_PUBLIC_SPANISH_LAUNCH = env.NEXT_PUBLIC_SPANISH_REVIEW === "1" ? "0" : "1";
}
env.NEXT_PUBLIC_SPANISH_BLOG ||= "0";
const calls = [
  ["scripts/check-spanish-launch.mjs"],
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  ["scripts/finalize-spanish-export.mjs"],
];
for (const args of calls) {
  const result = spawnSync(process.execPath, args, { env, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
