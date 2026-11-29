## Functions

<dl>
<dt><a href="#readSidecar">readSidecar()</a></dt>
<dd><p>Keep exact file bytes for comparison even though the browser shows decoded text.</p>
</dd>
<dt><a href="#readPair">readPair()</a></dt>
<dd><p>Read both partners for a review and refuse an incomplete checkout.</p>
</dd>
<dt><a href="#changePair">changePair()</a></dt>
<dd><p>Preserve unchanged metadata bytes, including the checkout&#39;s formatting.</p>
</dd>
<dt><a href="#appendBlock">appendBlock()</a></dt>
<dd><p>Preserve existing text and append only the separator needed for a new block.</p>
</dd>
<dt><a href="#linkPage">linkPage()</a></dt>
<dd><p>Append a citation only if the renderer does not already recognize a link to the same slug.</p>
</dd>
<dt><a href="#planSidecars">planSidecars(context, directory, captureDirectory, draft, source)</a> ⇒</dt>
<dd><p>Build the source, topic, catalog and log edits that approval will apply as a single reviewed set.</p>
</dd>
<dt><a href="#checkoutVersion">checkoutVersion()</a></dt>
<dd><p>Detect edits to unrelated files as well as reviewed ones while staging a complete checkout.</p>
</dd>
<dt><a href="#applySidecars">applySidecars(context, review, confirm)</a></dt>
<dd><p>Stage a complete checkout and publish it with a single reader-visible commit point.</p>
</dd>
</dl>

<a name="readSidecar"></a>

## readSidecar()
Keep exact file bytes for comparison even though the browser shows decoded text.

**Kind**: global function\
<a name="readPair"></a>

## readPair()
Read both partners for a review and refuse an incomplete checkout.

**Kind**: global function\
<a name="changePair"></a>

## changePair()
Preserve unchanged metadata bytes, including the checkout's formatting.

**Kind**: global function\
<a name="appendBlock"></a>

## appendBlock()
Preserve existing text and append only the separator needed for a new block.

**Kind**: global function\
<a name="linkPage"></a>

## linkPage()
Append a citation only if the renderer does not already recognize a link to the same slug.

**Kind**: global function\
<a name="planSidecars"></a>

## planSidecars(context, directory, captureDirectory, draft, source) ⇒
Build the source, topic, catalog and log edits that approval will apply as a single reviewed set.

**Kind**: global function\
**Returns**: Exact before/after bytes and source identity, ready to show in the browser.\

| Param | Description |
| --- | --- |
| context | Wiki with the sidecar checkout mounted as read-only storage. |
| directory | Canonical content directory validated at registration. |
| captureDirectory | Private archive used to verify both captured and reused evidence. |
| draft | Maintainer's proposed topic content. |
| source | Provenance from the original importer output. |

<a name="checkoutVersion"></a>

## checkoutVersion()
Detect edits to unrelated files as well as reviewed ones while staging a complete checkout.

**Kind**: global function\
<a name="applySidecars"></a>

## applySidecars(context, review, confirm)
Stage a complete checkout and publish it with a single reader-visible commit point.

**Kind**: global function\

| Param | Description |
| --- | --- |
| context | Active wiki, used to recheck aliases before the first file replacement. |
| review | Exact sidecar file changes displayed for approval. |
| confirm | Persist the approval before touching any sidecar. |

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
import type { UttoriContext } from '../../custom.js';
import type { UttoriWikiDocument } from '../../wiki.js';
import { type CapturedSource } from '../utilities/source-citations.js';
/** The exact checkout changes shown in the browser. Null denotes a new file. */
interface SidecarFile {
    name: string;
    before: string | null;
    after: string;
}
/** Approval and completion are checkpointed separately from the individual file replacements. */
export interface SidecarReview {
    directory: string;
    sourceSlug: string;
    /** The archive pinned by the source note, which may predate this capture of the same bytes. */
    source: CapturedSource;
    files: SidecarFile[];
    /** Pages whose slugs must still be free of routes and aliases at the first write. */
    newSlugs: string[];
    /** Directory identities distinguish a committed swap from one that still needs promotion after a restart. */
    swap?: {
        stage: string;
        previous: string;
        next: string;
        legacyPartial?: boolean;
    };
    approved?: boolean;
    stored?: boolean;
    indexed?: boolean;
}
/**
 * Build the source, topic, catalog and log edits that approval will apply as a single reviewed set.
 * @param context Wiki with the sidecar checkout mounted as read-only storage.
 * @param directory Canonical content directory validated at registration.
 * @param captureDirectory Private archive used to verify both captured and reused evidence.
 * @param draft Maintainer's proposed topic content.
 * @param source Provenance from the original importer output.
 * @returns Exact before/after bytes and source identity, ready to show in the browser.
 */
export declare function planSidecars(context: UttoriContext, directory: string, captureDirectory: string, draft: Pick<UttoriWikiDocument, 'slug' | 'title' | 'content'>, source: CapturedSource): Promise<SidecarReview>;
/**
 * Stage a complete checkout and publish it with a single reader-visible commit point.
 * @param context Active wiki, used to recheck aliases before the first file replacement.
 * @param review Exact sidecar file changes displayed for approval.
 * @param confirm Persist the approval before touching any sidecar.
 */
export declare function applySidecars(context: UttoriContext, review: SidecarReview, confirm: () => Promise<void>): Promise<void>;
export {};
```

</details>
