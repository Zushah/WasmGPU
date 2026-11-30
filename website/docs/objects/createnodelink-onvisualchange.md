# createNodeLink#onVisualChange

## Summary
createNodeLink#onVisualChange subscribes to graph appearance changes. Scale updates emit `"scale"`, colormap assignments emit `"colormap"`, and changes such as geometry mode or opacity emit `"visual"`. Call the returned function to unsubscribe.

## Syntax
```ts
NodeLink.onVisualChange(listener: (kind: "scale" | "colormap" | "visual") => void): () => void

const unsubscribe = nodeLink.onVisualChange((kind) => {
    console.log(kind);
});
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `listener` | <code>(kind: &quot;scale&quot; &#124; &quot;colormap&quot; &#124; &quot;visual&quot;) =&gt; void</code> | Yes | Callback invoked when the nodelink changes scale, colormap, or other visual state. |

## Returns
`() => void` - Unsubscribe function that removes the listener.

## Example
```js
const nodeLink = wgpu.createNodeLink({});
const unsubscribe = nodeLink.onVisualChange((kind) => {
    if (kind === "scale") console.log("scale changed");
});

nodeLink.setNodeScaleTransform({ mode: "linear", domainMin: 0, domainMax: 1 });
unsubscribe();
nodeLink.destroy();
```

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#setScaleTransform](./createnodelink-setscaletransform.md)
- [createNodeLink#applyScaleStats](./createnodelink-applyscalestats.md)
- [createNodeLink#nodeColormap](./createnodelink-nodecolormap.md)
