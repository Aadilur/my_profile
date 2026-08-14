# Adding project screenshots

1. Save optimized PNG, JPG, or WebP files inside `public/screenshots/`.
2. Open `components/Projects.tsx` for AI Point BD, MMPro, or Fashol screenshots.
3. Open `components/HighlightedApps.tsx` for Jogaan, Banijjo, or Hyperfarm screenshots.
4. Add an item to the relevant `screenshots` array:

```ts
{
  src: "/screenshots/mmpro-01.png",
  alt: "MMPro account dashboard",
  device: "mobile",
}
```

Use `device: "mobile"` for phone screenshots and `device: "desktop"` for website screenshots. Screenshots open in an in-page viewer. Contact-detail screenshots should use a redacted copy from `public/screenshots/redacted/`; the unredacted originals are kept in `private-screenshots/` and are not deployed.
