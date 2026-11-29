<a name="selfHostedMedia"></a>

## selfHostedMedia(state, silent) ⇒
Recognize empty media elements while raw HTML is disabled.

**Kind**: global function\
**Returns**: Whether the complete element was consumed.\

| Param | Description |
| --- | --- |
| state | Inline parser positioned at the start of the candidate. |
| silent | Probe mode advances the cursor without adding tokens. |

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
import type { StateInline } from 'markdown-it';
/**
 * Recognize empty media elements while raw HTML is disabled.
 * @param state Inline parser positioned at the start of the candidate.
 * @param silent Probe mode advances the cursor without adding tokens.
 * @returns Whether the complete element was consumed.
 */
export declare function selfHostedMedia(state: StateInline, silent: boolean): boolean;
```

</details>
