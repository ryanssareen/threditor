MarketingHeader from threditor-app. Use via `window.ThreditorApp.MarketingHeader` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface MarketingHeaderProps {
  /** Current route path; the matching nav link gets the active highlight. */
  activePath?: string;
}
```

## Examples

### Default

```jsx
() => (
  <div style={{ background: '#0A0A0A', minHeight: 120 }}>
    <MarketingHeader />
  </div>
)
```

### FeaturesActive

```jsx
() => (
  <div style={{ background: '#0A0A0A', minHeight: 120 }}>
    <MarketingHeader activePath="/features" />
  </div>
)
```
