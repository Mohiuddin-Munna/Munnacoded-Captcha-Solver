(() => {
    "use strict";

    // ইনস্টল/আপডেটে ডিফল্ট সেটিংস (fail/cooldown ছাড়া)
    chrome.runtime.onInstalled.addListener(async () => {
        await chrome.storage.local.set({
            recaptcha_auto_open: true,
            recaptcha_auto_solve: true
        });
    });

    // [HCAPTCHA_TOGGLE_START] Optional defaults for hCaptcha Override (non-overwriting)
    // - প্রথম ইনস্টল/আপডেটে hcaptcha_override_enabled ও recaptcha_speed_mode কীগুলো যদি না থাকে, তাহলে ডিফল্ট সেট করা হবে।
    // - আগের ইউজার সেটিংস ওভাররাইট করবে না।
    chrome.runtime.onInstalled.addListener(async (details) => {
        try {
            const keys = ["hcaptcha_override_enabled", "recaptcha_speed_mode"];
            const current = await chrome.storage.local.get(keys);
            const toSet = {};
            if (current.hcaptcha_override_enabled === undefined) {
                toSet.hcaptcha_override_enabled = false; // ডিফল্ট OFF
            }
            if (current.recaptcha_speed_mode === undefined) {
                toSet.recaptcha_speed_mode = "fast"; // ডিফল্ট fast
            }
            if (Object.keys(toSet).length) {
                await chrome.storage.local.set(toSet);
            }
        } catch (e) {
            console.warn("[HCAPTCHA] default setting apply failed:", e);
        }
    });
    // [HCAPTCHA_TOGGLE_END]

    // Blob -> Base64 helper (আগের মতোই রাখা হলো)
    const blobToBase64 = async (blob) => {
        const reader = new FileReader();
        return new Promise(resolve => {
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
        });
    };

    // অস্থায়ী Key-Value স্টোরেজ (আগের মতোই)
    const tempStorage = {};

    // কন্টেন্ট স্ক্রিপ্ট থেকে মেসেজ শোনা
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        (async () => {
            const { type, label } = message;
            const tabId = sender.tab ? sender.tab.id : null;

            if (type === "CLASSIFIER") {
                const modelUrl = `https://hekt.akmal.dev/${label}.ort`;
                try {
                    const response = await fetch(modelUrl);
                    const blob = await response.blob();
                    const base64 = await blobToBase64(blob);
                    sendResponse({ status: response.status, base64 });
                } catch (error) {
                    sendResponse({ status: "error", message: error.message });
                }
            }
            else if (type === "KV_SET") {
                if (label.tab_specific && tabId) {
                    label.key = `${tabId}_${label.key}`;
                }
                tempStorage[label.key] = label.value;
                sendResponse({ status: "success" });
            }
            else if (type === "KV_GET") {
                if (label.tab_specific && tabId) {
                    label.key = `${tabId}_${label.key}`;
                }
                sendResponse({ status: "success", value: tempStorage[label.key] });
            }
            // cooldown সবসময় বন্ধ
            else if (type === "GET_COOLDOWN_STATUS") {
                sendResponse({ onCooldown: false });
            }
            // success/failed no-op
            else if (type === "SOLVE_SUCCESS" || type === "SOLVE_FAILED") {
                sendResponse({ ok: true });
            }
            else {
                sendResponse({ status: "unknown" });
            }
        })();
        return true;
    });

})();