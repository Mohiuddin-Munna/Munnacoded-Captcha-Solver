(() => {
    "use strict";

    /**
     * পপ-আপ লোড হওয়ার পর এই ফাংশনটি কাজ শুরু করে।
     * This function starts working after the popup is loaded.
     */
    function initializePopup() {

        /**
         * chrome.storage থেকে সেভ করা সেটিংস লোড করে এবং UI আপডেট করে।
         * Loads saved settings from chrome.storage and updates the UI.
         */
        function loadSettings() {
            // শুধুমাত্র reCaptcha এর সেটিংস লোড করা হচ্ছে।
            chrome.storage.local.get([
                "recaptcha_auto_open",
                "recaptcha_auto_solve"
            ], (savedSettings) => {
                const toggleElements = document.querySelectorAll(".settings-toggle");

                for (const toggle of toggleElements) {
                    const settingName = toggle.dataset.settings;
                    // যদি সেটিং on (true) থাকে, তাহলে 'on' ক্লাস যোগ করা হয়, নাহলে 'off' ক্লাস থাকে।
                    if (savedSettings[settingName]) {
                        toggle.classList.add("on");
                        toggle.classList.remove("off");
                    } else {
                        toggle.classList.add("off");
                        toggle.classList.remove("on");
                    }
                }
            });
        }

        /**
         * কোনো সেটিং পরিবর্তন করা হলে নতুন মান chrome.storage-এ সেভ করে।
         * Saves the new value to chrome.storage when a setting is changed.
         * @param {HTMLElement} element - যে টগল এলিমেন্টটি ক্লিক করা হয়েছে।
         */
        async function saveSetting(element) {
            const settingName = element.dataset.settings;
            // টগলের বর্তমান অবস্থা (on/off) দেখে নতুন মান নির্ধারণ করা হয়।
            const isCurrentlyOn = element.classList.contains("on");
            const newValue = !isCurrentlyOn; // বর্তমান অবস্থার বিপরীত মান সেভ করা হবে।

            // নতুন মান chrome.storage-এ সেভ করা হচ্ছে।
            await chrome.storage.local.set({
                [settingName]: newValue
            });

            // UI-তে টগলের ক্লাস তাৎক্ষণিকভাবে আপডেট করা হচ্ছে।
            element.classList.toggle("on", newValue);
            element.classList.toggle("off", !newValue);
        }

        // সব টগল বাটনগুলোতে একটি 'click' ইভেন্ট লিসেনার যোগ করা হচ্ছে।
        const allToggles = document.querySelectorAll(".settings-toggle");
        for (const toggle of allToggles) {
            toggle.addEventListener("click", () => saveSetting(toggle));
        }

        // পপ-আপ খোলার সাথে সাথে সেভ করা সেটিংস লোড করা হচ্ছে।
        loadSettings();
    }

    // DOM কন্টেন্ট পুরোপুরি লোড হয়ে গেলে `initializePopup` ফাংশনটি কল করা হবে।
    document.addEventListener("DOMContentLoaded", initializePopup);

})();