import { getUncachableGitHubClient } from "../server/github";
import * as fs from "fs";
import * as path from "path";

const REPO_NAME = "lumora-app";

const IGNORE_DIRS = new Set([
  "node_modules", ".expo", "dist", "web-build", "ios", "android",
  ".git", ".cache", ".local", "__pycache__", ".replit", ".upm",
  ".config", "tmp",
]);

const IGNORE_FILES = new Set([
  ".env", ".env.local", "package-lock.json",
]);

function shouldInclude(filePath: string): boolean {
  const parts = filePath.split("/");
  for (const part of parts) {
    if (IGNORE_DIRS.has(part)) return false;
    if (part.startsWith(".") && part !== ".gitignore") return false;
  }
  const basename = path.basename(filePath);
  if (IGNORE_FILES.has(basename)) return false;
  if (basename.endsWith(".jks") || basename.endsWith(".p8") || basename.endsWith(".p12") || basename.endsWith(".key") || basename.endsWith(".pem")) return false;
  return true;
}

function getAllFiles(dir: string, base: string = ""): { path: string; content: string }[] {
  const results: { path: string; content: string }[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = base ? `${base}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name) && !entry.name.startsWith(".")) {
        results.push(...getAllFiles(fullPath, relativePath));
      }
    } else if (entry.isFile() && shouldInclude(relativePath)) {
      try {
        const stat = fs.statSync(fullPath);
        if (stat.size > 1024 * 1024) continue;
        const content = fs.readFileSync(fullPath);
        const isText = !content.includes(0x00);
        if (!isText) continue;
        results.push({ path: relativePath, content: content.toString("utf-8") });
      } catch {
      }
    }
  }
  return results;
}

async function main() {
  console.log("Connecting to GitHub...");
  const octokit = await getUncachableGitHubClient();

  const { data: user } = await octokit.users.getAuthenticated();
  console.log(`Authenticated as: ${user.login}`);
  const owner = user.login;

  let hasBranch = false;
  try {
    await octokit.repos.getBranch({ owner, repo: REPO_NAME, branch: "main" });
    hasBranch = true;
  } catch {}

  if (!hasBranch) {
    console.log("Repository has no main branch. Creating initial commit via Contents API...");
    await octokit.repos.createOrUpdateFileContents({
      owner,
      repo: REPO_NAME,
      path: "README.md",
      message: "Initial commit",
      content: Buffer.from("# Lumora\n\nPremium Instagram Content Strategy App\n").toString("base64"),
    });
    console.log("Initial commit created. Waiting...");
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log("\nScanning project files...");
  const files = getAllFiles("/home/runner/workspace");
  console.log(`Found ${files.length} files to push`);

  console.log("\nCreating blobs...");
  const batchSize = 10;
  let allTreeItems: any[] = [];

  for (let i = 0; i < files.length; i += batchSize) {
    const batch = files.slice(i, i + batchSize);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(files.length / batchSize);
    console.log(`  Batch ${batchNum}/${totalBatches} (${batch.length} files)...`);

    const results = await Promise.all(batch.map(async (f) => {
      const blob = await octokit.git.createBlob({
        owner,
        repo: REPO_NAME,
        content: Buffer.from(f.content).toString("base64"),
        encoding: "base64",
      });
      return {
        path: f.path,
        mode: "100644" as const,
        type: "blob" as const,
        sha: blob.data.sha,
      };
    }));
    allTreeItems.push(...results);
  }

  console.log("\nCreating tree...");
  const { data: refData } = await octokit.git.getRef({ owner, repo: REPO_NAME, ref: "heads/main" });
  const parentSha = refData.object.sha;

  const { data: parentCommit } = await octokit.git.getCommit({ owner, repo: REPO_NAME, commit_sha: parentSha });
  const baseTreeSha = parentCommit.tree.sha;

  const { data: treeData } = await octokit.git.createTree({
    owner,
    repo: REPO_NAME,
    base_tree: baseTreeSha,
    tree: allTreeItems,
  });

  console.log("Creating commit...");
  const { data: commitData } = await octokit.git.createCommit({
    owner,
    repo: REPO_NAME,
    message: "Lumora v1.0 — Full app with AI marketing intelligence, offline fallback, performance learning",
    tree: treeData.sha,
    parents: [parentSha],
  });

  console.log("Updating main branch...");
  await octokit.git.updateRef({
    owner,
    repo: REPO_NAME,
    ref: "heads/main",
    sha: commitData.sha,
  });

  console.log(`\nDone! All ${files.length} files pushed to https://github.com/${owner}/${REPO_NAME}`);
}

main().catch(err => {
  console.error("Error:", err.message);
  if (err.response) console.error("Response:", err.response.data);
  process.exit(1);
});
