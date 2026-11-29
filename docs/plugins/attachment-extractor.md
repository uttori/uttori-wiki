## Functions

<dl>
<dt><a href="#extractAttachmentText">extractAttachmentText(config, attachment)</a> ⇒</dt>
<dd><p>Extract text from an attachment.
For PDFs, this now preserves page boundaries to help with chunking.</p>
</dd>
<dt><a href="#extractPdfText">extractPdfText(buffer)</a> ⇒</dt>
<dd><p>Extract the text layer of a PDF and preserve its original page numbers.</p>
</dd>
</dl>

<a name="extractAttachmentText"></a>

## extractAttachmentText(config, attachment) ⇒
Extract text from an attachment.
For PDFs, this now preserves page boundaries to help with chunking.

**Kind**: global function\
**Returns**: The text of the attachment.\

| Param | Description |
| --- | --- |
| config | The configuration. |
| attachment | The attachment. |

<a name="extractPdfText"></a>

## extractPdfText(buffer) ⇒
Extract the text layer of a PDF and preserve its original page numbers.

**Kind**: global function\
**Returns**: Page-labeled text, or an empty string when the PDF has no text layer.\
**Throws**:

- <code>Error</code> If the PDF parser rejects the original.


| Param | Description |
| --- | --- |
| buffer | Original PDF bytes. |

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
/**
 * Extract text from an attachment.
 * For PDFs, this now preserves page boundaries to help with chunking.
 * @param config The configuration.
 * @param attachment The attachment.
 * @returns The text of the attachment.
 */
export declare function extractAttachmentText(config: import('../search-provider-sqlite.js').SearchSQLiteConfig, attachment: import('../../wiki.js').UttoriWikiDocumentAttachment): Promise<string>;
/**
 * Extract the text layer of a PDF and preserve its original page numbers.
 * @param buffer Original PDF bytes.
 * @returns Page-labeled text, or an empty string when the PDF has no text layer.
 * @throws {Error} If the PDF parser rejects the original.
 */
export declare function extractPdfText(buffer: Buffer): Promise<string>;
```

</details>
