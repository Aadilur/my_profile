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

All gallery thumbnails preserve the complete screenshot with `object-contain`. The viewer supports keyboard navigation, returns focus when closed, and offers a full-size image link. ERP uses `layout: "showcase"` with labelled screen selectors, descriptive captions, and a scrollable preview for tall screens.

## Fashol ERP portfolio copies

Four distinct lossless WebP screens are in `public/screenshots/fashol-erp/` and used by `components/FasholERP.tsx`. The second and third supplied images were duplicates, so only one order-list copy is shown.

These are AI-edited copies of the supplied designs, created with the built-in image editing tool. They contain illustrative grocery catalog and order data, generic demo identities, and hidden contact details. They are not records of live business activity. Original uploads were not overwritten.

The first editing prompts are recorded in `scripts/fashol-erp-image-prompts.json`. A later clarity pass removes patterned backgrounds, improves contrast, and corrects UI labels. These refined versions are illustrative portfolio presentations, not untouched production captures. Previous copies are retained in `private-screenshots/erp-before-refinement/`.

The later ImageGen prompts and output paths are recorded in `scripts/screenshot-refinement-prompts.json`. The same pass replaces the visible name and portrait in `public/screenshots/redacted/hyper-farm-7.webp` with a demo identity while retaining its phone-number obscuration. These five assets were edited with the built-in image tool; WebP conversion preserves pixels losslessly.
