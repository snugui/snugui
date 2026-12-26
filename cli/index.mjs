#!/usr/bin/env node
// npx snugui add button
//
// Gets the code from snugui.com and puts it in your project, in one folder:
// components/snug. It has no packages of its own, never changes a file of yours
// without asking, and sends nothing about you.
import { spawnSync } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { homedir } from "node:os"
import { dirname, join, posix, relative, resolve, sep } from "node:path"
import { createInterface } from "node:readline/promises"

const SITE = process.env.SNUGUI_SITE ?? "https://snugui.com"
const FOLDER = "components/snug"
const KEY_FILE = join(homedir(), ".snugui", "key")

const args = process.argv.slice(2)
const flags = new Set(args.filter((one) => one.startsWith("-")))
const [command, ...names] = args.filter((one) => !one.startsWith("-"))
const overwrite = flags.has("--overwrite")
const canAsk =
  process.stdin.isTTY &&
  process.stdout.isTTY &&
  !flags.has("--yes") &&
  !flags.has("-y")

const color = process.stdout.isTTY && !process.env.NO_COLOR
const bold = (text) => (color ? `\x1b[1m${text}\x1b[22m` : text)
const dim = (text) => (color ? `\x1b[2m${text}\x1b[22m` : text)

/** Stops, and says what to do about it. */
class Stop extends Error {}

const help = `
  ${bold("npx snugui add button")}      Puts a component in your project
  ${bold("npx snugui add tabs card")}   Several at once
  ${bold("npx snugui add starter")}     A whole app to start from, in Snug Pro
  ${bold("npx snugui list")}            Everything there is
  ${bold("npx snugui list date")}       Everything with a date in it
  ${bold("npx snugui key YOUR-KEY")}    Once, for what is in Snug Pro

  --overwrite   Replace files that are different, without asking
  --yes         Ask nothing. Files that are different stay as they are

  ${dim(`${SITE}/components`)}
`

async function ask(question) {
  if (!canAsk) return false
  const line = createInterface({ input: process.stdin, output: process.stdout })
  const answer = await line.question(`  ${question} ${dim("(y/N)")} `)
  line.close()
  return /^y(es)?$/i.test(answer.trim())
}

/** The key for Snug Pro, if there is one. */
const readKey = () =>
  process.env.SNUGUI_KEY ??
  (existsSync(KEY_FILE) ? readFileSync(KEY_FILE, "utf8").trim() : "")

async function request(path, key) {
  try {
    return await fetch(SITE + path, {
      signal: AbortSignal.timeout(20_000),
      headers: key && { authorization: `Bearer ${key}` },
    })
  } catch {
    throw new Stop(`Couldn't reach ${SITE}. Is your internet on?`)
  }
}

const trouble = ({ status }) =>
  new Stop(
    status === 401
      ? "This key isn't right. Press “Access purchase” in the email from Polar to see yours."
      : status === 503
        ? "Your key can't be checked right now. Try again in a minute."
        : `${SITE} has a problem (${status}). Try again soon.`
  )

async function getItem(name) {
  if (/^[a-z0-9-]+$/.test(name)) {
    const free = await request(`/r/${name}.json`)
    if (free.ok) return free.json()
    if (free.status !== 404) throw trouble(free)
  }
  const { items, pro } = await getIndex()
  const found = items.find((one) => one.name === name)
  if (!found) throw new Stop(suggest(name, items))
  const key = readKey()
  if (!key)
    throw new Stop(
      [
        `${found.title} is in Snug Pro. Try it live: ${SITE}${found.page}`,
        ...(pro ? [pro] : []),
        "Have a key? Then first: npx snugui key YOUR-KEY",
      ].join("\n  ")
    )
  const paid = await request(`/pro/r/${name}`, key)
  if (!paid.ok) throw trouble(paid)
  return paid.json()
}

async function getIndex() {
  const answer = await request("/r/index.json")
  if (!answer.ok) throw trouble(answer)
  return answer.json()
}

/** How many letters are different. Finds what somebody meant. */
function distance(one, two) {
  let row = Array.from({ length: two.length + 1 }, (_, index) => index)
  for (let i = 1; i <= one.length; i++) {
    const next = [i]
    for (let j = 1; j <= two.length; j++)
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (one[i - 1] === two[j - 1] ? 0 : 1)
      )
    row = next
  }
  return row[two.length]
}

function suggest(name, items) {
  const wanted = name.toLowerCase()
  const near = items
    .map((one) => ({
      name: one.name,
      far: distance(one.name, wanted),
    }))
    .filter((one) => one.name.includes(wanted) || one.far <= 2)
    .sort((one, two) => one.far - two.far)
    .slice(0, 4)
    .map((one) => one.name)
  return `There is no "${name}".${near.length ? ` Did you mean ${near.join(", ")}?` : ` See everything with: npx snugui list`}`
}

/** The project you are in: its folder, its packages, and what "@/" means. */
function findProject() {
  let root = process.cwd()
  while (!existsSync(join(root, "package.json"))) {
    if (dirname(root) === root)
      throw new Stop("There is no package.json here. Go to your project first.")
    root = dirname(root)
  }
  const own = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
  const packages = {
    ...own.peerDependencies,
    ...own.dependencies,
    ...own.devDependencies,
  }
  for (const name of ["tsconfig.json", "tsconfig.app.json", "jsconfig.json"]) {
    const path = join(root, name)
    if (!existsSync(path)) continue
    // Only this one setting, as these files can have comments in them.
    const found = readFileSync(path, "utf8").match(
      /"([@~#$]|src)\/\*"\s*:\s*\[\s*"([^"]*)\*"/
    )
    if (found)
      return { root, packages, alias: found[1], base: resolve(root, found[2]) }
  }
  // No short way to write a path. Then the files find each other by themselves.
  const src = join(root, "src")
  return { root, packages, base: existsSync(src) ? src : root }
}

/** The first number of a version: 4 for "^4.3.5". */
const major = (version) => Number(/\d+/.exec(version ?? "")?.[0] ?? NaN)

/** What is really installed, or else what the project asks for. */
function versionOf({ root, packages }, name) {
  const file = join(root, "node_modules", name, "package.json")
  return existsSync(file)
    ? JSON.parse(readFileSync(file, "utf8")).version
    : packages[name]
}

/** Says it now, instead of leaving you with strange errors later. */
function checkProject(project) {
  const tailwind = major(versionOf(project, "tailwindcss"))
  if (tailwind < 4)
    throw new Stop(
      `Snug UI needs Tailwind CSS 4, and this project has ${tailwind}.\n  Tailwind can move your project for you: npx @tailwindcss/upgrade`
    )
  // useEffectEvent came with 19.2.
  const [, react = 0, minor = 0] =
    /(\d+)\.(\d+)/.exec(versionOf(project, "react") ?? "") ?? []
  if (react && (react < 19 || (react == 19 && minor < 2)))
    throw new Stop(
      `Snug UI needs React 19.2, and this project has ${react}.${minor}.\n  Update it with: npm install react@latest react-dom@latest`
    )
}

/**
 * Never outside of our own folder, whatever the website says. Only the pages
 * of the starter app go into "app", and never over a file of yours unasked.
 */
function placeOf({ base }, path) {
  const place = resolve(base, path)
  if (
    ![FOLDER, "app"].some((ours) => place.startsWith(resolve(base, ours) + sep))
  )
    throw new Stop(`"${path}" would be outside of ${FOLDER}.`)
  return place
}

const plainLink = `import * as React from "react"

/** Every link in the kit. Do you have a router? Then export its link here. */
export function Link(props: React.ComponentProps<"a">) {
  return <a {...props} />
}
`

/** Makes a file fit in: another word for "@/", or no Next.js. */
function fit({ alias, packages }, { path, content }) {
  if (path === `${FOLDER}/link.tsx` && !packages.next) content = plainLink
  if (alias === "@") return content
  return content.replace(
    /"@\/(components\/snug\/[^"]+)"/g,
    (_, to) =>
      `"${alias ? `${alias}/${to}` : `./${posix.relative(posix.dirname(path), to)}`.replace("./../", "../")}"`
  )
}

/** Quotes, spaces and semicolons don't make a file different. */
const plain = (text) => text.replace(/[\s;,'"()]/g, "")

/** Writes what is missing, leaves what is the same, and asks about the rest. */
async function writeFiles(project, files) {
  const kept = []
  let added = 0
  for (const file of files.values()) {
    const place = placeOf(project, file.path)
    const shown = relative(project.root, place)
    const content = fit(project, file)
    if (existsSync(place)) {
      // Your router is in this one.
      if (file.path === `${FOLDER}/link.tsx`) continue
      if (plain(readFileSync(place, "utf8")) === plain(content)) continue
      if (!overwrite && !(await ask(`${shown} is different. Replace yours?`))) {
        kept.push(shown)
        continue
      }
    }
    mkdirSync(dirname(place), { recursive: true })
    writeFileSync(place, content)
    console.log(`  ${dim("+")} ${shown}`)
    added++
  }
  return { added, kept }
}

/** What Next.js puts in a new project. Nothing of yours is in there. */
const fresh = new Set([
  '@import "tailwindcss"',
  ":root",
  "--background: #ffffff",
  "--foreground: #171717",
  "@theme inline",
  "--color-background: var(--background)",
  "--color-foreground: var(--foreground)",
  "--font-sans: var(--font-geist-sans)",
  "--font-mono: var(--font-geist-mono)",
  "@media (prefers-color-scheme: dark)",
  "--background: #0a0a0a",
  "--foreground: #ededed",
  "body",
  "background: var(--background)",
  "color: var(--foreground)",
  "font-family: Arial, Helvetica, sans-serif",
])
const isFresh = (css) =>
  css
    .split(/[{};]/)
    .map((one) => one.replace(/\s+/g, " ").replaceAll("'", '"').trim())
    .every((one) => !one || fresh.has(one))

/** Your CSS file, the one that brings in Tailwind. */
function findCSS(folder, deep = 4) {
  const inside = readdirSync(folder, { withFileTypes: true })
  for (const one of inside) {
    const path = join(folder, one.name)
    if (
      one.isFile() &&
      one.name.endsWith(".css") &&
      /@import\s+["']tailwindcss/.test(readFileSync(path, "utf8"))
    )
      return path
  }
  for (const one of deep ? inside : []) {
    if (
      !one.isDirectory() ||
      /^(\.|node_modules|dist|build|out$|snug$)/.test(one.name)
    )
      continue
    const found = findCSS(join(folder, one.name), deep - 1)
    if (found) return found
  }
}

/** Adds one line to your CSS file. The rest of it stays as it is. */
function addStyles(project) {
  const css = findCSS(project.root)
  const styles = placeOf(project, `${FOLDER}/styles.css`)
  const line = (from) =>
    `@import "${relative(from, styles)
      .split(sep)
      .join("/")
      .replace(/^(?!\.)/, "./")}";`
  if (!css) {
    console.log(
      `\n  Your CSS file with Tailwind in it wasn't found. Add this to it:\n\n    @import ".../${FOLDER}/styles.css";`
    )
    return
  }
  const old = readFileSync(css, "utf8")
  if (old.includes("snug/styles.css")) return
  const own = line(dirname(css))
  // After the last @import, as CSS wants them all at the top.
  const last = [...old.matchAll(/^@import[^;]+;/gm)].at(-1)
  const end = last.index + last[0].length
  writeFileSync(
    css,
    isFresh(old)
      ? `@import "tailwindcss";\n${own}\n`
      : `${old.slice(0, end)}\n${own}${old.slice(end)}`
  )
  console.log(
    `  ${dim("+")} ${relative(project.root, css)} ${dim(isFresh(old) ? "now has Snug's styles" : "has one new line")}`
  )
}

/** "recharts" for "recharts@^3.8.0". */
const bare = (name) => name.replace(/(.)@.*$/, "$1")

/** Which packages are missing. Nothing but real names may reach a command. */
function missing({ packages }, wanted) {
  if (wanted.some((name) => !/^(@[\w.-]+\/)?[\w.-]+(@\^?[\w.-]+)?$/.test(name)))
    throw new Stop("The list of packages looks wrong, so nothing was changed.")
  for (const name of wanted) {
    const [have, needs] = [
      major(packages[bare(name)]),
      major(name.slice(bare(name).length)),
    ]
    if (have !== needs && have && needs)
      console.log(
        `\n  Careful: this needs ${bare(name)} ${needs}, and your project has ${have}.`
      )
  }
  return wanted.filter((name) => !(bare(name) in packages))
}

/** The one this project already uses. */
function packageTool(root) {
  // The lock file can be higher up, when there are several projects in one.
  for (let at = root; ; at = dirname(at)) {
    const has = (name) => existsSync(join(at, name))
    if (has("package-lock.json")) return "npm"
    if (has("pnpm-lock.yaml")) return "pnpm"
    if (has("yarn.lock")) return "yarn"
    if (has("bun.lock") || has("bun.lockb")) return "bun"
    if (dirname(at) === at) break
  }
  // A new project has none yet. Then the one that started this command.
  return (
    /^(pnpm|yarn|bun)\//.exec(process.env.npm_config_user_agent ?? "")?.[1] ??
    "npm"
  )
}

function install({ root }, packages) {
  if (!packages.length) return true
  const tool = packageTool(root)
  const line =
    tool === "npm"
      ? ["install", "--no-fund", "--no-audit", "--loglevel=error", ...packages]
      : ["add", ...packages]
  const shown = `${tool} ${tool === "npm" ? "install" : "add"} ${packages.map(bare).join(" ")}`
  console.log(`\n  ${dim(shown)}`)
  const { status } = spawnSync(tool, line, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  })
  if (status !== 0)
    console.log(`\n  That didn't work. Run it yourself: ${bold(shown)}`)
  return status === 0
}

/** Where the light and dark goes, in the words of your project. */
function sayTheme({ alias, packages }) {
  const place = packages.next
    ? "app/layout.tsx"
    : "the file where your app starts"
  const from = alias ? `${alias}/${FOLDER}` : `./${FOLDER}`
  return `
  ${bold("One thing left, once.")} Light and dark, in ${place}:

    import { ThemeProvider } from "${from}/theme-provider"

    ${packages.next ? '<html lang="en" suppressHydrationWarning>\n      <body>\n        <ThemeProvider>{children}</ThemeProvider>' : "<ThemeProvider>\n      <App />\n    </ThemeProvider>"}
`
}

async function add(wanted) {
  const project = findProject()
  checkProject(project)
  const first = !existsSync(placeOf(project, `${FOLDER}/styles.css`))
  // All of them before anything is written, so a typo in the last one doesn't
  // leave you with half of it.
  // A few at a time. Hundreds at once are too much for some connections.
  const names = [...new Set(wanted)]
  const items = []
  for (let at = 0; at < names.length; at += 32)
    items.push(...(await Promise.all(names.slice(at, at + 32).map(getItem))))
  const pages = items.find((item) => item.meta?.needs === "next")
  if (pages && !project.packages.next)
    throw new Stop(
      `${pages.title} is made of pages for Next.js. Start a project with: npx create-next-app@latest`
    )
  // The first time, the styles come along.
  const all = first ? [await getItem("init"), ...items] : items
  const files = new Map()
  for (const item of all)
    for (const file of item.files) files.set(file.path, file)
  const packages = missing(project, [
    ...new Set(all.flatMap((item) => item.dependencies)),
  ])

  console.log()
  const { added, kept } = await writeFiles(project, files)
  addStyles(project)
  const installed = install(project, packages)

  if (items.length)
    console.log(
      `\n  ${bold(items.length > 6 ? `${items.length} components` : items.map((item) => item.title).join(", "))} ${added ? `${items.length > 1 ? "are" : "is"} in your project` : `${items.length > 1 ? "were" : "was"} already there${kept.length ? "" : ", and up to date"}`}`
    )
  else if (!first) console.log(`\n  The styles were already there`)
  if (kept.length)
    console.log(
      `\n  Yours stayed, as it is different: ${kept.join(", ")}\n  ${dim("Use --overwrite to replace it.")}`
    )
  // Several of them can need the same thing. It is said one time for all.
  const hints = new Map()
  for (const { docs, title } of items)
    if (docs) hints.set(docs, [...(hints.get(docs) ?? []), title])
  for (const [docs, titles] of hints)
    console.log(
      `\n  ${titles.join(", ")}, once: ${docs.replace("@/", project.alias ? `${project.alias}/` : "./")}`
    )
  const more = items
    .flatMap((item) => item.exampleUses ?? [])
    .filter((one) => !existsSync(placeOf(project, one.path)))
    .map((one) => one.name)
  if (more.length)
    console.log(
      `\n  Want to paste the example too? It also uses: ${bold(`npx snugui add ${[...new Set(more)].join(" ")}`)}`
    )
  console.log(first ? sayTheme(project) : "")
  if (pages?.meta.then) console.log(`  ${pages.meta.then}\n`)
  if (!installed) process.exitCode = 1
}

async function list() {
  const words = names.join(" ").toLowerCase()
  const { items } = await getIndex()
  const found = items.filter((one) =>
    `${one.name} ${one.title} ${one.text} ${one.also}`
      .toLowerCase()
      .includes(words)
  )
  if (!found.length)
    throw new Stop(`Nothing has "${words}" in it. Try a shorter word.`)
  const wide = Math.max(...found.map((one) => one.name.length)) + 2
  console.log()
  for (const one of found)
    console.log(
      `  ${bold(one.name.padEnd(wide))}${one.free ? "" : dim("Pro  ")}${dim(one.text)}`
    )
  console.log()
}

async function saveKey() {
  const [key] = names
  if (!key) {
    if (!existsSync(KEY_FILE))
      throw new Stop("Which key? For example: npx snugui key YOUR-KEY")
    if (!(await ask("Forget the key on this computer?"))) return
    rmSync(KEY_FILE)
    console.log("\n  Forgotten\n")
    return
  }
  const answer = await request("/pro/key", key)
  if (!answer.ok) throw trouble(answer)
  mkdirSync(dirname(KEY_FILE), { recursive: true })
  // Only you can read it.
  writeFileSync(KEY_FILE, key, { mode: 0o600 })
  console.log(
    `\n  Your key works. Now you can add everything, for example: ${bold("npx snugui add data-table")}\n`
  )
}

try {
  if (flags.has("--version") || flags.has("-v"))
    console.log(
      JSON.parse(readFileSync(new URL("package.json", import.meta.url))).version
    )
  else if (!command || flags.has("--help") || flags.has("-h")) console.log(help)
  else if (command === "add") {
    if (!names.length)
      throw new Stop("Add what? For example: npx snugui add button")
    await add(names)
  } else if (command === "init") await add([])
  else if (command === "list") await list()
  else if (command === "key") await saveKey()
  else throw new Stop(`"${command}" isn't a command.\n${help}`)
} catch (problem) {
  if (!(problem instanceof Stop)) throw problem
  console.error(`\n  ${problem.message}\n`)
  process.exitCode = 1
}
