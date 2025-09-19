// [HCAPTCHA_TOGGLE_START] hCaptcha Override (toggle-able)
(() => {
  const TEST_KEY = "10000000-ffff-ffff-ffff-000000000001";

  let enabled = false;
  let observer = null;

  // ফ্রেমের sitekey প্যাচ করা
  const patchAll = () => {
    if (!enabled) return;
    document.querySelectorAll('iframe[src*="hcaptcha.com"]').forEach((frame) => {
      const src = frame.getAttribute("src");
      if (!src) return;
      if (!src.includes(TEST_KEY)) {
        const updated = src.replace(/([?&])sitekey=([^&]+)/, `$1sitekey=${TEST_KEY}`);
        if (updated !== src) frame.setAttribute("src", updated);
      }
    });
  };

  // অবজারভার স্টার্ট/স্টপ
  const startObserver = () => {
    if (observer) return;
    observer = new MutationObserver(() => patchAll());
    observer.observe(document.documentElement, { childList: true, subtree: true });
    // initial pass
    patchAll();
  };
  const stopObserver = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  };

  // স্টোরেজ থেকে স্ট্যাটাস লোড + লিসেনার
  chrome.storage.local.get("hcaptcha_override_enabled", (res) => {
    enabled = res.hcaptcha_override_enabled === true; // ডিফল্ট: false
    if (enabled) startObserver();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes.hcaptcha_override_enabled) return;
    enabled = changes.hcaptcha_override_enabled.newValue === true;
    if (enabled) startObserver();
    else stopObserver();
  });
})();
// [HCAPTCHA_TOGGLE_END]