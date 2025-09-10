# Munnacoded Captcha Solver

![Extension Logo](icons/icon_128.png)

An intelligent Chrome extension that automatically solves reCAPTCHA v2 challenges using a locally run AI model. Designed for speed, privacy, and reliability, this extension mimics human behavior to provide a seamless browsing experience.

---

## ✨ Features

-   **🧠 AI-Powered Solving:** Utilizes a powerful, locally run ONNX AI model to accurately identify and solve reCAPTCHA image challenges without relying on third-party services.
-   **🛡️ Privacy First:** All processing is done locally within your browser. No data or browsing history is sent to external servers, ensuring your privacy is always protected.
-   **🤖 Human-like Behavior:** Implements a "Smart Delay" algorithm that introduces variable, human-like delays between clicks. This makes automation virtually undetectable.
-   **⚙️ Cautious Mode:** Automatically adjusts its solving speed and becomes more "cautious" if a challenge fails, learning from mistakes to improve success rates.
-   **🚀 Fully Automatic:**
    -   **Auto-Open:** Automatically opens the reCAPTCHA challenge box as soon as it appears.
    -   **Auto-Solve:** Automatically solves the challenge without any user interaction.
-   ** minimalist UI:** A clean, simple, and modern user interface that allows you to easily toggle the features on or off.
-   **🌐 Universal Compatibility:** Works on any website that uses reCAPTCHA v2.

---

## 🚀 Installation

You can install this extension in your Chrome-based browser (like Chrome, Brave, or Edge) by following these steps:

1.  **Download the Project:**
    -   Clone this repository or download the project files as a `.zip` file and extract them to a folder on your computer.

2.  **Enable Developer Mode:**
    -   Open your browser and navigate to `chrome://extensions`.
    -   In the top-right corner, turn on the **"Developer mode"** switch.

3.  **Load the Extension:**
    -   Click on the **"Load unpacked"** button that appears.
    -   Select the folder where you extracted the project files.

4.  **Ready to Go!**
    -   The Munnacoded Captcha Solver extension will now appear in your browser's extension list. Pin it to your toolbar for easy access!

---

## 📖 How to Use

Using the extension is incredibly simple:

1.  **Click the Extension Icon:** Click on the Munnacoded Captcha Solver icon in your browser's toolbar to open the popup.
2.  **Enable Features:**
    -   Turn on **"Auto-Open"** to have the extension automatically click the "I'm not a robot" checkbox.
    -   Turn on **"Auto-Solve"** to have the AI automatically solve the image challenges.
3.  **Browse Freely:** That's it! The extension will now work quietly in the background, handling reCAPTCHAs for you.

 
*(Note: You can upload a screenshot of your extension's UI to a service like Imgur and replace the URL above to display it here.)*

---

## 🛠️ Built With

-   **JavaScript:** Core extension logic.
-   **HTML & CSS:** Modern and clean user interface.
-   **ONNX Runtime Web:** For running the machine learning model directly in the browser.
-   **Manifest V3:** The latest standard for Chrome extensions, ensuring better security and performance.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

This project was developed and is maintained by **Munna Coded**.
-   **Portfolio:** [munnacoded.netlify.app](https://munnacoded.netlify.app/)
-   **GitHub:** [@Mohiuddin-Munna](https://github.com/Mohiuddin-Munna)