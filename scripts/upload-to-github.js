import fs from 'fs';
import path from 'path';

const REPO_OWNER = 'ganichowdary07-ui';
const REPO_NAME = 'csp1';
const BRANCH = 'main';

const token = process.argv[2] || process.env.GITHUB_TOKEN;

if (!token) {
  console.error('Error: Token missing');
  process.exit(1);
}

const IGNORED_DIRS = new Set(['node_modules', '.git', 'dist', '.vscode']);
const IGNORED_FILES = new Set(['.DS_Store', 'package-lock.json', 'deploy-to-github.bat']);

function getAllFiles(dir, baseDir = dir) {
  let results = [];
  const list = fs.readdirSync(dir);

  for (const file of list) {
    const fullPath = path.join(dir, file);
    const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
    const stat = fs.statSync(fullPath);

    if (stat && stat.isDirectory()) {
      if (!IGNORED_DIRS.has(file)) {
        results = results.concat(getAllFiles(fullPath, baseDir));
      }
    } else {
      if (!IGNORED_FILES.has(file)) {
        results.push({ fullPath, relPath });
      }
    }
  }

  return results;
}

async function githubApi(urlPath, options = {}) {
  const url = `https://api.github.com${urlPath}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'AquaEco-Uploader',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.headers || {})
    }
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    data = text;
  }

  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

async function main() {
  console.log(`Checking repository https://github.com/${REPO_OWNER}/${REPO_NAME}...`);
  
  // 1. Check if repo exists
  let repoInfo;
  try {
    repoInfo = await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}`);
    console.log(`Repository found: ${repoInfo.full_name} (private: ${repoInfo.private}, empty: ${repoInfo.size === 0})`);
  } catch (err) {
    console.error('Failed to get repo info:', err.message);
    process.exit(1);
  }

  const projectDir = process.cwd();
  const files = getAllFiles(projectDir);
  console.log(`Found ${files.length} files to commit.`);

  // If repo is empty, we must create at least one file via Contents API to initialize Git repo!
  let isRepoEmpty = repoInfo.size === 0;

  if (isRepoEmpty) {
    console.log('Initializing empty repository with README.md...');
    const readmeContent = Buffer.from(
      '# AquaEco - Waste & Water Management\n\nModern responsive waste and water management awareness and community action portal built with React, TypeScript, and Tailwind CSS.\n'
    ).toString('base64');

    await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/README.md`, {
      method: 'PUT',
      body: JSON.stringify({
        message: 'Initial commit: README.md',
        content: readmeContent,
        branch: BRANCH
      })
    });
    console.log('Repository initialized successfully.');
  }

  // Now the repo is initialized, get the latest commit SHA
  const ref = await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}/git/ref/heads/${BRANCH}`);
  const parentCommitSha = ref.object.sha;
  const parentCommit = await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}/git/commits/${parentCommitSha}`);
  const baseTreeSha = parentCommit.tree.sha;

  console.log(`Base commit: ${parentCommitSha.substring(0, 7)}`);

  // Upload blobs
  const treeItems = [];
  for (let i = 0; i < files.length; i++) {
    const { fullPath, relPath } = files[i];
    process.stdout.write(`\rUploading [${i + 1}/${files.length}] ${relPath}...               `);

    const content = fs.readFileSync(fullPath);
    const isBinary = content.includes(0);

    const blob = await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}/git/blobs`, {
      method: 'POST',
      body: JSON.stringify({
        content: isBinary ? content.toString('base64') : content.toString('utf8'),
        encoding: isBinary ? 'base64' : 'utf-8'
      })
    });

    treeItems.push({
      path: relPath,
      mode: '100644',
      type: 'blob',
      sha: blob.sha
    });
  }

  console.log('\nCreating Git tree with all project files...');
  const tree = await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}/git/trees`, {
    method: 'POST',
    body: JSON.stringify({
      base_tree: baseTreeSha,
      tree: treeItems
    })
  });

  console.log('Creating commit...');
  const newCommit = await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}/git/commits`, {
    method: 'POST',
    body: JSON.stringify({
      message: 'feat: Complete Waste and Water Management awareness and community complaint application',
      tree: tree.sha,
      parents: [parentCommitSha]
    })
  });

  console.log('Updating branch head...');
  await githubApi(`/repos/${REPO_OWNER}/${REPO_NAME}/git/refs/heads/${BRANCH}`, {
    method: 'PATCH',
    body: JSON.stringify({
      sha: newCommit.sha,
      force: true
    })
  });

  console.log(`\n\x1b[32m✔ SUCCESS! Project successfully pushed to https://github.com/${REPO_OWNER}/${REPO_NAME}\x1b[0m`);
}

main().catch((e) => {
  console.error('\nError:', e.message);
  process.exit(1);
});
