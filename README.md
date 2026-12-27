# Sorted Reply for T3 Code

Long agent replies hide the parts that need you. Sorted Reply splits each finished reply into a short result, questions you can answer in place, tasks you can tick, and folded details. The original reply is always one click away.

It is a [custom frontend](https://t3.codes/docs/custom-frontends) for the [T3 Code](https://t3.codes) desktop app. This repo holds the release manifest, the source patch and the screenshots. T3 Code itself lives in [pingdotgg/t3code](https://github.com/pingdotgg/t3code).

[Listing](https://t3extensions.com/bhekanik/sorted-reply) · [Download](https://github.com/bhekanik/t3-extensions/releases/latest) · [Source patch](patches/sorted-reply-0.1.17.patch) · [Report a problem](https://github.com/bhekanik/t3-extensions/issues)

![Demo: a long reply becomes a sorted card, two environments are ticked, and the answers go back to the agent as one message](previews/demo.gif)

The screenshots show the real app with made-up project data.

## Before you install

- **T3 Code desktop 0.1.17.** Check **About T3 Code**. Other versions are not tested, and the web and mobile apps cannot load custom frontends.
- **A model to do the sorting.** Use an account that T3 Code is already connected to, such as Claude or Codex, a free model on your computer, or an API key. The app helps you [connect one](#connect-a-sorting-model).
- **Node.js 18 or newer**, only if you install with `npx`.

A custom frontend runs with the same permissions as T3 Code. It can read your threads and run commands. Read the [patch](patches/sorted-reply-0.1.17.patch) or [build it yourself](#build-it-yourself) if you want to check it first.

## Install

1. Get the files.

   ```bash
   npx t3extensions install @bhekanik/sorted-reply
   ```

2. In T3 Code, open **View → Use Custom Frontend…**, paste `~/.t3-extensions/active`, and choose **Trust and Use**.
3. T3 Code reloads. If no sorting model is ready, the setup opens by itself. Choose one of the [five ways to sort](#connect-a-sorting-model).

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

A small model reads each finished reply and finds the questions and tasks in it. The setup shows what is already on your computer and what each choice needs. To open it later, press `Cmd+Shift+Y` (`Ctrl+Shift+Y` on Windows and Linux) and choose **Sorting**.

| Choose | If you | Replies go to | Cost |
| --- | --- | --- | --- |
| [A model you already use in T3 Code](#a-model-you-already-use-in-t3-code) | have Claude, Codex or another account connected to T3 Code, and want no key and no download | That account | Counts towards that account's limits |
| [Ollama](#ollama-on-your-computer) | have 8 GB of memory or more, and want replies to stay on your computer | Nowhere | Free |
| [An API key](#an-api-key) | want the best results with nothing to download | That service | Less than 0.1 cents for each reply with a small model |
| [LM Studio](#lm-studio-on-your-computer) | already use LM Studio | Nowhere | Free |
| [Another server](#another-server) | run your own model server | That server | Yours |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/setup-dark.webp">
  <img alt="The setup with five choices: a model you already use in T3 Code, Ollama, an API key, LM Studio and another server. Each says what it needs and where replies go." src="previews/setup-light.webp" width="560">
</picture>

After you connect a model, it sorts a sample reply so you can see the result. The setup uses a new service only after that sample works. To switch later, open **Sorting** and choose **Change model**.

### A model you already use in T3 Code

Pick a model from any account that is connected in T3 Code, then choose **Try and use**. You need no API key.

- In my tests with a Claude account, Claude Haiku 5.5 took 9 to 18 seconds for each reply.
- T3 Code uses the same model to clean up voice dictation. If you change one, the other changes too.
- If the account is signed out or at its limit, T3 Code uses another account that you connected.

### Ollama, on your computer

1. Install [Ollama](https://ollama.com/download) and open it. The setup notices it within a few seconds.
2. If the setup asks for permission, copy the command that it shows and run it in a terminal. Ollama accepts only apps it knows, and this command adds T3 Code to its list.
3. Choose **Download** next to a model.

| Model | Download | Memory | Score in my test | Time for each reply |
| --- | --- | --- | --- | --- |
| [gemma4](https://ollama.com/library/gemma4) | 9.6 GB | 16 GB | 9.9 of 10 | About 5 seconds |
| [gemma3:4b](https://ollama.com/library/gemma3) | 3.3 GB | 8 GB | 8.5 of 10 | About 5 seconds |

The test sorts nine made-up replies on my Mac and counts the questions, options and tasks that come out right. The first reply takes longer, because Ollama loads the model.

If you already have a suitable model in Ollama, sorting starts with no setup. Sorted Reply never picks one of Ollama's cloud models by itself.

<details>
<summary>What the permission command changes, and how to undo it</summary>

It adds `t3code://*` to `OLLAMA_ORIGINS`, keeps the addresses that you already allowed, and restarts Ollama. On macOS it also adds a small login item, because macOS forgets the setting when you restart.

To undo it on macOS, run this and then reopen Ollama:

```bash
rm ~/Library/LaunchAgents/sorted-reply.ollama.plist
launchctl unsetenv OLLAMA_ORIGINS
```

On Linux, delete `/etc/systemd/system/ollama.service.d/zz-t3code.conf` and restart the service. On Windows, remove `t3code://*` from the `OLLAMA_ORIGINS` user variable.

</details>

### An API key

Paste the key and choose **Connect**. The setup recognises the service from most keys and suggests its newest small model.

| Service | Get a key |
| --- | --- |
| Anthropic | [platform.claude.com](https://platform.claude.com/settings/keys) |
| OpenAI | [platform.openai.com](https://platform.openai.com/api-keys) |
| Google Gemini | [aistudio.google.com](https://aistudio.google.com/apikey) |
| OpenRouter | [openrouter.ai](https://openrouter.ai/settings/keys) |
| Groq, Mistral, DeepSeek, xAI, Together, Fireworks, Vercel AI Gateway | Pick the service in the setup, then follow its link |

Claude Haiku 5.5, through OpenRouter, scored 10 of 10 in the same test with build 3. For the other services I checked only that T3 Code reaches them and reads their errors, not how well they sort.

A ChatGPT or Claude subscription does not include an API key. To sort with a subscription, use [a model you already use in T3 Code](#a-model-you-already-use-in-t3-code). Use a key with a spending limit, because T3 Code saves it without encryption.

### LM Studio, on your computer

Load a model in [LM Studio](https://lmstudio.ai), then run the command that the setup shows. It starts LM Studio's server with cross-origin requests on. While that server runs, websites that you open can also reach it.

### Another server

Enter an address that ends before `/chat/completions`, for example `http://192.168.1.20:8000/v1`. The server must be OpenAI-compatible and allow cross-origin requests from `t3code://app`.

## What you get

### The same reply, before and after

| Original | Sorted |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="previews/original-dark.webp"><img alt="The original reply: several screens of headings, code and tables, with the questions at the end" src="previews/original-light.webp"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="previews/sorted-dark.webp"><img alt="The sorted reply: the result first, then questions, tasks and three folded sections" src="previews/sorted-light.webp"></picture> |

Each fold opens to the agent's exact words. Tables, charts, diagrams and embedded graphics stay expanded by default instead of hiding inside a fold. You can show the exact sentence behind each question and task. One button at the bottom of the sidebar switches every reply between sorted and original view. If the agent says that it will carry on by itself, the card says **Still working**, so you know that you can wait.

### If it is not sure, it shows you

Some sentences may or may not be a request. Sorted Reply runs a short second check on those tentative items to drop status notes, quotes, duplicates and work for other people. Anything that remains uncertain still appears with your questions and tasks, in the agent's own words, with the label **Might need you**. If one is not for you, choose the **X**.

It also checks the reply for requests that the model missed. Text that the model did not sort starts open, so you can see it.

### Answer in place

Each question says what it is about and what follows from each answer, so you can decide without the original reply. **Show background** opens the part of the reply that explains it. If the agent asks a question again without the explanation, you get the explanation from the first time.

Click an option, press its number, or write your own answer in **Something else**. **Pick one** means that one answer rules out the others. **Tick all that apply** stays open until you choose **Done**. When a plan has phases, you can stop after any of them, not only after the ones that the agent named. When the work can be yours or the agent's, each option says whose it is: in **I deploy it**, "I" is the agent, and in **You deploy it**, "you" is you. The answer that you send tells the agent the same.

Tick a task when you finish it, and add a note if the agent needs one.

### Ask, or say no

If a task is not clear, choose **Ask** and write a question or comment. The task leaves your list. If you still have to do it, the agent lists it again in its next reply.

If you will not do something, choose the **X**. The agent gets a message about it after about 10 seconds. Until then, you can choose **Undo**, or **Don't tell** to dismiss the item without a message. **Dismiss all** in **Needs you** sends one message to each thread.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/multiple-choice-dark.webp">
  <img alt="A multiple-choice question with Staging and Canary ticked, and a Done button" src="previews/multiple-choice-light.webp" width="640">
</picture>

### Copy the exact command

When a task needs a command, the command is under the task with a **Copy** button. In a thread, it also has **Run in terminal**. Sorted Reply copies commands from the reply, character for character. If the model changes one, you see the agent's own sentence instead. Other commands for you are in the list **Commands in this reply**.

### Hand tasks back to the agent

Some tasks are ones that the agent can do. Choose **Let the agent do it** on a task, or **Let the agent do all**. The agent gets a message that says you did not do them, and that asks it to do each one that it can. It then tells you which ones it cannot do, and why. **Done** shows them as handed to the agent, not as done by you.

### Send everything as one message

Your answers and ticks stay with you until you send them. The tray above the message box collects your answers and ticks. It also lists open items from older replies. If you answer one of those much later, the message quotes the original request, so the agent knows what you mean.

These send a message without the tray: **Let the agent do it**, **Ask**, the **X**, **Carry on**, and **Ask if it is all done**. The last two appear under the newest reply.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/tray-dark.webp">
  <img alt="The tray with three items ready to send and two still open from earlier replies" src="previews/tray-light.webp" width="640">
</picture>

### See every thread that needs you

**Needs you** lists the open questions and tasks from all your threads. Answer them there, then send every answer to its own thread at once. Search by any word or show one project.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/needs-you-dark.webp">
  <img alt="The Needs you window with a question and its options, an item marked Might need you, a search field and a list of views" src="previews/needs-you-light.webp" width="720">
</picture>

### Plan the tasks

Give a task a date, a flag, a checklist and private notes, or add your own tasks. Private notes never go to an agent.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/tasks-dark.webp">
  <img alt="The Tasks view with tasks for today and for next week. One is open and shows its checklist and private notes." src="previews/tasks-light.webp" width="720">
</picture>

### Catch up and read

- **Updates** shows the newest result of each thread for three days. It leaves sooner when you open the thread, reply in it, settle it or archive it.
- **Reading** keeps long replies for 14 days, or until you read them, settle the thread or archive it. The reader opens beside the list of views and keeps your place.
- **Outputs** lists the pull requests, files and links from the last seven days.
- **Done** lists what you answered, finished, dismissed or handed to the agent. You can reopen each item.

Open questions and tasks move to **Done** by themselves when you settle or archive their thread, or after 14 days without a change. Tasks with a date, a flag, a checklist or notes stay. If you un-settle or unarchive the thread, the items that left with it come back.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/reader-dark.webp">
  <img alt="A long report in the reader, with buttons for its sections, the text size and Mark as read" src="previews/reader-light.webp" width="720">
</picture>

### Manage thread groups in the sidebar

When thread groups are enabled in T3 Code, the sidebar adds two controls beside the filter button. One collapses or expands every group in a single click. The other switches between grouped threads and a plain list without changing your server groups. Folded groups show only threads that need your attention, plus a quiet count of threads still working.

### Shortcuts

| Keys | Action |
| --- | --- |
| `1` to `9` | Pick an option when the message box is not focused |
| `Option+1` to `9` (`Alt` on Windows and Linux) | Pick an option while you type |
| `Cmd+Enter` (`Ctrl+Enter` on Windows and Linux) | Send the tray when the message box is empty |
| `Cmd+Shift+Y` (`Ctrl+Shift+Y` on Windows and Linux) | Open **Needs you** |

## Where your data goes

- With a model on your computer, replies stay on your computer.
- With a model you already use in T3 Code, or with a hosted service, each finished reply goes to that account or service. So do the project name, the thread title, some of your recent messages, and your open questions and tasks from that thread. Check the service's privacy terms first.
- Your answers, plans, notes, settings and API keys are stored in T3 Code on this device. The API keys are not encrypted. Nothing syncs to other devices.

## Limits

- Replies shorter than 500 characters are not sorted, unless they answer an **Ask** or an **X**. They appear in **Updates**.
- For replies longer than 24,000 characters, the model reads the parts that ask for something in full and shortened versions of the rest. You still see all the text.
- Sorted Reply can still miss or misread an item, and some **Might need you** items will not be for you. The original reply is always one click away.
- Replies that an older build sorted keep their old items. To get missing commands, background, options or **Might need you** items, use the refresh button on that reply.
- Sorting with a model you already use in T3 Code goes through T3 Code's voice dictation cleanup. A T3 Code update can change it.
- T3 Code loads one custom frontend at a time.
- Each T3 Code release needs a new Sorted Reply build. After T3 Code updates, run `npx t3extensions update`, or restore the bundled frontend until a build is ready.

## Fix common problems

| You see | Do this |
| --- | --- |
| **Could not sort this reply**, or a warning on the **Needs you** button | Open **Needs you**. It names the cause, and **Fix** opens the setup at the right step. Missed replies are sorted when the model works again. |
| Setup says Ollama needs permission after you ran the command | Quit Ollama from the menu bar or system tray, then open it again. |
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
