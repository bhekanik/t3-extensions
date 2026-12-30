import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const [directory, mode, ...extra] = process.argv.slice(2);
if (!directory || extra.length || (mode && mode !== "--check")) {
  throw new Error("Usage: node build.mts <clean T3 Code checkout> [--check]");
}

const cwd = resolve(directory);
const patches = join(import.meta.dirname, "patches");
const git = (...args: string[]) =>
  execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }).trim();
if (git("rev-parse", "--show-prefix") || git("status", "--porcelain")) {
  throw new Error("Use the root of a clean T3 Code checkout.");
}

const version = git("describe", "--tags", "--exact-match", "--match", "v[0-9]*").slice(1);
const versions = readdirSync(patches)
  .flatMap(
    (file) => /^sorted-reply-(\d+\.\d+\.\d+(?:-nightly\.\d+\.\d+)?)\.patch$/.exec(file)?.[1] ?? [],
  )
  .sort((a, b) => b.localeCompare(a, "en", { numeric: true }));
const exact = versions.includes(version);
const candidates = exact ? [version] : versions;
const temp = mkdtempSync(join(git("rev-parse", "--absolute-git-dir"), "sorted-reply-"));

function prepare() {
  const env = { ...process.env, GIT_INDEX_FILE: join(temp, "index") };
  const options = { cwd, env, maxBuffer: 16 * 1024 * 1024 };
  for (const candidate of candidates) {
    execFileSync("git", ["read-tree", "HEAD"], options);
    execFileSync("git", ["apply", "--cached", join(patches, "shared.patch")], options);
    try {
      execFileSync("git", ["apply", "--cached", join(patches, `sorted-reply-${candidate}.patch`)], {
        ...options,
        stdio: ["ignore", "ignore", exact ? "inherit" : "pipe"],
      });
    } catch (error) {
      if (exact) throw error;
      continue;
    }
    console.log(`T3 Code ${version} accepts the ${candidate} patch.`);
    if (!exact) console.warn("This version needs a manual check before you use it.");
    return execFileSync(
      "git",
      ["diff", "--cached", "--binary", "--no-ext-diff", "--src-prefix=a/", "--dst-prefix=b/"],
      options,
    );
  }
  throw new Error(`No patch applies to T3 Code ${version}. Your checkout is unchanged.`);
}

const patch = (() => {
  try {
    return prepare();
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
})();
execFileSync("git", ["apply", mode === "--check" ? "--check" : "--index", "-"], {
  cwd,
  input: patch,
});
if (!mode) {
  execFileSync("pnpm", ["install", "--frozen-lockfile"], { cwd, stdio: "inherit" });
  const web = join(cwd, "apps/web");
  const run = (...args: string[]) =>
    execFileSync("pnpm", ["exec", ...args], {
      cwd: web,
      env: { ...process.env, VITE_HTTP_URL: "", VITE_WS_URL: "" },
      stdio: "inherit",
    });
  run("playwright", "install", "chromium", "--only-shell");
  run(
    "vp",
    "test",
    "run",
    "--project",
    "unit",
    "--maxWorkers=5",
    "src/components/chat/sorted-reply",
  );
  run(
    "vp",
    "test",
    "run",
    "--project",
    "browser",
    "--maxWorkers=3",
    "src/components/chat/sorted-reply",
    "src/components/Sidebar.browser.test.tsx",
  );
  run("vp", "build");
  run("node", "scripts/verify-built-boot.ts");
  console.log(`Build folder: ${join(web, "dist")}`);
}
