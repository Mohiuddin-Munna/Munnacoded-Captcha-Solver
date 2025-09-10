(() => {
    "use strict";

    // এক্সটেনশন ইনস্টল বা আপডেট করার সময় ডিফল্ট সেটিংস সেট করে
    chrome.runtime.onInstalled.addListener((async () => {
        await chrome.storage.local.set({
            recaptcha_auto_open: true,
            recaptcha_auto_solve: true
        });
    }));

    // Blob-কে Base64 স্ট্রিং-এ রূপান্তর করার Helper ফাংশন
    const blobToBase64 = async (blob) => {
        const reader = new FileReader();
        return new Promise((resolve => {
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
        }));
    };

    // অস্থায়ী Key-Value স্টোরেজ
    const tempStorage = {};

    // কন্টেন্ট স্ক্রিপ্ট থেকে মেসেজ শোনার জন্য লিসেনার
    chrome.runtime.onMessage.addListener((function({ type: messageType, label: data }, sender, sendResponse) {
        (async () => {
            // যখন কন্টেন্ট স্ক্রিপ্ট কোনো AI মডেল চায়
            if ("CLASSIFIER" === messageType) {
                const modelUrl = `https://hekt.akmal.dev/${data}.ort`;
                try {
                    const response = await fetch(modelUrl);
                    const blob = await response.blob();
                    const base64 = await blobToBase64(blob);
                    sendResponse({ status: response.status, base64: base64 });
                } catch (error) {
                    sendResponse({ status: "error", message: error.message });
                }
            }
            // যখন কন্টেন্ট স্ক্রিপ্ট অস্থায়ীভাবে কিছু সেভ করতে চায়
            else if ("KV_SET" === messageType) {
                if (data.tab_specific) {
                    data.key = `${sender.tab.id}_${data.key}`;
                }
                tempStorage[data.key] = data.value;
                sendResponse({ status: "success" });
            }
            // যখন কন্টেন্ট স্ক্রিপ্ট সেভ করা ডেটা ফেরত চায়
            else if ("KV_GET" === messageType) {
                if (data.tab_specific) {
                    data.key = `${sender.tab.id}_${data.key}`;
                }
                sendResponse({ status: "success", value: tempStorage[data.key] });
            }
        })();
        return true; // Asynchronous response-এর জন্য true রিটার্ন করা আবশ্যক
    }));

})();