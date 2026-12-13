## Functions

<dl>
<dt><a href="#divBlocks">divBlocks(md, classes)</a></dt>
<dd><p>Register class-only divs as block boundaries. MarkdownIt still parses the contents,
so link references, headings and image options share the surrounding document.</p>
</dd>
<dt><a href="#pairDivs">pairDivs()</a></dt>
<dd><p>Resolve balanced pairs within each Markdown container without rescanning their contents.</p>
</dd>
</dl>

<a name="divBlocks"></a>

## divBlocks(md, classes)
Register class-only divs as block boundaries. MarkdownIt still parses the contents,
so link references, headings and image options share the surrounding document.

**Kind**: global function\

| Param | Description |
| --- | --- |
| md | Parser with raw HTML disabled. |
| classes | Individual class names chosen by the host theme. |

<a name="pairDivs"></a>

## pairDivs()
Resolve balanced pairs within each Markdown container without rescanning their contents.

**Kind**: global function\

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
import type { MarkdownIt } from 'markdown-it';
/**
 * Register class-only divs as block boundaries. MarkdownIt still parses the contents,
 * so link references, headings and image options share the surrounding document.
 * @param md Parser with raw HTML disabled.
 * @param classes Individual class names chosen by the host theme.
 */
export declare function divBlocks(md: MarkdownIt, classes: string[]): void;
```

</details>
