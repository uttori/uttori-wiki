## Constants

<dl>
<dt><a href="#writeTools">writeTools</a></dt>
<dd><p>Tool descriptors advertised only to authenticated HTTP writers.</p>
</dd>
<dt><a href="#refactorTool">refactorTool</a></dt>
<dd><p>Review a link-safe move without exposing a generic delete operation.</p>
</dd>
</dl>

## Functions

<dl>
<dt><a href="#supportsRefactors">supportsRefactors(context)</a> ⇒</dt>
<dd></dd>
<dt><a href="#checkedSlug">checkedSlug(value)</a> ⇒</dt>
<dd><p>Validate an MCP slug before it reaches a storage lookup or the alias query.</p>
</dd>
<dt><a href="#checkedChanges">checkedChanges(input, allowedMetadata)</a> ⇒</dt>
<dd><p>Parse the bounded patch format and reject fields outside the operator&#39;s allowlist.</p>
</dd>
<dt><a href="#getDocument">getDocument(context, slug)</a> ⇒</dt>
<dd><p>Read through the regular storage hook, shared with the read-only MCP tools.</p>
</dd>
<dt><a href="#refactorDocuments">refactorDocuments(context)</a> ⇒</dt>
<dd><p>Read every live page rather than the search index, which may omit inbound links.</p>
</dd>
<dt><a href="#receipt">receipt(plan)</a> ⇒</dt>
<dd><p>Project each reviewed page&#39;s progress into a receipt without returning draft content again.</p>
</dd>
<dt><a href="#callWriteTool">callWriteTool(name, args, context, principal)</a> ⇒</dt>
<dd><p>Execute an authenticated write tool. The caller authenticates on every HTTP request.</p>
</dd>
</dl>

<a name="writeTools"></a>

## writeTools
Tool descriptors advertised only to authenticated HTTP writers.

**Kind**: global constant\
<a name="refactorTool"></a>

## refactorTool
Review a link-safe move without exposing a generic delete operation.

**Kind**: global constant\
<a name="supportsRefactors"></a>

## supportsRefactors(context) ⇒
**Kind**: global function\
**Returns**: Whether verified retirement is supported by its storage.\

| Param | Description |
| --- | --- |
| context | The active wiki. |

<a name="checkedSlug"></a>

## checkedSlug(value) ⇒
Validate an MCP slug before it reaches a storage lookup or the alias query.

**Kind**: global function\
**Returns**: A safe canonical slug.\

| Param | Description |
| --- | --- |
| value | Untrusted slug from tool arguments. |

<a name="checkedChanges"></a>

## checkedChanges(input, allowedMetadata) ⇒
Parse the bounded patch format and reject fields outside the operator's allowlist.

**Kind**: global function\
**Returns**: Validated changes in the requested apply order.\

| Param | Description |
| --- | --- |
| input | Tool-supplied changes. |
| allowedMetadata | Extra document fields enabled by the wiki. |

<a name="getDocument"></a>

## getDocument(context, slug) ⇒
Read through the regular storage hook, shared with the read-only MCP tools.

**Kind**: global function\
**Returns**: The current stored record, if present.\

| Param | Description |
| --- | --- |
| context | The wiki providing storage. |
| slug | Validated document slug. |

<a name="refactorDocuments"></a>

## refactorDocuments(context) ⇒
Read every live page rather than the search index, which may omit inbound links.

**Kind**: global function\
**Returns**: Complete, slug-sorted storage records.\

| Param | Description |
| --- | --- |
| context | The wiki providing storage. |

<a name="receipt"></a>

## receipt(plan) ⇒
Project each reviewed page's progress into a receipt without returning draft content again.

**Kind**: global function\
**Returns**: Saved revisions and explicit pending work.\

| Param | Description |
| --- | --- |
| plan | The preview and its write state. |

<a name="callWriteTool"></a>

## callWriteTool(name, args, context, principal) ⇒
Execute an authenticated write tool. The caller authenticates on every HTTP request.

**Kind**: global function\
**Returns**: Preview, edit snapshot, or apply receipt.\

| Param | Description |
| --- | --- |
| name | One of the write tool names. |
| args | Untrusted MCP arguments. |
| context | The wiki providing storage and search. |
| principal | Verified caller identity, used to bind previews. |

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
import { supportsVerifiedWrites } from '../document-write.js';
import type { MCPProviderContext } from '../types/plugins/mcp-provider.js';
import type { UttoriWikiDocument } from '../wiki.js';
/** Tool descriptors advertised only to authenticated HTTP writers. */
export declare const writeTools: ({
    name: string;
    description: string;
    inputSchema: {
        type: 'object';
        additionalProperties: boolean;
        required: string[];
        properties: {
            slug: {
                type: string;
            };
            changes?: undefined;
            previewId?: undefined;
        };
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: 'object';
        additionalProperties: boolean;
        required: string[];
        properties: {
            slug?: undefined;
            changes: {
                type: string;
                minItems: number;
                maxItems: number;
                items: {
                    type: string;
                    additionalProperties: boolean;
                    required: string[];
                    properties: {
                        slug: {
                            type: string;
                        };
                        expectedVersion: {
                            type: string[];
                            description: string;
                        };
                        title: {
                            type: string;
                            description: string;
                        };
                        content: {
                            type: string;
                        };
                        excerpt: {
                            type: string;
                        };
                        tags: {
                            type: string;
                            items: {
                                type: string;
                            };
                        };
                        metadata: {
                            type: string;
                            description: string;
                        };
                    };
                };
            };
            previewId?: undefined;
        };
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: 'object';
        additionalProperties: boolean;
        required: string[];
        properties: {
            slug?: undefined;
            changes?: undefined;
            previewId: {
                type: string;
            };
        };
    };
})[];
/** Review a link-safe move without exposing a generic delete operation. */
export declare const refactorTool: {
    name: string;
    description: string;
    inputSchema: {
        type: 'object';
        additionalProperties: boolean;
        required: string[];
        properties: {
            mode: {
                type: string;
                enum: string[];
            };
            from: {
                type: string;
            };
            to: {
                type: string;
            };
            expectedSourceVersion: {
                type: string;
            };
            expectedTargetVersion: {
                type: string[];
            };
            resumePreviewId: {
                type: string;
                description: string;
            };
        };
    };
};
/**
 * @param context The active wiki.
 * @returns Whether verified retirement is supported by its storage.
 */
export declare function supportsRefactors(context: MCPProviderContext): boolean;
export { supportsVerifiedWrites as supportsWrites };
/**
 * Execute an authenticated write tool. The caller authenticates on every HTTP request.
 * @param name One of the write tool names.
 * @param args Untrusted MCP arguments.
 * @param context The wiki providing storage and search.
 * @param principal Verified caller identity, used to bind previews.
 * @returns Preview, edit snapshot, or apply receipt.
 */
export declare function callWriteTool(name: string, args: Record<string, unknown>, context: MCPProviderContext, principal: string): Promise<{
    document: UttoriWikiDocument | null;
    version: string | null;
} | {
    changes?: undefined;
    previewId?: undefined;
    error: string;
    conflicts: unknown[];
    retire?: undefined;
    expiresAt?: undefined;
} | {
    error?: undefined;
    previewId: `${string}-${string}-${string}-${string}-${string}`;
    expiresAt: number;
    changes: {
        slug: string;
        expectedVersion: string | null;
        before: {
            [k: string]: {} | null;
        } | null;
        after: Record<string, unknown>;
    }[];
    retire: {
        slug: unknown;
        redirectTo: unknown;
        expectedVersion: string;
    };
    conflicts?: undefined;
} | {
    error?: undefined;
    retire?: undefined;
    previewId: `${string}-${string}-${string}-${string}-${string}`;
    expiresAt: number;
    changes: {
        slug: string;
        expectedVersion: string | null;
        before: {
            [k: string]: {} | null;
        } | null;
        after: Record<string, unknown>;
    }[];
    conflicts?: undefined;
} | {
    changes?: undefined;
    previewId?: undefined;
    pages: {
        slug: string;
        status: string;
        revision: string | undefined;
        version: string | undefined;
        pending?: string | undefined;
    }[];
    retirement?: undefined;
    error?: undefined;
    retire?: undefined;
    expiresAt?: undefined;
    status: string;
    conflicts?: undefined;
} | {
    changes?: undefined;
    previewId?: undefined;
    pages: {
        slug: string;
        status: string;
        revision: string | undefined;
        version: string | undefined;
        pending?: string | undefined;
    }[];
    retirement: {
        slug: string;
        revision: string | undefined;
        status: string;
        pending: string | undefined;
    };
    error?: undefined;
    retire?: undefined;
    expiresAt?: undefined;
    status: string;
    conflicts?: undefined;
} | {
    changes?: undefined;
    previewId?: undefined;
    pages: {
        slug: string;
        status: string;
        revision: string | undefined;
        version: string | undefined;
        pending?: string | undefined;
    }[];
    retirement?: undefined;
    retire?: undefined;
    expiresAt?: undefined;
    conflicts?: undefined;
    error: string;
} | {
    changes?: undefined;
    previewId?: undefined;
    pages: {
        slug: string;
        status: string;
        revision: string | undefined;
        version: string | undefined;
        pending?: string | undefined;
    }[];
    retirement: {
        slug: string;
        revision: string | undefined;
        status: string;
        pending: string | undefined;
    };
    retire?: undefined;
    expiresAt?: undefined;
    conflicts?: undefined;
    error: string;
}>;
```

</details>
