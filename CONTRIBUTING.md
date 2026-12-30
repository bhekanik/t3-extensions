# Contributing

Report problems and ideas in [issues](https://github.com/bhekanik/t3-extensions/issues). Include your T3 Code version, your sorting provider and model, and what you expected.

To suggest a code change, follow [Build it yourself](README.md#build-it-yourself), then open a pull request that updates the relevant files in `patches/`. Keep new code in `apps/web/src/components/chat/sorted-reply/`, so the patch moves to new T3 Code releases with few conflicts.

## Check a new T3 Code tag

Run `node build.mts /path/to/clean/t3code --check` from this repo. The build script reads the tag from Git. It tries the exact patch first. For an unknown tag, it tries each version from newest to oldest. It leaves the real index and working files alone during this check.

The shared patch adds the extension files. Each version patch adapts those files and changes T3 Code itself. To port to a tag that fails the check, start in a fresh T3 Code checkout. Set `EXT` to the absolute path of this repo. Replace the example patch and output tag as needed.

```sh
git apply --index "$EXT/patches/shared.patch"
base=$(git write-tree)
git apply --3way "$EXT/patches/sorted-reply-0.1.18.patch"
```

Resolve conflicts, stage the changes under `apps/web` and check `git diff --cached --check`. A three-way merge needs the original T3 tag in the local Git history. Fetch it if the checkout is shallow.

```sh
TAG=$(git describe --tags --exact-match)
git diff --cached --src-prefix=a/ --dst-prefix=b/ "$base" > "$EXT/patches/sorted-reply-${TAG#v}.patch"
```

In a second clean checkout, run the full build without `--check`. Load the resulting folder in the matching desktop app and test a sample with a connected provider. If you change the shared patch, repeat the checks for every supported tag.

## Publish a release

1. Build `apps/web/dist` from the matching T3 Code tag, with `VITE_HTTP_URL` and `VITE_WS_URL` empty.
2. Remove the `.map` files, then pack the contents of `dist` as `sorted-reply.tar.gz`, with `index.html` at the top level.
3. Create a GitHub release with a new tag, `sorted-reply-<T3 Code version>-<build number>`, and attach the archive. Never replace the archive of an existing release, because installs check its SHA-256.
4. Keep the shared patch and the version patch in sync with the tested source.
5. Update the archive URL, its `sha256`, the matching `install.builds` entry and `t3Versions` and `updatedAt` in `t3/sorted-reply.json`, then push. The [directory](https://t3extensions.com/bhekanik/sorted-reply) checks for changes about every 30 minutes.
6. Check it with `npx t3extensions info @bhekanik/sorted-reply` and a test install.

Screenshots use made-up data. Check that they do not show your computer name, real projects or real threads.
