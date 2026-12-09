<div align="center" id="top">
  <img src=".github/assets/cover.png" width="900" alt="Fragiola Tree" />

  <a href="https://fragiola.com/tree/examples">Demo</a> &#xa0; | &#xa0; <a href="https://fragiola.com/tree/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0; <a href="https://www.npmjs.com/package/@fragiola/tree">npm</a>
</div>

<div align="center">
  <h1>Fragiola Tree</h1>
  <h3>A tree view for React, Vue and Angular that brings the behaviour, and none of the looks.</h3>
</div>

<p align="center">
  <a href="https://github.com/fragiola/tree/fork" target="_blank">
    <img src="https://img.shields.io/github/forks/fragiola/tree?" alt="Badge showing the total of project forks"/>
  </a>

  <a href="https://github.com/fragiola/tree/stargazers" target="_blank">
    <img src="https://img.shields.io/github/stars/fragiola/tree?" alt="Badge showing the total of project stars"/>
  </a>

  <a href="https://github.com/fragiola/tree/commits/main" target="_blank">
    <img src="https://img.shields.io/github/commit-activity/m/fragiola/tree?" alt="Badge showing average commit frequency per month"/>
  </a>

  <a href="https://github.com/fragiola/tree/commits/main" target="_blank">
    <img src="https://img.shields.io/github/last-commit/fragiola/tree?" alt="Badge showing when the last commit was made"/>
  </a>

  <a href="https://github.com/fragiola/tree/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/fragiola/tree?" alt="Badge showing the total of project issues"/>
  </a>

  <a href="https://github.com/fragiola/tree/pulls" target="_blank">
    <img src="https://img.shields.io/github/issues-pr/fragiola/tree?" alt="Badge showing the total of project pull-requests"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/tree" target="_blank">
    <img src="https://img.shields.io/npm/v/@fragiola/tree?color=cb3837" alt="Badge showing the published package version"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/tree" target="_blank">
    <img src="https://img.shields.io/npm/dm/@fragiola/tree?color=cb3837" alt="Badge showing the package downloads per month"/>
  </a>
</p>

<p align="center">
  <a href="#dart-about">About</a> &#xa0; | &#xa0;
  <a href="#sparkles-features">Features</a> &#xa0; | &#xa0;
  <a href="#package-packages">Packages</a> &#xa0; | &#xa0;
  <a href="#inbox_tray-installation">Installation</a> &#xa0; | &#xa0;
  <a href="#wrench-usage">Usage</a> &#xa0; | &#xa0;
  <a href="https://fragiola.com/tree/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0;
  <a href="#hammer_and_wrench-development">Development</a> &#xa0; | &#xa0;
  <a href="#memo-license">License</a>
</p>

## :dart: About ##

File explorers, outlines, navigation menus, nested settings and permission pickers are all trees, and they all need the same hard parts: the keyboard model, focus, selection, drag and drop and children that load on demand. **Most tree components ship that behaviour glued to their own markup, icons and CSS, so making one look like your product means fighting it.** 😩

**Fragiola Tree is a headless, accessible tree view for React 19, Vue 3.5 and Angular 22.** It ships expand and collapse, selection, the WAI-ARIA keyboard model, drag and drop, async children, inline rename and tri-state checkboxes as composable primitives over a framework-free core, and no CSS, icons or text. The state is exposed as `data-*` attributes and ARIA, so Tailwind, plain CSS, CSS modules or CSS-in-JS all work. You bring the styling. 🎨

**The tree is a JSON document typed by your registry, and every change is a command** (`model.run("item.add", { ... })`) through a middleware chain, so you can veto, rewrite or record anything a click, a key, a drop or an AI assistant does. 🤖 It is part of [Fragiola](https://fragiola.com), documented at [fragiola.com/tree](https://fragiola.com/tree).

&#xa0;

https://github.com/user-attachments/assets/09b28cd9-8e12-4292-9a2c-e16651d28374

## :sparkles: Features ##

- :deciduous_tree: **Expand, collapse and select**: `none`, `single` or `multiple` selection, with Shift to extend a selection and `*` to expand siblings.

- :ballot_box_with_check: **Tri-state checkboxes**: a parent is checked, unchecked or mixed from its children, or every box stays independent.

- :keyboard: **The APG keyboard**: arrows, Home and End, type-ahead, Enter and Space, all overridable, in left-to-right and right-to-left trees.

- :pencil2: **Inline rename**: in your own input, started with F2 or by a command, validated by middleware.

- :point_up_2: **Drag and drop**: Pointer Events for mouse, touch and pen, a keyboard drag, auto-expanding folders, auto-scroll and a drop indicator.

- :hourglass_flowing_sand: **Async children**: your loader runs the first time a parent expands, with a loading state, an error state and a retry.

- :zap: **Virtualization**: only the rows in view are rendered, so a hundred thousand expanded items scroll, focus and drag like a dozen.

- :wheelchair: **Accessible**: the WAI-ARIA tree view, with levels, positions, a roving tab stop and a live region whose words are yours.

- :jigsaw: **A typed JSON model**: load it, save it, and veto or rewrite every command with middleware.

- :art: **Headless primitives**: `Root`, `Items`, `Item`, `ItemContent`, `Group`, `Toggle`, ... render only what you give them, with `render` instead of `asChild`.

- :feather: **Light core**: framework-agnostic, zero runtime dependencies, and opt-in features that stay out of your bundle until you import them.

## :package: Packages ##

| Package | Description | Version |
| --- | --- | --- |
| [`@fragiola/tree`](packages/core) | Framework-agnostic core: typed model and command bus, keyboard, focus, drag and drop, async loader. | <img src="https://img.shields.io/npm/v/@fragiola/tree?color=cb3837" alt="@fragiola/tree version"/> |
| [`@fragiola/tree-react`](packages/react) | Composable React 19 primitives and hooks over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/tree-react?color=cb3837" alt="@fragiola/tree-react version"/> |
| [`@fragiola/tree-vue`](packages/vue) | Composable Vue 3.5 primitives and composables over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/tree-vue?color=cb3837" alt="@fragiola/tree-vue version"/> |
| [`@fragiola/tree-angular`](packages/angular) | Standalone Angular 22 directives on signals and injection functions, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/tree-angular?color=cb3837" alt="@fragiola/tree-angular version"/> |

## :inbox_tray: Installation ##

An app installs one package, the one for its framework: it brings the whole core with it.

```bash
# React
$ pnpm add @fragiola/tree-react

# Vue
$ pnpm add @fragiola/tree-vue

# Angular
$ pnpm add @fragiola/tree-angular
```

Code that renders nothing (a server handling tree JSON, a script, a test) can use the core alone: `pnpm add @fragiola/tree`.

* Peer dependencies: `react` and `react-dom` ^19, `vue` ^3.5, or `@angular/core` ^22 (zoneless, no zone.js);
* Every package is ESM only and ships its types;
* Selection, checkboxes, rename, async children, type-ahead and virtualization are opt-in features, each from its own entry (`@fragiola/tree-react/selection`, ...);
* The primitives render on the server; the engine (focus, keys, drags, the loader) starts once the tree is mounted in the browser ([Server rendering](https://fragiola.com/tree/docs/getting-started/installation)).

## :wrench: Usage ##

A tree is JSON, typed by your registry. Render it with the primitives: you own the recursion and every class name.

```tsx
import { type ItemOf, Tree, type TreeJson } from "@fragiola/tree-react";

// What the tree holds: each kind of item and the type of its data.
type Types = { items: { folder: undefined; file: { size: number } } };

// A tree is JSON: the root items, then every item by its id. A parent lists its children.
const json: TreeJson<Types> = {
  version: 1,
  rootItemIds: ["src", "readme"],
  items: {
    src: { kind: "folder", label: "src", childItemIds: ["app", "main"] },
    app: { kind: "file", label: "app.tsx", data: { size: 1200 } },
    main: { kind: "file", label: "main.tsx", data: { size: 300 } },
    readme: { kind: "file", label: "README.md", data: { size: 80 } },
  },
  expandedItemIds: ["src"],
};

export function FileTree() {
  return (
    <Tree.Root<Types> defaultTree={json} aria-label="Project files" className="tree">
      <Tree.Items<Types>>{(item) => <FileItem item={item} />}</Tree.Items>
    </Tree.Root>
  );
}

// You own the recursion: an item renders its row, then its group, which renders the children
// with this same component.
function FileItem({ item }: { item: ItemOf<Types> }) {
  return (
    <Tree.Item item={item} className="item">
      <Tree.ItemContent className="row">
        <Tree.Toggle className="toggle">▸</Tree.Toggle>
        <span>{item.label}</span>
        {item.kind === "file" && <small>{item.data.size} B</small>}
      </Tree.ItemContent>
      <Tree.Group<Types>>{(child) => <FileItem item={child} />}</Tree.Group>
    </Tree.Item>
  );
}
```

Nothing is styled: indent each row with `--tree-depth` and style the state through `data-*` attributes. The same tree in Vue and Angular, the styling guides and the full API are in the [documentation](https://fragiola.com/tree/docs/getting-started/introduction). Every example runs live on [fragiola.com](https://fragiola.com/tree/examples).

## :hammer_and_wrench: Development ##

Requires [Node](https://nodejs.org) 24 or newer and [pnpm](https://pnpm.io) 11.

```bash
# Clone this project
$ git clone https://github.com/fragiola/tree

# Access
$ cd tree

# Install dependencies
$ pnpm install

# Playground on http://localhost:5173: every example live
$ pnpm dev

# Lint + format, the source layout, and the generated command reference is up to date
$ pnpm check
$ pnpm typecheck

# Unit and component tests
$ pnpm test

# Build every package
$ pnpm build

# The packed packages: publint, attw and a smoke app
$ pnpm check:package

# End-to-end tests (Playwright)
$ pnpm e2e
```

Contributors and agents: read [AGENTS.md](AGENTS.md) first.

## :memo: License ##

This project is licensed under the MIT License. For more details, please refer to the [LICENSE](LICENSE) file.

The drop position evaluation is ported from [React Complex Tree](https://github.com/lukasbach/react-complex-tree) by Lukas Bach (MIT); its notice is in the same [LICENSE](LICENSE) file.


Made with :heart: by <a href="https://github.com/fragiola" target="_blank">Fragiola</a>

&#xa0;

<a href="#top">Back to top</a>
