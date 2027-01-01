# How to build with Snug UI

Snug UI is a kit of React components. The code lives in the project, in one folder: `components/snug`. It needs React 19.2 and Tailwind CSS 4, and works next to shadcn/ui.

## Set it up once

If `components/snug/styles.css` is there already, skip this.

Run `npx snugui init`. The first `npx snugui add` does it too.

Then wrap the app, or it is always light. In Next.js that is `app/layout.tsx`, with `suppressHydrationWarning` on `<html>`:

```tsx
import { ThemeProvider } from "@/components/snug/theme-provider"

<ThemeProvider>{children}</ThemeProvider>
```

## How to work

1. Look for a finished piece before you write your own. Names with (Pro) need a key, all others are free. There are blocks for whole parts of a page (`login-form`, `page-header`, `usage-meter` (Pro)) and whole screens (`screen-dashboard` (Pro), `screen-settings` (Pro)).
2. Read its example and its settings, then use it with real props. Don't guess props, and don't rebuild with `div`s what a component does.
3. Bring it in with `npx snugui add <name>`. Don't type the code yourself.
4. Put it together with plain Tailwind: `grid`, `flex`, `gap-*`, `max-w-*`. The components bring their own look.

## What makes it look right

- **Leave the components alone.** No extra borders, shadows, gradients or rounded corners on them, and no card inside of a card.
- **One main button** on a screen: `<Button>`. Everything else is `variant="secondary"` or `"ghost"`. `"destructive"` only for the last step of deleting.
- **Grey is the normal color.** Green only means good, red only means trouble. Never use them, or any other color, as decoration.
- **Only use color names**: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `text-positive`, `text-negative`, and `bg-warning` with an opacity behind a warning. No hex values, no `text-gray-500`. Then dark mode and every theme work by themselves.
- **Size shows importance, not weight.** Titles are `font-medium` with a little negative tracking. Not everything is bold.
- **Numbers** get `tabular-nums` and their unit. Say what they are compared with: `<StatCard label="Monthly revenue" value={10800} previous={9696} comparedTo="last month" format="currency" />`.
- **Three charts that answer something** beat six that fill space. Pick by question: how it changes, `area-chart`. Which is largest, `bar-chart`. What it is made of, `donut-chart`. Where people leave, `funnel-chart` (Pro).
- **Every list has four states**: loading (`skeleton`), nothing yet (`empty-state`, with what to do next), broken (`error-state`), and full. Long lists get `table-pagination` or `data-table` (Pro).
- **Phones first.** Check it at 390 pixels wide. Tables become lists, side panels become drawers.

## Words

- Say what happens: "Send invite", not "Submit". "Delete project", not "Confirm".
- An error says what to do: "Fill in an amount above $100".
- Short sentences, normal capitals, no exclamation marks.
- Use names, numbers and dates that could be real. Never "Lorem ipsum" or "John Doe".

## One word changes everything

On `<html>`, on a part of a page, or on one component. The nearest one wins.

- `data-look="raised"` (the start), `"soft"` or `"plain"`. Choose one for the whole app.
- `data-field="inside"` (the start), `"outlined"`, `"floating"`, `"underlined"` or `"row"` is the shape of every field, from a name to a date. Outlined has the label above, and row puts it beside the field. `data-field-size="small"` makes fields less tall, for a dashboard. Choose one shape for the whole app.
- `data-motion="lively"` (the start), `"calm"` or `"off"`. The components already move, so don't add animations to them.
- `data-theme="sand"`, `"walnut"`, `"ocean"` or `"plum"`. For their own color: `:root { --brand: #6d28d9; }` in the CSS and `data-theme="brand"`. The whole theme follows, light and dark. Warnings have their own `--warning`, so other `--chart-1` to `--chart-5` leave them alone.

## Forms

With React Hook Form and Zod, one line connects a field. Errors, focus and the busy button are taken care of.

```tsx
const field = useFields(form)

<Form form={form} onSubmit={save}>
  <TextField label="Project name" {...field("name")} />
  <SelectField label="Who runs it?" options={people} {...field("owner")} />
  <SwitchField label="Send updates" {...field.check("updates")} />
</Form>
```

## Which one?

- Pick one from a list: `select-field`. Compare a few first: `radio-cards`. Pick several: `chip-group` or `multi-select`.
- A small setting in a toolbar: `select` or `toggle-group`. On or off: `switch-field`.
- Do something to a thing: `dropdown-menu`. Go anywhere by typing: `command-menu`.
- A question that must be answered: `alert-dialog`. A form over the page: `dialog`, or `sheet` when it is long.
- It worked: `toast`, with a way back. It didn't, and they must know: `alert`, next to what went wrong.
- Rows people sort, filter and change: `data-table` (Pro). A few rows to read: `table`.

## Languages

`<LocaleProvider locale="de-DE" currency="EUR">` around the app writes and reads numbers, money and dates the way people there do. For right to left, put `dir="rtl"` on `<html>`.

A field with `required` shows a star next to its label, so never write one into the label. `requiredMark="(Pflichtfeld)"` on the LocaleProvider changes it everywhere.
