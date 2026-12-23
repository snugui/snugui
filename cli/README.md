# snugui

Puts [Snug UI](https://snugui.com) components in your React project, like buttons,
forms, date pickers, charts, tables, AI chat and more, made with Tailwind CSS.
You get the code itself, so it is yours to change.

```bash
npx snugui add button
```

That's all. The first time, the styles come along.

You need React 19.2 and Tailwind CSS 4, in Next.js, Vite or another React
project. It also works next to shadcn/ui. Everything goes in one folder,
`components/snug`, and nothing of yours changes.

## What it does

1. Gets the component and every file it needs from snugui.com.
2. Puts them in `components/snug`.
3. Adds one line to your CSS file, once.
4. Installs the packages you don't have yet.

A file that is already there and different stays, unless you say yes. This
command has no packages of its own, and sends nothing about you or your project.

## All commands

| Command                    | What it does                       |
| -------------------------- | ---------------------------------- |
| `npx snugui add tabs card` | One or more components             |
| `npx snugui list`          | Everything there is                |
| `npx snugui list date`     | Everything with a date in it       |
| `npx snugui key YOUR-KEY`  | Once, for what is in Snug Pro      |
| `--overwrite`              | Replaces files that are different  |
| `--yes`                    | Asks nothing, and replaces nothing |

See and try all of them on [snugui.com](https://snugui.com/components). Using an
AI? [Connect it once](https://snugui.com/start#ai), and it finds and adds the
components by itself.

## License

This command and all free components have the MIT license. Components with "Pro"
next to their name need a key, and have
[their own license](https://snugui.com/legal/license).
