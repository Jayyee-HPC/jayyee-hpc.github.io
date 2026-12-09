// Refresh the public repository snapshot. Requires Node.js 18 or later.
import { writeFile } from 'node:fs/promises';

const repos = [];
for (let page = 1; ; page++) {
  const url = new URL('https://api.github.com/users/Jayyee-HPC/repos');
  url.search = new URLSearchParams({ type: 'owner', sort: 'pushed', direction: 'desc', per_page: '100', page: String(page) });
  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'jayyee-hpc-portfolio' } });
  if (!response.ok) throw new Error('GitHub returned HTTP ' + response.status + '. The existing snapshot has been kept.');
  const items = await response.json();
  for (const { name, description, language, fork, pushed_at } of items) {
    repos.push({ name, description, language, fork, pushedAt: pushed_at });
  }
  if (items.length < 100) break;
}
const output = '// Public repository metadata from https://api.github.com/users/Jayyee-HPC/repos\nwindow.PORTFOLIO_REPOS = ' + JSON.stringify(repos, null, 2) + ';\n';
await writeFile(new URL('../github-homepage/dist/repos.js', import.meta.url), output, 'utf8');
console.log('Updated ' + repos.length + ' public repositories.');
