// Tests for scripts/bootstrap-new-project.sh answers given on stdin in --interactive mode (lesson Lproject.3).
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BASH, ROOT, tempDir } from "./bootstrap-fixture";

function repo() {
  const dir = tempDir("bootstrap-new-");
  for (const f of ["PROJECT_CONTEXT.md", "package.json", "package-lock.json", "supabase/config.toml", ".nvmrc", "scripts/bootstrap-new-project.sh"]) {
    mkdirSync(join(dir, f, ".."), { recursive: true });
    copyFileSync(join(ROOT, f), join(dir, f));
  }
  for (const a of [["init", "-q", "-b", "main"], ["remote", "add", "origin", "https://github.com/halit/erp.git"]]) spawnSync("git", a, { cwd: dir });
  return dir;
}
const answers = (url: string) => ["ERP Dashboard", "Tracks customers.", "", "1", url, "1", "", ""].join("\n") + "\n";

describe("bootstrap-new-project.sh production URL", { timeout: 60_000 }, () => {
  it("Enter at the production URL means not decided", () => {
    const dir = repo();
    const r = spawnSync(BASH, ["scripts/bootstrap-new-project.sh", "--interactive"], { cwd: dir, input: answers(""), encoding: "utf8" });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).not.toContain("refused");
    expect(readFileSync(join(dir, "PROJECT_CONTEXT.md"), "utf8")).toContain("not decided yet");
  });

  it("a URL is still taken as given", () => {
    const dir = repo();
    const r = spawnSync(BASH, ["scripts/bootstrap-new-project.sh", "--interactive"], { cwd: dir, input: answers("https://erp.example.com"), encoding: "utf8" });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(readFileSync(join(dir, "PROJECT_CONTEXT.md"), "utf8")).toContain("https://erp.example.com");
  });

  it("non-interactive: a missing production URL is still refused (no silent default)", () => {
    const dir = repo();
    const r = spawnSync(BASH, ["scripts/bootstrap-new-project.sh", "--non-interactive", "--name", "ERP", "--description", "d", "--hosting", "1", "--deploy-path", "1"], { cwd: dir, encoding: "utf8" });
    expect(r.status).toBe(2);
    expect(r.stderr).toContain("missing: production URL");
  });
});
