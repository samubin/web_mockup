# WebMockup Studio • Open source roadmap

**Status — proposal for the owner and future contributors.** No license, repository visibility change or release is authorized by this document. Milestones describe future work.

The goal is to make it easy to show real work on several devices, even on a low-cost phone, in a classroom without reliable internet or on a client project that must stay private. Keep the core editor, local image import and high-resolution export usable without an account, watermark or paid service.

## Who to build for first

| Person and task | First useful deliverable | How to check it with them |
| --- | --- | --- |
| A student in Bangladesh making a portfolio on a phone | Bangla instructions, a responsive preset and a small PNG export | Start with two screenshots and finish a project cover on a 360 px screen |
| A freelancer presenting an unreleased site | Upload-only build, transparent PNG and a reusable three-device layout | Export a proposal image with no external requests or client URL |
| A small shop promoting a new product | Square post, portrait story and landscape banner presets | Replace a product screenshot once and export all three without clipping |
| An agency handing off work | Portable project file and a layout-only sharing option | A teammate reopens the layout on another machine without receiving client images |
| A developer updating release notes | A local command that renders screenshots using a saved layout | Rebuild a README image from fixtures in CI without a screenshot provider |

**First research sprint.** Invite two students, two freelancers and a shop owner to try the upload and export flow with sample images. Ask them to find the editor unaided, make a two-device mockup and download it. Record time, device type and where they got stuck with permission. Keep client images and URLs out of notes. Aim for four of five completing a first export unaided within two minutes. If they struggle, fix the most common blocker before adding another device.

## 1. Prepare the first public release

The owner makes the publication decision after the following checks.

- [ ] Inventory the source, history, tracked capture experiments such as `test_*.png`, docs screenshots, generated illustrations, brand and device artwork, Inter font, icons and dependencies. Check for private data, secrets, unsupported redistribution and inaccurate brand claims. Replace unclear assets with original examples. Record origins and required notices in `THIRD_PARTY_NOTICES.md`.
- [ ] Decide the code license with the rights holders. Consider MIT for broad reuse, or evaluate a copyleft option if keeping modifications open is a priority. Document the separate treatment of artwork, names and submitted templates. Add the approved license text, README section and package metadata together. Keep npm publication disabled until a package has its own release process.
- [ ] Document exactly what IndexedDB retains, how to clear it and when external capture services receive a URL. Review provider usage terms and limits. Add an upload-only configuration that disables all provider calls. Provide a static hosting guide covering the fallback from `/studio` to `index.html` and a tested self-host example.
- [ ] Add `CONTRIBUTING.md`, a conduct guide, private security reporting instructions, a pull request checklist and bug and template issue forms. Ask for a minimal reproduction using synthetic files. Never ask users for private links or signed URLs.
- [ ] Test a clean clone on Node 22.12+ and 24. Automate `npm ci`, `npm run lint`, `npm test` and `npm run build` for pull requests. Add browser checks for home → studio → upload → export, draft recovery and keyboard navigation. Stub provider calls so tests remain deterministic.
- [ ] Have someone outside the project follow the setup guide. After owner approval, publish the reviewed repository, tag a first release, include a short demo and list verified platforms and known limitations. Share a public issue board with a few small scoped tasks.

**Release check.** A new contributor can run the app from a fresh checkout and export a sample with external network access blocked after installation. The release has a clear license, an asset inventory and an identified maintainer.

## 2. Make the editor useful on more devices

Start here after the first release. Prioritize findings from the research sprint.

1. **Private and offline work.** Cache the app shell and local examples for an optional offline install. Show when capture is unavailable, offer local import immediately and add a clear-draft action. Exercise storage failure, quota limits and refresh during save.
2. **Bangla and accessibility.** Extract interface text and accessible labels, add English and বাংলা dictionaries and invite a native speaker to review the mobile flow. Check text wrapping, contrast, focus order, reduced motion, keyboard-only positioning and alternatives to dragging.
3. **Reliable exports.** Add post, story and portfolio presets, safe margins and a memory estimate. Offer a smaller export if a large render fails. Compare dimensions, transparency and cropping with fixtures across Chromium, Firefox and WebKit.

**Milestone check.** Complete a three-device mockup on a budget Android device, repeat with keyboard only and export locally while offline. Publish the test steps and observed limits.

## 3. Make projects reusable

Start with a versioned layout file containing the canvas ratio, device IDs, order, transforms and background settings. A layout export omits screenshots, custom wallpapers, URLs, addresses and client names by default. Validate known fields, IDs, size limits and numeric ranges on import. Show a preview before replacing the draft and keep an undo path.

Then offer a separate full project archive with an explicit list of embedded images. Add migration fixtures for old versions, graceful handling of unknown models and a local project picker. Accept community templates as reviewed data files with a preview, attribution, license and sample output. Keep executable code and remote image references out of the template format.

**Milestone check.** Two independent browsers render the same layout. A test scans the layout file for seeded private values. Invalid or newer files leave the existing project untouched.

## 4. Let other projects build on it

- Extract the tested layout functions in [studio.js](../src/studio.js) into a small framework-independent module. Keep a stable input schema and examples for custom device registries.
- Use the same renderer in the editor and a local CLI. The first command should accept a layout and local images, then write a PNG. Add a folder-to-multiple-sizes workflow for shops and a CI recipe for README covers. Test against the editor export before publishing a package.
- Collect requests for integrations before choosing between a React embed, a design-tool plugin and an optional self-hosted capture adapter. Keep third-party credentials out of browser builds. Defer a hosted service until maintenance costs and privacy responsibilities have owners.

**Milestone check.** An outside developer can generate a mockup in another project from the documented example. A shop owner can reuse a template without editing code.

## Starter issues for contributors

| Task | Starting point | Done when |
| --- | --- | --- |
| Document self-hosting | README, vercel.json | A fresh deployment handles direct navigation and refresh at /studio |
| Add a keyboard walkthrough | src/Home.jsx, src/components/Workspace.jsx | Tab, Enter, arrow keys and Escape complete a documented flow with visible focus |
| Build the first Bangla glossary | src/Home.jsx, src/components/Header.jsx | Both locales have the same keys, including accessible labels, and fit at 360 px |
| Test a new combo | src/studio.js, test/studio.test.js | Every canvas ratio keeps all frames in bounds and preserves their aspect ratios |
| Verify local-only processing | src/services/screenshotService.js, src/App.jsx | An automated browser test fails on any external request during upload and export |
| Add a layout fixture | src/starts.js, test/starts.test.js | A saved layout round-trips with no personal data and an invalid fixture preserves the draft |

## Maintenance and funding

Start with one release owner and a backup reviewer. Triage issues weekly by user impact. Treat lost drafts, accidental disclosure and broken exports as urgent. Discuss breaking format changes in a public proposal with migration examples. Publish a short changelog and acknowledge code, translation, design and documentation contributions.

Review first-export success, export failures on the test devices, open regressions, time to first contributor response and repeat contributors monthly. Use opt-in usability sessions and issue reports. Keep screenshots and addresses out of analytics. After repeat usage is established, consider sponsorship, custom templates or paid deployment support to cover maintenance. Keep local creation and export independent of that funding.
