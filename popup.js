(() => {
    "use strict";

    function initializePopup() {

        // chrome.storage থেকে সেভ করা সেটিংস লোড করে এবং UI আপডেট করে।
        function loadSettings() {
            chrome.storage.local.get([
                "recaptcha_auto_open",
                "recaptcha_auto_solve",
                "recaptcha_speed_mode",
                // [HCAPTCHA_TOGGLE_START] hCaptcha override কীটি লোডে যুক্ত করা হলো (ডিফল্ট OFF)
                "hcaptcha_override_enabled"
                // [HCAPTCHA_TOGGLE_END]
            ], (savedSettings) => {
                // টগলগুলো আপডেট
                const toggleElements = document.querySelectorAll(".settings-toggle");
                for (const toggle of toggleElements) {
                    const settingName = toggle.dataset.settings;

                    // ডিফল্ট হিসেবে আগের লজিক: undefined হলে true ধরা (ON)
                    let isEnabled = savedSettings[settingName] !== false;

                    // [HCAPTCHA_TOGGLE_START] hCaptcha override-এর জন্য ডিফল্ট OFF
                    if (settingName === "hcaptcha_override_enabled") {
                        // শুধুমাত্র explicit true হলে ON দেখাবে; undefined হলে OFF
                        isEnabled = savedSettings[settingName] === true;
                    }
                    // [HCAPTCHA_TOGGLE_END]

                    toggle.classList.toggle("on", isEnabled);
                    toggle.classList.toggle("off", !isEnabled);
                }

                // Speed Mode সেট করা (ডিফল্ট fast)
                const mode = savedSettings["recaptcha_speed_mode"] || "fast";
                const modeSelect = document.getElementById("speedModeSelect");
                if (modeSelect) {
                    modeSelect.value = mode;
                }
            });
        }

        // কোনো সেটিং টগল করলে সেভ হবে
        async function saveSetting(element) {
            const settingName = element.dataset.settings;
            const isCurrentlyOn = element.classList.contains("on");
            const newValue = !isCurrentlyOn;
            await chrome.storage.local.set({ [settingName]: newValue });
            element.classList.toggle("on", newValue);
            element.classList.toggle("off", !newValue);
        }

        // Speed Mode পরিবর্তন হলে সেভ হবে
        function saveSpeedMode() {
            const modeSelect = document.getElementById("speedModeSelect");
            if (modeSelect) {
                const val = modeSelect.value;
                chrome.storage.local.set({ recaptcha_speed_mode: val });
            }
        }

        // সব টগল বাটনে ইভেন্ট
        document.querySelectorAll(".settings-toggle").forEach(toggle => {
            toggle.addEventListener("click", () => saveSetting(toggle));
        });

        // Speed Mode selector ইভেন্ট
        const modeSelect = document.getElementById("speedModeSelect");
        if (modeSelect) {
            modeSelect.addEventListener("change", saveSpeedMode);
        }

        // Popup খোলার সাথে সাথে সেভ করা সেটিংস লোড হবে
        loadSettings();
    }

    document.addEventListener("DOMContentLoaded", initializePopup);

})();