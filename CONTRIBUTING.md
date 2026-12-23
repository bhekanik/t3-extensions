# Contributing

Report problems and ideas in [issues](https://github.com/bhekanik/t3-extensions/issues). Include your T3 Code version, your sorting provider and model, and what you expected.

To suggest a code change, follow [Build it yourself](README.md#build-it-yourself), then open a pull request that updates the file in `patches/`. Keep new code in `apps/web/src/components/chat/sorted-reply/`, so the patch moves to new T3 Code releases with few conflicts.

## Publish a release

1. Build `apps/web/dist` from the matching T3 Code tag, with `VITE_HTTP_URL` and `VITE_WS_URL` empty.
2. Remove the `.map` files, then pack the contents of `dist` as `sorted-reply.tar.gz`, with `index.html` at the top level.
3. Create a GitHub release with a new tag, `sorted-reply-<T3 Code version>-<build number>`, and attach the archive. Never replace the archive of an existing release, because installs check its SHA-256.
4. Update `patches/` with the full diff against the T3 Code tag.
5. Update the archive URL, both `sha256` values, `t3Versions` and `updatedAt` in `t3/sorted-reply.json`, then push. The [directory](https://t3extensions.com/bhekanik/sorted-reply) checks for changes about every 30 minutes.
6. Check it with `npx t3extensions info @bhekanik/sorted-reply` and a test install.

Screenshots use made-up data. Check that they do not show your computer name, real projects or real threads.
