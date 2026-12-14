# WebMockup Studio

A browser-based editor for presenting a website across a laptop, phone, desktop display, tablet or browser. Start with a built-in example, capture a public website or import your own screenshots.

[Desktop preview](docs/studio.png) · [Mobile preview](docs/mobile.png)

See the [open source roadmap](docs/open-source-roadmap.md) for the proposed release checklist, community contributions and future tools.

## Run locally

Use Node.js 22.12+ or 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for layout, snapping and capture tests, `npm run lint` for Oxlint and `npm run build` for the static site in `dist/`. Use `npm run preview` to inspect the production build.

## Start from the homepage

At `/`, switch the device preview and choose **Create mockup** to open that layout. The gallery offers a browser, three phones and a desktop example. Examples also apply their background and reset the canvas dimensions and transforms. Existing screenshots and saved combos stay in the current draft. Use **Undo** in the editor to reverse the change.

**Open studio** at `/studio` resumes the current draft directly. The editor logo returns home. When hosting the production build, serve `index.html` for direct requests to `/studio`. The included Vercel configuration handles this route.

## Make a mockup

1. Enter a public website URL and press Enter. You can also paste a screenshot or use **Upload**. An image dropped onto a frame replaces that device's screen. A drop on the canvas background replaces all screens.
2. Pick a device category and model. Multi offers 16 presets, including PC + Tablet + Phone and Laptop + Tablet + Phone. Use the sliders icon beside Device to change finishes, system bars or reflections.
3. Drag a device to position it. Select it for size and layer controls. The device selector in this toolbar also reaches frames hidden behind others. Hold Alt while dragging to bypass snapping.
4. Choose a canvas ratio at the top left. Pick a background or use **+** for a custom color or image. The bottom zoom controls only change the view. Use **Scale** to change the exported composition.
5. **Export** downloads a 2× PNG by default. Its menu offers 1×, 2× or 3× PNG, JPEG or WebP, plus PNG clipboard copy where supported. The default artboard is 1600 × 1000. At 2× the result is 3200 × 2000 on any screen. JPEG uses white for transparent pixels.

## Custom combos

Select **Device → Create combo**. Choose two to six distinct hardware models, including multiple models of the same type. Use **Auto**, **In a row** or **Two rows** to arrange them. Enter a name and press **Save combo**.

Find saved combos in **Multi → My combos**. Use the pencil to change models, rename a combo or delete it. Dragging, resizing and layer changes are remembered separately for each aspect ratio. Changing the model list or arrangement resets those positions. Screenshots and backgrounds belong to the current mockup. Saved combos stay in this browser when you reset to the demo.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl/Cmd + Z | Undo |
| Ctrl/Cmd + Shift + Z | Redo |
| Ctrl/Cmd + S | Export |
| Arrow keys / Shift + Arrow keys | Move a focused device by 1 / 10 pixels |
| P / Escape | Toggle preview / exit preview |
| ? | Open help and reset options |

## Storage and capture

The current draft, including screenshots, is saved to IndexedDB in this browser. Clearing site data clears the draft. Undo history lasts for the current session. **Help → Reset to demo** starts over.

Local uploads and exports are processed in the browser. Use PNG, JPEG, WebP, GIF or AVIF files up to 20 MB. For a full-page capture, choose the top, center or bottom crop, or fit the whole image.

Website capture sends the submitted URL to third-party screenshot providers. Avoid private URLs, credentials and secret query parameters. Automatic mode tries Microlink, Thum.io, WordPress mShots and S-shot per viewport. Source settings can restrict capture to one provider. Services may be rate-limited or return a challenge page. Upload screenshots for private, authenticated or blocked sites. A failed capture leaves the previous artwork in place.

## Demo image

See [homepage artwork](docs/image-prompts.md) for the background, headphones and architecture images and generation prompts.

The built-in Imagegen tool generated the landscape in [src/assets/alpine.webp](src/assets/alpine.webp). The source PNG was encoded as WebP. [DemoScreen.jsx](src/components/DemoScreen.jsx) adds responsive typography and navigation to the image.

<details>
<summary>Image generation prompt</summary>

Photorealistic natural landscape photography. Create one widescreen, edge-to-edge, 16:9 high resolution editorial travel photograph for a premium adventure travel website. An awe-inspiring mountain panorama at dawn high up in the Swiss Alps. The key subject is a tall jagged snow-streaked mountain summit like the Matterhorn dominating the center-right at about 65% of the width and 20% down from the top, its massive ridges bathed in beautiful soft warm peach-pink alpenglow. The lower slopes are slate blue, deep navy and icy periwinkle in shadow with drifting wisps of atmospheric mist between layered alpine mountain ridges. The quieter left third has receding dark blue ridges and atmospheric hazy shadow with lower visual contrast, offering negative space for later white typography. The broad clear sky above fades from cool dusty lavender-blue at the top through blush and luminous peach pastel at horizon with wispy salmon tinted clouds above the mountains. Dark foreground of distant alpine forest and crags along bottom. Atmospheric depth, breathtaking scale, natural delicate color grading, crisp tactile snow and rock, incredibly realistic outdoor magazine cover quality, telephoto photography. No text, no logos, no overlays, no people, no buildings, no frame, no interface.

</details>
