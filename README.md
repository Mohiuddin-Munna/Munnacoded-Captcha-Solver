# Munnacoded Captcha Solver

![Extension Logo](icons/icon_128.png)

An intelligent Chrome extension that automatically solves reCAPTCHA v2 challenges using a locally run AI model. Designed for speed, privacy, and reliability, this extension mimics human behavior for a seamless browsing experience.

---

## ✨ Features

- 🧠 AI-Powered Solving: Uses local ONNX models to detect and solve reCAPTCHA image challenges—no third‑party services required.
- 🛡️ Privacy First: All processing happens locally in your browser. No external data transfer.
- 🤖 Human-like Timing: Smart dynamic delays with selectable Speed Mode (Safe / Fast / Ultra‑Fast).
- 🚀 Fully Automatic:
  - Auto‑Open: Automatically opens reCAPTCHA challenges.
  - Auto‑Solve: Attempts to solve without user interaction.
- 🧩 Optional hCaptcha Override (Toggle): Replaces hCaptcha sitekey with the public test key for demo/testing only. Default: OFF.
- 🧼 Minimalist UI: Clean, simple popup with easy toggles.

Note: Fail‑Limit/Cooldown features have been removed in v1.1.0.

---

## 🚀 Installation

1) Download  
- Clone this repository or download it as a ZIP and extract it.

2) Enable Developer Mode  
- Open `chrome://extensions`  
- Turn on “Developer mode” (top-right).

3) Load Unpacked  
- Click “Load unpacked” and select the extracted project folder.

4) Done  
- Pin the extension to your toolbar for quick access.

---

## 📖 How to Use

1) Open the popup from the toolbar.  
2) Enable features:
   - Auto‑Open: automatically opens the challenge.
   - Auto‑Solve: automatically solves image tasks.
   - Speed Mode: choose Safe / Fast / Ultra‑Fast.
   - hCaptcha Override (optional): ON to replace sitekey with test key (demo/testing only).
3) Browse—reCAPTCHA will be handled in the background.

Important (hCaptcha Override):  
This override only swaps the client‑side sitekey to the public test key. Tokens produced with the test key generally won’t validate on real websites. Use for demo/testing only.

---

## 🛠️ Built With

- JavaScript (Manifest V3)
- HTML, CSS
- ONNX Runtime Web
- Local models (ORT/wasm)

---

## 🔧 Permissions

- `storage` (save settings)
- `host_permissions`: `https://hekt.akmal.dev/*` (for optional remote model fetch; adjust/remove as needed)

---

## 🧹 Remove hCaptcha Override (How‑To)

If you want to completely remove the hCaptcha Override module from the extension:

1) Delete the file  
- Remove `hcaptcha-override.js` from the project.

2) Edit `manifest.json`  
- Remove the hcaptcha-override content script entry:
```json
{
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["recaptcha.js", "recaptcha-visibility.js"],
      "run_at": "document_end",
      "all_frames": true,
      "match_about_blank": false
    },
    // REMOVE THIS BLOCK ↓
    {
      "matches": ["<all_urls>"],
      "js": ["hcaptcha-override.js"],
      "run_at": "document_start",
      "all_frames": false,
      "match_about_blank": false
    }
    // REMOVE THIS BLOCK ↑
  ]
}
```

3) Edit `popup.html`  
Remove the block between the markers below to delete the hCaptcha Override toggle from the popup:
```html
<!-- [HCAPTCHA_TOGGLE_START] hCaptcha Override toggle -->
<div class="setting-item">
  <div class="setting-label">
    <span>hCaptcha Override</span>
  </div>
  <div class="settings-toggle" data-settings="hcaptcha_override_enabled">
    <div class="toggle-circle"></div>
  </div>
</div>
<div class="setting-description">
  Replace hCaptcha sitekey with test key (for demo/testing). Default: Off
</div>
<!-- [HCAPTCHA_TOGGLE_END] -->
```

4) Edit `popup.js`  
Remove everything between the markers below to delete the hCaptcha Override logic from the popup script:
```js
// [HCAPTCHA_TOGGLE_START]
// - includes "hcaptcha_override_enabled" in chrome.storage.local.get([...])
// - and the default handling branch for that toggle inside the loop
// [HCAPTCHA_TOGGLE_END]
```

5) Edit `background.js` (optional)  
If you added the optional defaults block for the hCaptcha Override, remove the entire block shown below:
```js
// [HCAPTCHA_TOGGLE_START] Optional defaults for hCaptcha Override
chrome.runtime.onInstalled.addListener(async (details) => {
  // ...
});
// [HCAPTCHA_TOGGLE_END]
```

6) Clear stored key (optional)  
After removing files/entries, clear the saved toggle value in DevTools Console:
```js
chrome.storage.local.remove('hcaptcha_override_enabled');
```

7) Reload the extension  
- Go to `chrome://extensions`
- Toggle “Developer mode” ON (if not already)
- Click “Reload” on your extension
- Refresh any pages where the extension is active (especially pages with hCaptcha/reCAPTCHA)
- Optional: Open the Service Worker console (chrome://extensions → Inspect views) to confirm no hCaptcha override logs appear

---

### 8) Verify removal (Checklist)

- Popup no longer shows the “hCaptcha Override” toggle.
- Codebase search returns nothing for:
  - `hcaptcha-override.js`
  - `hcaptcha_override_enabled`
  - `[HCAPTCHA_TOGGLE_START]` / `[HCAPTCHA_TOGGLE_END]`
- `manifest.json` has no content script entry for `hcaptcha-override.js`.
- On pages with hCaptcha, the iframe `src` sitekey is not being replaced.
- Service Worker console shows no hCaptcha override related logs.

### (Optional) Restore hCaptcha Override later

- Reinsert toggle block in `popup.html` between:
  - `<!-- [HCAPTCHA_TOGGLE_START] ... -->` and `<!-- [HCAPTCHA_TOGGLE_END] -->`
- Reinsert JS blocks in `popup.js` between:
  - `// [HCAPTCHA_TOGGLE_START]` and `// [HCAPTCHA_TOGGLE_END]`
- (Optional) Re-add default settings block in `background.js` between the same markers.
- Reload the extension from `chrome://extensions`.

---

## 🧩 Troubleshooting

- WASM/Model 404 in Network tab  
  - Ensure `web_accessible_resources` includes:
    - `dist/*` and `models/*`
  - Verify ONNX Runtime paths in code (either):
    - `ort.env.wasm.wasmPaths = chrome.runtime.getURL('dist/')`, or
    - explicit mapping per file to `chrome-extension://<id>/dist/...` in `recaptcha.js`

- “The message port closed before a response was received”  
  - In background `onMessage` handler:
    - Always call `sendResponse(...)` for any branch that expects a reply.
    - Return `true` if you respond asynchronously.

- Content script not executing on CAPTCHA iframes  
  - Keep `content_scripts` with `matches: ["<all_urls>"]` and `all_frames: true` for reCAPTCHA.
  - Reload the extension and refresh the target page.

- Popup settings not persisting after update  
  - In `onInstalled`, set defaults only if keys are `undefined` (don’t overwrite user configs).

- hCaptcha Override not effective on real sites  
  - It only swaps the client sitekey to the public test key; server validation on real sites will fail. Use for demo/testing only.

- Host permissions scope  
  - Keep minimal (e.g., `https://hekt.akmal.dev/*`) instead of `<all_urls>` unless absolutely required.

- Clear corrupted settings (last resort)  
  - DevTools Console:
    ```js
    chrome.storage.local.clear()
    ```
  - Reopen popup and re‑configure.

---

## ⚠️ Known limitations

- reCAPTCHA model accuracy can vary by challenge type and image quality.
- Some sites embed reCAPTCHA in complex, nested iframes—content script timing may need a refresh.
- hCaptcha Override (if restored) is for demo/testing only; tokens generally won’t validate on real sites.
- Service Worker (MV3) can suspend when idle—ephemeral state should not be relied upon.

---

## ❓ FAQ

- Q: Why does the solver sometimes pause or take longer?  
  A: Dynamic delays mimic human behavior. Choose “Ultra‑Fast” in Speed Mode if you prefer faster actions.

- Q: Do I need `<all_urls>` in host_permissions?  
  A: No. Keep it minimal. If you only fetch from one host, use `https://hekt.akmal.dev/*`.

- Q: ONNX/wasm files fail to load (404). What should I check?  
  A: Ensure `web_accessible_resources` includes `dist/*` and `models/*`, and verify wasm paths in code.

- Q: Popup settings reset after update—why?  
  A: Avoid overwriting user settings in `onInstalled`. Only set defaults if keys are `undefined`.

- Q: Can this extension solve hCaptcha out-of-the-box?  
  A: No. It focuses on reCAPTCHA. The hCaptcha Override (if restored) is only a test/demo helper.

---

## 📨 Contact & Support

- Issues/Feedback: open an issue on your repository.
- Logs: check `chrome://extensions` → your extension → “Service worker” → “Inspect” for runtime logs.
- Storage reset (last resort):
  ```js
  chrome.storage.local.clear()
  ```

---

## 🗒️ Changelog

- Latest updates are documented in `whats-new.html`
  - Open it directly in your browser (double‑click the file) to see the styled changelog.
  - Keep this file updated whenever you add/remove features (e.g., hCaptcha Override toggle).

Example entries:
- v1.1.0
  - Added Speed Mode (Safe/Fast/Ultra‑Fast)
  - Removed Fail‑Limit/Cooldown
  - Added optional hCaptcha Override toggle (default OFF)
  - Stability and UI improvements

---

## 👥 Contributing

- Fork the repository and create a feature branch:
  ```bash
  git checkout -b feature/my-change
  ```
- Follow MV3 best practices:
  - No inline scripts
  - Avoid `eval`
  - Keep permissions minimal
- Test locally via `chrome://extensions` → “Load unpacked”
- Submit a pull request with:
  - Clear summary
  - Screenshots (if UI changes)
  - Notes on permissions changes (if any)

Coding tips:
- Namespace storage keys and message types to avoid collisions
- Prefer `chrome.scripting` (MV3) and `chrome.runtime.getURL()` for resource paths
- Keep `web_accessible_resources` scoped to only required assets

Additional checklist:
- Testing:
  - [ ] Load unpacked and verify popup toggles
  - [ ] Solve reCAPTCHA on a sample page; check DevTools console for errors
  - [ ] Verify ONNX/wasm files load (no 404 in Network tab)
  - [ ] Check Service Worker logs (chrome://extensions → Inspect views)
  - [ ] Try all Speed Modes (Safe/Fast/Ultra‑Fast)
- Code style:
  - Use ESLint + Prettier
  - Keep functions small and single‑purpose
  - Prefer async/await over nested callbacks
- Commit messages:
  - Use Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`
  - Example: `feat(popup): add hCaptcha toggle to settings card`
- Versioning:
  - Semantic Versioning (SemVer): MAJOR.MINOR.PATCH
  - Bump version in `manifest.json` and update `whats-new.html`

---

## 📄 License

This project is open‑source under the MIT License.  
See `LICENSE` file for details.
