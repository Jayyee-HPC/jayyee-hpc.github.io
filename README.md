# Jie Yang’s GitHub homepage

Edit the site directly in [github-homepage/dist](github-homepage/dist/). The directory contains the ready-to-serve static files. No dependency installation or build step is required.

The portfolio focuses on AI tooling, model infrastructure, and LeetCode in C++. Edit the introduction, project cards, and solution notes in [index.html](github-homepage/dist/index.html). The Botmux card identifies the upstream project and its fork. The MPI and LeetCode examples link to specific source revisions.

The [KV cache estimator](github-homepage/dist/kv-cache.js) runs entirely in the browser. It estimates combined key and value tensor storage for a fixed 32-layer model with eight KV heads and 128 dimensions per head. The default example uses four sequences of 4,096 tokens at BF16 precision and gives 2 GiB. If you change the architecture or defaults, also update the formula text and static example in the HTML.

The searchable repository index uses a [local snapshot](github-homepage/dist/repos.js) of the public repositories on [Jayyee-HPC](https://github.com/Jayyee-HPC). It works offline and does not request any visitor credentials. To refresh it, run `node scripts/refresh-repos.mjs` with Node.js 18 or later before publishing an update.

## Preview locally

From the repository root, run the following command with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory github-homepage/dist
```

Open [the local homepage](http://127.0.0.1:8000/). Refresh after editing a file. Press `Ctrl+C` in the terminal to stop the server.

## Publish to GitHub Pages

1. Push this repository, including the site files and [Pages workflow](.github/workflows/pages.yml), to the default branch of your GitHub repository.
2. Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Open **Actions → Publish homepage to GitHub Pages → Run workflow**. Select the branch you want to publish and click **Run workflow**.
4. When the deployment succeeds, follow the `github-pages` environment link in the workflow run. Run the workflow again when you want to publish an update.

For a user or organization homepage, name the repository `<owner>.github.io`. The default URL is `https://<owner>.github.io/`. A project repository uses `https://<owner>.github.io/<repository>/`. Keep internal asset paths relative so they work at either location. See [GitHub’s guide to Pages site types](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#types-of-github-pages-sites) for details.

For this profile’s user site, use the repository name `jayyee-hpc.github.io`.
