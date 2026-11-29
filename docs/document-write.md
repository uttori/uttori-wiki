## Functions

<dl>
<dt><a href="#supportsVerifiedWrites">supportsVerifiedWrites(context)</a> ⇒</dt>
<dd><p>Ensure the wiki has one provider that acknowledges saves and history, and at most one index updater.</p>
</dd>
<dt><a href="#availableDocumentSlug">availableDocumentSlug(context, slug)</a> ⇒</dt>
<dd><p>Check that a new page will not shadow a route or a stored redirect.</p>
</dd>
<dt><a href="#hasReviewedWriter">hasReviewedWriter(context)</a> ⇒</dt>
<dd></dd>
<dt><a href="#documentVersion">documentVersion(document)</a> ⇒</dt>
<dd><p>Fingerprint the full stored JSON record, including fields outside the editable patch.</p>
</dd>
<dt><a href="#withDocumentWrite">withDocumentWrite(context, write)</a> ⇒</dt>
<dd><p>Serialize built-in writers on one wiki process so a revision check and its write cannot interleave.</p>
</dd>
<dt><a href="#storeDocument">storeDocument(context, document, options)</a></dt>
<dd><p>Persist an already filtered document. A supplied revision requires explicit storage acknowledgement.</p>
</dd>
<dt><a href="#updateDocumentSearch">updateDocumentSearch(context, documents, options)</a></dt>
<dd><p>Use the normal search update hook. Hosted writes wait for a result so an index failure can be retried.</p>
</dd>
</dl>

<a name="supportsVerifiedWrites"></a>

## supportsVerifiedWrites(context) ⇒
Ensure the wiki has one provider that acknowledges saves and history, and at most one index updater.

**Kind**: global function\
**Returns**: Whether the reviewed write pipeline can be used.\

| Param | Description |
| --- | --- |
| context | Wiki storage and search configuration. |

<a name="availableDocumentSlug"></a>

## availableDocumentSlug(context, slug) ⇒
Check that a new page will not shadow a route or a stored redirect.

**Kind**: global function\
**Returns**: Whether the slug can be created.\

| Param | Description |
| --- | --- |
| context | Wiki routing and storage hooks. |
| slug | Canonical slug already validated by the caller. |

<a name="hasReviewedWriter"></a>

## hasReviewedWriter(context) ⇒
**Kind**: global function\
**Returns**: Whether a reviewed writer shares the ordinary save queue.\

| Param | Description |
| --- | --- |
| context | Wiki configuration. |

<a name="documentVersion"></a>

## documentVersion(document) ⇒
Fingerprint the full stored JSON record, including fields outside the editable patch.

**Kind**: global function\
**Returns**: The optimistic-lock token, or null for a missing document.\

| Param | Description |
| --- | --- |
| document | The stored record, if it exists. |

<a name="withDocumentWrite"></a>

## withDocumentWrite(context, write) ⇒
Serialize built-in writers on one wiki process so a revision check and its write cannot interleave.

**Kind**: global function\
**Returns**: The result of the write.\

| Param | Description |
| --- | --- |
| context | The wiki whose storage is being changed. |
| write | Work to run while holding the write slot. Do not acquire the slot again inside it. |

<a name="storeDocument"></a>

## storeDocument(context, document, options)
Persist an already filtered document. A supplied revision requires explicit storage acknowledgement.

**Kind**: global function\

| Param | Description |
| --- | --- |
| context | The wiki providing storage hooks. |
| document | The normalized document after `document-save` filters. |
| options | A prior slug for ordinary saves or a stable revision ID for verified writes. |

<a name="updateDocumentSearch"></a>

## updateDocumentSearch(context, documents, options)
Use the normal search update hook. Hosted writes wait for a result so an index failure can be retried.

**Kind**: global function\

| Param | Description |
| --- | --- |
| context | The wiki providing search hooks. |
| documents | The stored document or batch of stored documents. |
| options | A previous slug or a request to propagate indexing failure to the caller. |

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
import type { UttoriContext } from './custom.js';
import type { UttoriWikiDocument } from './wiki.js';
/**
 * Ensure the wiki has one provider that acknowledges saves and history, and at most one index updater.
 * @param context Wiki storage and search configuration.
 * @returns Whether the reviewed write pipeline can be used.
 */
export declare function supportsVerifiedWrites(context: Pick<UttoriContext, 'config' | 'hooks'>): boolean;
/**
 * Check that a new page will not shadow a route or a stored redirect.
 * @param context Wiki routing and storage hooks.
 * @param slug Canonical slug already validated by the caller.
 * @returns Whether the slug can be created.
 */
export declare function availableDocumentSlug(context: Pick<UttoriContext, 'config' | 'hooks'>, slug: string): Promise<boolean>;
/**
 * Fingerprint the full stored JSON record, including fields outside the editable patch.
 * @param document The stored record, if it exists.
 * @returns The optimistic-lock token, or null for a missing document.
 */
export declare function documentVersion(document?: UttoriWikiDocument): string | null;
/**
 * Serialize built-in writers on one wiki process so a revision check and its write cannot interleave.
 * @param context The wiki whose storage is being changed.
 * @param write Work to run while holding the write slot. Do not acquire the slot again inside it.
 * @returns The result of the write.
 */
export declare function withDocumentWrite<T>(context: Pick<UttoriContext, 'config' | 'hooks'>, write: () => Promise<T>): Promise<T>;
/**
 * Persist an already filtered document. A supplied revision requires explicit storage acknowledgement.
 * @param context The wiki providing storage hooks.
 * @param document The normalized document after `document-save` filters.
 * @param options A prior slug for ordinary saves or a stable revision ID for verified writes.
 */
export declare function storeDocument(context: Pick<UttoriContext, 'hooks'>, document: UttoriWikiDocument, options?: {
    originalSlug?: string;
} | {
    revision: string;
    expectedVersion: string | null;
}): Promise<void>;
/**
 * Use the normal search update hook. Hosted writes wait for a result so an index failure can be retried.
 * @param context The wiki providing search hooks.
 * @param documents The stored document or batch of stored documents.
 * @param options A previous slug or a request to propagate indexing failure to the caller.
 */
export declare function updateDocumentSearch(context: Pick<UttoriContext, 'config' | 'hooks'>, documents: UttoriWikiDocument | UttoriWikiDocument[], options?: {
    originalSlug?: string;
    verified?: boolean;
}): Promise<void>;
```

</details>
