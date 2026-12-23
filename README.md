# T3 Extensions by Bhekani Khumalo

Custom frontends for T3 Code desktop.

## Sorted Reply (`@bhekanik/sorted-reply`)

Splits long finished agent replies into a short lead, inline questions with digit shortcuts, checkable tasks with optional notes, and collapsible detail sections. The original reply stays one click away.

### Install

```bash
npx t3extensions install @bhekanik/sorted-reply
```

Or install directly from the manifest URL before the namespace PR merges:

```bash
npx t3extensions install https://raw.githubusercontent.com/bhekanik/t3-extensions/main/t3/sorted-reply.json
```

Then in T3 Code desktop, open View > Use Custom Frontend, point it at `~/.t3-extensions/active`, and choose Trust and Use. To switch back at any time, choose View > Restore Bundled Frontend.

### Configure your sorting model

Open Needs you (`Cmd+Shift+Y` on macOS, `Ctrl+Shift+Y` on Windows/Linux, or click the inbox icon in the sidebar footer) and choose Model.

- Local Ollama (default): auto-detects installed models. Allow requests from T3 Code desktop by setting `OLLAMA_ORIGINS=t3code://*` and restarting Ollama.
- Any OpenAI-compatible inference API: click Add provider to add OpenRouter, Together, LM Studio, or any custom base URL and API key. Fetch models from `/models` or add any model ID manually, then click Test.

Note on desktop CORS: T3 Code's Electron shell strips the `Origin` header on outbound CORS preflight requests. Endpoints must allow CORS without requiring an `Origin` header on preflight (for example OpenRouter, Together, LM Studio, or a local proxy), or use local Ollama with `OLLAMA_ORIGINS=t3code://*`.

### Audit or build from source

The complete diff against T3 Code `v0.1.17` is in [patches/sorted-reply-0.1.17.patch](patches/sorted-reply-0.1.17.patch).

```bash
git clone https://github.com/pingdotgg/t3code.git
cd t3code
git checkout v0.1.17
git apply /path/to/patches/sorted-reply-0.1.17.patch
pnpm install --frozen-lockfile
(cd apps/web && VITE_HTTP_URL= VITE_WS_URL= vp build)
```
