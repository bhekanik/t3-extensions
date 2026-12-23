# Sorted Reply for T3 Code

Long agent replies hide the parts that need you. Sorted Reply splits each finished reply into a short result, questions you can answer in place, tasks you can tick, and folded details. The original reply is always one click away.

It is a [custom frontend](https://t3.codes/docs/custom-frontends) for the [T3 Code](https://t3.codes) desktop app. This repo holds the release manifest, the source patch and the screenshots. T3 Code itself lives in [pingdotgg/t3code](https://github.com/pingdotgg/t3code).

[Listing](https://t3extensions.com/bhekanik/sorted-reply) · [Download](https://github.com/bhekanik/t3-extensions/releases/latest) · [Source patch](patches/sorted-reply-0.1.17.patch) · [Report a problem](https://github.com/bhekanik/t3-extensions/issues)

![Demo: a long reply becomes a sorted card, two environments are ticked, and the answers go back to the agent as one message](previews/demo.gif)

The screenshots show the real app with made-up project data.

## Before you install

- **T3 Code desktop 0.1.17.** Check **About T3 Code**. Other versions are not tested, and the web and mobile apps cannot load custom frontends.
- **A model to do the sorting.** Use [Ollama](https://ollama.com/download) on your computer, or any OpenAI-compatible API.
- **Node.js 18 or newer**, only if you install with `npx`.

A custom frontend runs with the same permissions as T3 Code. It can read your threads and run commands. Read the [patch](patches/sorted-reply-0.1.17.patch) or [build it yourself](#build-it-yourself) if you want to check it first.

## Install

1. Get the files.

   ```bash
   npx t3extensions install @bhekanik/sorted-reply
   ```

2. In T3 Code, open **View → Use Custom Frontend…**, paste `~/.t3-extensions/active`, and choose **Trust and Use**.
3. [Connect a sorting model](#connect-a-sorting-model).

To go back, choose **View → Restore Bundled Frontend**. To update later, run `npx t3extensions update`.

<details>
<summary>Install without npx</summary>

```bash
mkdir -p ~/sorted-reply
curl -L https://github.com/bhekanik/t3-extensions/releases/latest/download/sorted-reply.tar.gz | tar -xz -C ~/sorted-reply
```

Then paste `~/sorted-reply` in step 2.

</details>

## Connect a sorting model

### Ollama, on your computer

1. Install [Ollama](https://ollama.com/download) and pull a model. I use [inkling-2-mini](https://ollama.com/library/inkling-2-mini).

   ```bash
   ollama pull inkling-2-mini
   ```

2. Let T3 Code call Ollama. On macOS, run this, then quit and reopen Ollama:

   ```bash
   launchctl setenv OLLAMA_ORIGINS "t3code://*"
   ```

   macOS forgets this when you restart your computer. For Windows and Linux, see [how to set Ollama variables](https://docs.ollama.com/faq#how-do-i-configure-ollama-server).

Sorted Reply finds your installed models by itself.

### OpenAI-compatible API

Open **Needs you** with `Cmd+Shift+Y` (`Ctrl+Shift+Y` on Windows and Linux), choose **Model**, then **Add provider**. Enter a key, pick a model and choose **Test**.

| Provider | What you need |
| --- | --- |
| [OpenRouter](https://openrouter.ai/docs) | An [API key](https://openrouter.ai/settings/keys) |
| [Together](https://docs.together.ai) | An API key |
| [LM Studio](https://lmstudio.ai/docs/developer/core/server) | The local server running, with [**Enable CORS**](https://lmstudio.ai/docs/developer/core/server/settings) on |
| Anything else | A base URL that ends before `/chat/completions`, and a server that allows cross-origin requests |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/model-dark.webp">
  <img alt="Sorting model settings with templates for OpenRouter, Together, LM Studio, Ollama and any OpenAI-compatible API" src="previews/model-light.webp" width="640">
</picture>

## What you get

### The same reply, before and after

| Original | Sorted |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="previews/original-dark.webp"><img alt="The original reply: several screens of headings, code and tables, with the questions at the end" src="previews/original-light.webp"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="previews/sorted-dark.webp"><img alt="The sorted reply: the result first, then questions, tasks and three folded sections" src="previews/sorted-light.webp"></picture> |

Each fold opens to the agent's exact words. You can show the exact sentence behind each question and task.

### Answer in place

Click an option, press its number, or write your own answer. Multiple-choice questions stay open until you choose **Done**. Tick a task when you finish it, and add a note if the agent needs one.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/multiple-choice-dark.webp">
  <img alt="A multiple-choice question with Staging and Canary ticked, and a Done button" src="previews/multiple-choice-light.webp" width="640">
</picture>

### Send everything as one message

Nothing goes to the agent until you send it. The tray above the message box collects your answers and ticks. It also lists open items from older replies. If you answer one of those much later, the message quotes the original request, so the agent knows what you mean.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/tray-dark.webp">
  <img alt="The tray with three items ready to send and two still open from earlier replies" src="previews/tray-light.webp" width="640">
</picture>

### See every thread that needs you

**Needs you** lists the open questions and tasks from all your threads. Answer them there without opening each thread. The sidebar shows a count on each thread that waits on you.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/needs-you-dark.webp">
  <img alt="The Needs you window with open questions and tasks from two threads" src="previews/needs-you-light.webp" width="560">
</picture>

### Shortcuts

| Keys | Action |
| --- | --- |
| `1` to `9` | Pick an option when the message box is not focused |
| `Option+1` to `9` (`Alt` on Windows and Linux) | Pick an option while you type |
| `Cmd+Enter` (`Ctrl+Enter` on Windows and Linux) | Send the tray when the message box is empty |
| `Cmd+Shift+Y` (`Ctrl+Shift+Y` on Windows and Linux) | Open **Needs you** |

## Where your data goes

- With Ollama on your computer, replies stay on your computer.
- With a hosted API, the finished reply and some of your recent messages go to that provider. Check its privacy terms first.
- Your answers, ticks, settings and API keys are stored in T3 Code on this device. The API keys are not encrypted. Nothing syncs to other devices.

## Limits

- Replies shorter than 500 characters or longer than 24,000 stay as they are.
- Sorting took up to 27 seconds per reply on my Mac with inkling-2-mini. You can read the original while it runs.
- T3 Code loads one custom frontend at a time.
- Each T3 Code release needs a new Sorted Reply build. After T3 Code updates, run `npx t3extensions update`, or restore the bundled frontend until a build is ready.

## Fix common problems

| You see | Do this |
| --- | --- |
| Replies stay unsorted, or **Retry sort** appears | Open **Needs you → Model** and choose **Test**. With Ollama, check `OLLAMA_ORIGINS` and restart Ollama. |
| `No versions available for t3extensions` | Your npm blocks new packages with `min-release-age`. Use [Install without npx](#install). |
| The window is blank | Choose **View → Restore Bundled Frontend**. |
| Something else | [Open an issue](https://github.com/bhekanik/t3-extensions/issues) with your T3 Code version. |

## Build it yourself

You need Git, Node.js 26.14.0 and pnpm 12.26.0, the versions that T3 Code 0.1.17 uses.

```bash
git clone https://github.com/bhekanik/t3-extensions.git
git clone --depth 1 --branch v0.1.17 https://github.com/pingdotgg/t3code.git
cd t3code
git apply ../t3-extensions/patches/sorted-reply-0.1.17.patch
pnpm install --frozen-lockfile
cd apps/web
VITE_HTTP_URL= VITE_WS_URL= pnpm exec vp build
```

Then point T3 Code at `apps/web/dist`. Most of the code is in `apps/web/src/components/chat/sorted-reply/`. To run its tests, stay in `apps/web`:

```bash
pnpm exec vp test run --project unit src/components/chat/sorted-reply
```

## Links

- [T3 Code docs](https://t3.codes/docs) and [custom frontends guide](https://t3.codes/docs/custom-frontends)
- [t3extensions directory](https://t3extensions.com), [its docs](https://t3extensions.com/docs) and [its source](https://github.com/decocereus/t3-extensions)
- [All releases](https://github.com/bhekanik/t3-extensions/releases)
- [How to contribute or publish a release](CONTRIBUTING.md)
- [MIT license](LICENSE)

Made by [Bhekani Khumalo](https://bhekani.com). Sorted Reply is a community project and is not affiliated with T3 Tools.
