# Renderer: MarkdownIt

> Markdown ➜ HTML via markdown-it, plus a basket of Uttori extras: footnotes, `[toc]`, `[[wikilinks]]`, embeds, link hardening, and lazy images.

```javascript
import { MarkdownItRenderer } from '@uttori/wiki';
// or: import MarkdownItRenderer from '@uttori/wiki/plugins/renderer-markdown-it';
```

**configKey:** `uttori-plugin-renderer-markdown-it`

## What it does

The default renderer. It turns document Markdown into HTML using [markdown-it](https://github.com/markdown-it/markdown-it), bundled with Uttori's custom extensions. It hooks into the render pipeline, so document bodies, search-result snippets, and meta descriptions all get converted at serve time. It also tidies content first (drops broken `[]()` links, auto-slugifies `[Title]()` placeholders) and can lift a generated table of contents out into its own `viewModel.toc` field.

The renderer bundles the following Markdown extensions.

| Extension | What it adds | How you use it |
|-----------|--------------|----------------|
| **footnotes** | `[^label]` references with `[^label]: ...` definitions and linkable anchors. | Write footnotes in Markdown; customize markup under `markdownIt.uttori.footnotes`. |
| **toc** | A `[toc]` placeholder becomes a nested heading nav; headings get anchor IDs. | Put `[toc]` in your content; configure `markdownIt.uttori.toc`. |
| **wikilinks** | `[[Page Title]]` and `[[target\|Display Text]]` become internal links. | Just write them; slug rules via `markdownIt.uttori.wikilinks.slugify`. |
| **youtube** | `<youtube v="ID" width="560" height="315">` becomes a privacy-friendly embed. | Write the tag inline. |
| **video** | `<video src="...">` becomes a safe embed; external sources must be allow-listed. | Write the tag; allow hosts via `allowedExternalDomains`. |
| **self-hosted media** | Standard iframe and audio elements in article text and editor previews. | Set `markdownIt.uttori.selfHostedMediaOrigin` to the public HTTP(S) origin. |
| **div blocks** | Wrap Markdown in a theme-defined container. | List the permitted class names in `markdownIt.uttori.allowedDivClasses`. |
| **uttori-inline** | Link/image post-processing: lazy loading, external `rel`/`target`, `baseUrl` prefixing, `color:#hex` pseudo-links. | Driven by the `uttori` options below. |
| **mermaid** | Escaped diagram source ready for Mermaid on the host page. | Use a fenced `mermaid` block; disable with `markdownIt.uttori.mermaid: false`. |
| **line-breaker** | Converts literal `<br>` in inline content to hard breaks. | Automatic. |

### Div blocks

Set `markdownIt.uttori.allowedDivClasses` to an array such as `['note', 'wide']`. Each name can contain ASCII letters, digits, underscores and hyphens. With raw HTML disabled, authors can then wrap Markdown in a div using one or more of those names.

```markdown
<div class="note wide">
**Note** with a [link](/details).

<div class="note">![A detail](/uploads/detail.png)</div>
</div>
```

Put the tags on their own lines or put a complete wrapper with inline Markdown on one line. Only a quoted `class` attribute is accepted. Unknown classes, extra attributes, unmatched tags and code examples stay escaped. The theme controls the layout. Omit the option or pass `[]` to keep divs disabled. With `html: true`, the native HTML parser still handles tags without this restriction.

### Self-hosted iframe and audio tags

Set `markdownIt.uttori.selfHostedMediaOrigin` to your wiki's public origin, such as `https://wiki.example`. Authors can then put these elements directly in Markdown with raw HTML disabled.

```html
<iframe src="/models/viewer/" title="Interactive model"></iframe>
<audio src="/recordings/theme.ogg" aria-label="Theme music" controls></audio>
```

Relative paths and absolute HTTP(S) URLs on the configured origin are supported. Use a closing tag or the self-closing shorthand. Both tags accept `src`, `class`, `title` and `aria-label`. Frames also accept `width`, `height`, `loading`, `sandbox` and `allowfullscreen`. Audio accepts `controls`, `preload`, `loop` and `muted`. Frames default to lazy loading, and audio has native controls and defaults to `preload="none"`. Use a stylesheet class for sizing. Unsupported tags or attributes, foreign origins, and code examples retain their normal Markdown rendering.

## What it doesn't do

- **It ships no default `events`** - you must wire them, or registration throws.
- **It doesn't run EJS or text replacements** - those are the [EJS](renderer-ejs.md) and [Replacer](renderer-replacer.md) renderers.
- **Raw HTML is off by default** (`html: false`). Turning it on (`html: true`) is on you, security-wise.
- **It doesn't verify wikilink targets exist** - they resolve to a slug href regardless.
- `disableValidation: true` switches off markdown-it's link validation; the source flags this as a security risk.

## How to use

```javascript
import { MarkdownItRenderer } from '@uttori/wiki';

const config = {
  plugins: [MarkdownItRenderer],

  [MarkdownItRenderer.configKey]: {
    events: {
      renderContent: ['render-content'],
      renderCollection: ['render-search-results'],
      validateConfig: ['validate-config'],
    },
    markdownIt: {
      html: false,
      linkify: true,
      uttori: {
        baseUrl: '',
        allowedExternalDomains: ['example.org'],
        openNewWindow: true,
        lazyImages: true,
        toc: { extract: true, slugify: { lower: true } },
      },
    },
  },
};
```

## Configuration

| Option | Default | What it does |
|--------|---------|--------------|
| `markdownIt.html` | `false` | Allow raw HTML tags in Markdown source. |
| `markdownIt.linkify` | `false` | Auto-link bare URLs. |
| `markdownIt.breaks` | `false` | Turn single newlines into `<br>`. |
| `markdownIt.uttori.baseUrl` | `''` | Prefix prepended to relative link hrefs (handy when mounted under a sub-path). |
| `markdownIt.uttori.allowedDivClasses` | disabled | Permit div blocks with only the listed class names while raw HTML is off. |
| `markdownIt.uttori.allowedExternalDomains` | `[]` | Hosts that get `rel="external noopener noreferrer"` instead of `nofollow`. |
| `markdownIt.uttori.openNewWindow` | `true` | Add `target="_blank"` to external links. |
| `markdownIt.uttori.mermaid` | `true` | Render Mermaid fences as `pre.mermaid`; `false` uses the normal code renderer. |
| `markdownIt.uttori.lazyImages` | `true` | Add `loading="lazy"` to images. |
| `markdownIt.uttori.disableValidation` | `false` | Bypass markdown-it link validation (risky). |
| `markdownIt.uttori.toc.extract` | `false` | Split the rendered TOC out into `viewModel.toc`. |
| `markdownIt.uttori.toc.openingTag` / `closingTag` | `<nav class="table-of-contents">` / `</nav>` | Markers used for TOC extraction. |
| `markdownIt.uttori.toc.slugify` | `{ lower: true }` | Slugify options for heading anchors. |
| `markdownIt.uttori.wikilinks.slugify` | `{ lower: true }` | Slugify options for `[[wikilink]]` targets. |
| `markdownIt.uttori.footnotes.*` | built-in helpers | Customize footnote markup. |

## Mermaid Diagrams

Use a fenced code block with the language `mermaid`:

````markdown
```mermaid
flowchart TD
  A[Markdown] --> B[HTML]
  B --> C[Diagram]
```
````

We emit `<pre class="mermaid">` containing escaped diagram source. Fences accept backticks or tildes, case-insensitive `mermaid`, and metadata after the language name. Flowcharts, sequence, class, state, ER, Gantt, pie, mindmap, timeline, git graphs, and other diagram types are passed through without a diagram-type allowlist. Support for a particular syntax depends on the Mermaid version loaded by the host page.

You will need to load Mermaid once in your site's browser entry point, following the [Mermaid integration guide](https://mermaid.js.org/config/usage.html). For a browser bundle with `mermaid` installed:

```javascript
import mermaid from 'mermaid';

mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
await mermaid.run({ querySelector: 'pre.mermaid' });
```

You will need to uun this after the document content is in the DOM. For dynamic previews, call `mermaid.run()` again after inserting the new HTML, selecting the preview's `pre.mermaid` nodes. Static exports need the same runtime in their page template. Set `markdownIt.uttori.mermaid: false` to render diagrams as ordinary `language-mermaid` code blocks.

## Good to know

- Renderers run in pipeline order. List MarkdownIt before [Replacer](renderer-replacer.md) if you want "render Markdown, then swap text."
- Set `baseUrl` when the wiki is mounted somewhere other than `/` so relative links resolve correctly.
- `toc.extract: true` is great when you want the table of contents in a sidebar rather than inline.
