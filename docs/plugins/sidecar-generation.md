## Constants

<dl>
<dt><a href="#previousSidecars">previousSidecars</a></dt>
<dd><p>The previous complete checkout stays readable between the two directory renames.</p>
</dd>
</dl>

## Functions

<dl>
<dt><a href="#directoryIdentity">directoryIdentity()</a></dt>
<dd><p>Identify a directory across renames, independently of its current pathname.</p>
</dd>
<dt><a href="#sidecarGeneration">sidecarGeneration()</a></dt>
<dd><p>Select the committed checkout, including after a process stops between renames.</p>
</dd>
</dl>

<a name="previousSidecars"></a>

## previousSidecars
The previous complete checkout stays readable between the two directory renames.

**Kind**: global constant\
<a name="directoryIdentity"></a>

## directoryIdentity()
Identify a directory across renames, independently of its current pathname.

**Kind**: global function\
<a name="sidecarGeneration"></a>

## sidecarGeneration()
Select the committed checkout, including after a process stops between renames.

**Kind**: global function\

## TypeScript declarations

<details>
<summary>View documented types and signatures</summary>

```typescript
/** The previous complete checkout stays readable between the two directory renames. */
export declare const previousSidecars: (directory: string) => string;
/** Identify a directory across renames, independently of its current pathname. */
export declare function directoryIdentity(directory: string): Promise<string | undefined>;
/** Select the committed checkout, including after a process stops between renames. */
export declare function sidecarGeneration(directory: string): Promise<{
    directory: string;
    identity: string | undefined;
}>;
```

</details>
