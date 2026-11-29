/**
 * Recognize empty media elements while raw HTML is disabled.
 * @param state Inline parser positioned at the start of the candidate.
 * @param silent Probe mode advances the cursor without adding tokens.
 * @returns Whether the complete element was consumed.
 */
export function selfHostedMedia(state, silent) {
    const origin = state.md.options.uttori?.selfHostedMediaOrigin;
    if (!origin || state.src[state.pos] !== '<')
        return false;
    const source = state.src.slice(state.pos, state.posMax);
    const opening = /^<(iframe|audio)(?=\s)/i.exec(source);
    if (!opening)
        return false;
    const tag = opening[1].toLowerCase();
    // Read whole attributes in order so quoted text cannot become a second attribute.
    const attribute = /\s+([a-z][\w:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/iy;
    const attrs = new Map();
    let pos = opening[0].length;
    attribute.lastIndex = pos;
    for (let match = attribute.exec(source); match; match = attribute.exec(source)) {
        const name = match[1].toLowerCase();
        if (attrs.has(name))
            return false;
        attrs.set(name, state.md.utils.unescapeAll(match[2] ?? match[3] ?? match[4] ?? ''));
        pos = attribute.lastIndex;
    }
    const closing = /^\s*(?:\/>|>\s*<\/(iframe|audio)\s*>)/i.exec(source.slice(pos));
    if (!closing || (closing[1] && closing[1].toLowerCase() !== tag))
        return false;
    // Compare the browser-resolved URL, including scheme and port, before emitting the decoded src.
    const src = attrs.get('src');
    if (!src?.trim())
        return false;
    const base = URL.parse(origin);
    const target = base && URL.parse(src, base);
    if (!target || !['http:', 'https:'].includes(target.protocol) || target.protocol !== base.protocol || target.origin !== base.origin)
        return false;
    // Unknown attributes fall back to escaped Markdown, including srcdoc, events and inline CSS.
    const allowed = tag === 'iframe'
        ? ['src', 'title', 'aria-label', 'class', 'width', 'height', 'loading', 'sandbox', 'allowfullscreen']
        : ['src', 'title', 'aria-label', 'class', 'controls', 'preload', 'loop', 'muted'];
    for (const name of attrs.keys()) {
        if (!allowed.includes(name))
            return false;
    }
    if (!silent) {
        if (tag === 'iframe' && !attrs.has('loading'))
            attrs.set('loading', 'lazy');
        if (tag === 'audio') {
            attrs.set('controls', '');
            if (!attrs.has('preload'))
                attrs.set('preload', 'none');
        }
        // The standard token renderer escapes attribute values for the HTML output.
        state.push(tag + '_open', tag, 1).attrs = [...attrs];
        state.push(tag + '_close', tag, -1);
    }
    state.pos += pos + closing[0].length;
    return true;
}
//# sourceMappingURL=self-hosted-media.js.map