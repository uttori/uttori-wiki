import type { MarkdownIt } from 'markdown-it';
/**
 * Register class-only divs as block boundaries. MarkdownIt still parses the contents,
 * so link references, headings and image options share the surrounding document.
 * @param md Parser with raw HTML disabled.
 * @param classes Individual class names chosen by the host theme.
 */
export declare function divBlocks(md: MarkdownIt, classes: string[]): void;
//# sourceMappingURL=div-blocks.d.ts.map