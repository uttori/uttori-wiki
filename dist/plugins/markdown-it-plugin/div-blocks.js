/**
 * Register class-only divs as block boundaries. MarkdownIt still parses the contents,
 * so link references, headings and image options share the surrounding document.
 * @param md Parser with raw HTML disabled.
 * @param classes Individual class names chosen by the host theme.
 */
export function divBlocks(md, classes) {
    const allowed = new Set(classes);
    md.block.ruler.before('html_block', 'div_block', (state, startLine, _endLine, silent) => {
        const start = state.bMarks[startLine] + state.tShift[startLine];
        if (state.src[start] !== '<' || state.sCount[startLine] - state.blkIndent >= 4)
            return false;
        const line = state.src.slice(start, state.eMarks[startLine]).trimEnd();
        const open = /^<div(?=\s|>)([^<>]*)>(?:(.*)<\/div\s*>)?$/i.exec(line);
        if (!open && !/^<\/div\s*>$/i.test(line))
            return false;
        // Only a single quoted class attribute can contribute to the output.
        // Keep rejected multiline openers as markers so their closing tags cannot
        // accidentally end an allowed wrapper around them.
        const attribute = open && /^\s+class\s*=\s*(["'])([\w \t-]+)\1\s*$/i.exec(open[1]);
        const names = attribute?.[2].trim().split(/\s+/);
        const approved = names && names.every(name => allowed.has(name));
        const body = open?.[2]?.trim();
        if (!approved && body !== undefined)
            return false;
        if (silent)
            return true;
        state.line = startLine + 1;
        const marker = state.push('div_marker', 'div', 0);
        marker.map = [startLine, state.line];
        marker.markup = open ? '<div>' : '</div>';
        marker.content = line;
        if (approved)
            marker.attrSet('class', names.join(' '));
        // A compact one-line wrapper has the same paragraph structure as a multiline one.
        if (body !== undefined) {
            if (body) {
                state.push('paragraph_open', 'p', 1).map = marker.map;
                const inline = state.push('inline', '', 0);
                inline.map = marker.map;
                inline.content = body;
                inline.children = [];
                state.push('paragraph_close', 'p', -1);
            }
            state.push('div_marker', 'div', 0).map = marker.map;
        }
        return true;
    }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
    // Pair only parsed block markers. Literal tags inside code never participate,
    // and an incomplete excerpt cannot open or close a div in the page template.
    md.core.ruler.after('block', 'pair_divs', pairDivs);
    md.renderer.rules.div_marker = (tokens, index) => '<p>' + md.utils.escapeHtml(tokens[index].content) + '</p>\n';
}
/** Resolve balanced pairs within each Markdown container without rescanning their contents. */
function pairDivs({ tokens }) {
    const pending = [];
    for (const token of tokens) {
        // A closing list item or blockquote ends the scope of its unmatched divs.
        while (pending.length && pending[pending.length - 1].level > token.level)
            pending.pop();
        if (token.type !== 'div_marker')
            continue;
        if (token.markup === '<div>') {
            pending.push(token);
            continue;
        }
        const open = pending.at(-1);
        if (!open || open.level !== token.level)
            continue;
        pending.pop();
        if (!open.attrGet('class'))
            continue;
        open.type = 'div_open';
        open.nesting = 1;
        open.content = '';
        if (open.map && token.map)
            open.map[1] = token.map[1];
        token.type = 'div_close';
        token.nesting = -1;
        token.content = '';
    }
    // Only matched pairs change nesting. Keep parse() levels consistent with the HTML.
    let depth = 0;
    for (const token of tokens) {
        if (token.type === 'div_close')
            depth--;
        token.level += depth;
        if (token.type === 'div_open')
            depth++;
    }
}
//# sourceMappingURL=div-blocks.js.map