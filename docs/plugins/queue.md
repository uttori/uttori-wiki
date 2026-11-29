## Classes

<dl>
<dt><a href="#CaptureQueue">CaptureQueue</a></dt>
<dd><p>Private filesystem queue shared by requests in one wiki process.</p>
</dd>
</dl>

## Functions

<dl>
<dt><a href="#captureVersion">captureVersion(capture)</a></dt>
<dd></dd>
<dt><a href="#isPdf">isPdf(bytes)</a></dt>
<dd></dd>
<dt><a href="#extractEvidence">extractEvidence()</a></dt>
<dd><p>Extract and pin citation text before allowing a maintainer to edit the derived draft.</p>
</dd>
<dt><a href="#captureUrl">captureUrl(value, origins)</a> ⇒</dt>
<dd><p>Require an operator-trusted origin before making a server-side request.</p>
</dd>
<dt><a href="#fetchOriginal">fetchOriginal(url)</a> ⇒</dt>
<dd><p>Fetch exactly one bounded resource. Following redirects or subresources would bypass the origin allowlist.</p>
</dd>
<dt><a href="#prepareCapture">prepareCapture(queue, capture, origins, [sidecarIngest])</a></dt>
<dd><p>Prepare a draft. A retry reads the saved original before attempting another download.</p>
</dd>
<dt><a href="#getDocument">getDocument(context, slug)</a> ⇒</dt>
<dd><p>Read the same live record used by the wiki&#39;s storage pipeline.</p>
</dd>
<dt><a href="#reviewCapture">reviewCapture(context, queue, capture, input)</a></dt>
<dd><p>Store a fresh comparison for the exact draft submitted by the maintainer.</p>
</dd>
<dt><a href="#publishSidecarCapture">publishSidecarCapture()</a></dt>
<dd><p>Resume the Git working-tree write before rebuilding search from the live sidecars.</p>
</dd>
<dt><a href="#publishCapture">publishCapture(context, queue, capture)</a></dt>
<dd><p>Publish an approved draft or resume its stored checkpoint without repeating the revision.</p>
</dd>
</dl>

<a name="captureVersion"></a>

## captureVersion(capture)
**Kind**: global function\

| Param | Description |
| --- | --- |
| capture | Current inbox state. @returns Version bound to the browser's reviewed form. |

<a name="isPdf"></a>

## isPdf(bytes)
**Kind**: global function\

| Param | Description |
| --- | --- |
| bytes | Uploaded or downloaded bytes. @returns Whether they have a PDF header. |

<a name="extractEvidence"></a>

## extractEvidence()
Extract and pin citation text before allowing a maintainer to edit the derived draft.

**Kind**: global function\
<a name="captureUrl"></a>

## captureUrl(value, origins) ⇒
Require an operator-trusted origin before making a server-side request.

**Kind**: global function\
**Returns**: Normalized URL with the fragment removed.\

| Param | Description |
| --- | --- |
| value | URL submitted by the maintainer or restored from the queue. |
| origins | Exact origins the deployment allows the server to contact. |

<a name="fetchOriginal"></a>

## fetchOriginal(url) ⇒
Fetch exactly one bounded resource. Following redirects or subresources would bypass the origin allowlist.

**Kind**: global function\
**Returns**: Original PDF or HTML bytes.\

| Param | Description |
| --- | --- |
| url | A URL already checked against the deployment's allowlist. |

<a name="prepareCapture"></a>

## prepareCapture(queue, capture, origins, [sidecarIngest])
Prepare a draft. A retry reads the saved original before attempting another download.

**Kind**: global function\

| Param | Description |
| --- | --- |
| queue | Private capture queue. |
| capture | Queued item. |
| origins | Currently permitted remote origins. |
| [sidecarIngest] | Use a public-safe starter title for the Git-managed topic. |

<a name="getDocument"></a>

## getDocument(context, slug) ⇒
Read the same live record used by the wiki's storage pipeline.

**Kind**: global function\
**Returns**: Current record, if present.\

| Param | Description |
| --- | --- |
| context | The active wiki. |
| slug | The validated page slug. |

<a name="reviewCapture"></a>

## reviewCapture(context, queue, capture, input)
Store a fresh comparison for the exact draft submitted by the maintainer.

**Kind**: global function\

| Param | Description |
| --- | --- |
| context | Active wiki. |
| queue | Private capture queue. |
| capture | Capture being reviewed. |
| input | Untrusted form fields. |

<a name="publishSidecarCapture"></a>

## publishSidecarCapture()
Resume the Git working-tree write before rebuilding search from the live sidecars.

**Kind**: global function\
<a name="publishCapture"></a>

## publishCapture(context, queue, capture)
Publish an approved draft or resume its stored checkpoint without repeating the revision.

**Kind**: global function\

| Param | Description |
| --- | --- |
| context | Active wiki. |
| queue | Private capture queue. |
| capture | Reviewed capture. |

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
import type { UttoriContext } from '../../custom.js';
import type { UttoriWikiDocument } from '../../wiki.js';
import { type CapturedSource } from '../utilities/source-citations.js';
import { type SidecarReview } from './sidecars.js';
export declare const captureId: RegExp;
export declare const maxOriginalBytes: number;
export declare const maxDraftBytes: number;
/** Editable page content. Review freezes it with the exact live version displayed to the maintainer. */
interface Draft {
    slug: string;
    title: string;
    content: string;
    review?: {
        expectedVersion: string | null;
        before: Pick<UttoriWikiDocument, 'title' | 'content'> | null;
    };
}
/** Persisted before the first storage write, so a restart can reuse the exact bytes and revision. */
interface Publication {
    document: UttoriWikiDocument;
    expectedVersion: string | null;
    revision: string;
    stored?: boolean;
    indexed?: boolean;
    /** A different live version blocked this attempt before storage was acknowledged. */
    blocked?: boolean;
}
/** Private inbox record. Original bytes live beside this JSON and are never replaced. */
export interface Capture {
    id: string;
    createdAt: number;
    label: string;
    url?: string;
    /** Media kind of the saved original, used for downloads and citation provenance. */
    originalType?: 'pdf' | 'html';
    /** Pins the importer output before the derived draft can be edited. */
    evidence?: CapturedSource;
    draft?: Draft;
    publication?: Publication;
    sidecars?: SidecarReview;
    failure?: string;
}
/** Private filesystem queue shared by requests in one wiki process. */
export declare class CaptureQueue {
    readonly directory: string;
    /** @param directory Operator-owned root outside the wiki's public tree. */
    constructor(directory: string);
    /**
     * Publish an inbox entry only after any uploaded original is present.
     * @param source Source label and, for remote captures, the checked URL.
     * @param pdf PDF bytes when a maintainer uploads an original.
     * @returns New queued capture.
     */
    create(source: Pick<Capture, 'label' | 'url'>, pdf?: Buffer): Promise<Capture>;
    /** @param id Validated capture ID. @returns The durable record, or undefined if it does not exist. */
    read(id: string): Promise<Capture | undefined>;
    /** @returns Published queue records, newest first. */
    list(): Promise<Capture[]>;
    /** @param capture Record being checkpointed by the active item operation. */
    save(capture: Capture): Promise<void>;
    /** @param capture Record whose original is requested. @returns Private path, whether or not the original has arrived. */
    original(capture: Capture): string;
}
/** @param capture Current inbox state. @returns Version bound to the browser's reviewed form. */
export declare function captureVersion(capture: Capture): string;
/** @param bytes Uploaded or downloaded bytes. @returns Whether they have a PDF header. */
export declare function isPdf(bytes: Buffer): boolean;
/**
 * Require an operator-trusted origin before making a server-side request.
 * @param value URL submitted by the maintainer or restored from the queue.
 * @param origins Exact origins the deployment allows the server to contact.
 * @returns Normalized URL with the fragment removed.
 */
export declare function captureUrl(value: unknown, origins: Set<string>): URL;
/**
 * Prepare a draft. A retry reads the saved original before attempting another download.
 * @param queue Private capture queue.
 * @param capture Queued item.
 * @param origins Currently permitted remote origins.
 * @param [sidecarIngest] Use a public-safe starter title for the Git-managed topic.
 */
export declare function prepareCapture(queue: CaptureQueue, capture: Capture, origins: Set<string>, sidecarIngest?: boolean): Promise<void>;
/**
 * Store a fresh comparison for the exact draft submitted by the maintainer.
 * @param context Active wiki.
 * @param queue Private capture queue.
 * @param capture Capture being reviewed.
 * @param input Untrusted form fields.
 */
export declare function reviewCapture(context: UttoriContext, queue: CaptureQueue, capture: Capture, input: Record<string, unknown>): Promise<void>;
/**
 * Publish an approved draft or resume its stored checkpoint without repeating the revision.
 * @param context Active wiki.
 * @param queue Private capture queue.
 * @param capture Reviewed capture.
 */
export declare function publishCapture(context: UttoriContext, queue: CaptureQueue, capture: Capture): Promise<void>;
export {};
```

</details>
