
import React, { useEffect } from "react";

export default function GoogleTranslate() {
  useEffect(() => {
    const elementId = "google_translate_element";
    const scriptId = "google-translate-script";

    // Initialize Google Translate
    const initializeGoogleTranslate = () => {
      if (
        window.google &&
        window.google.translate &&
        window.google.translate.TranslateElement
      ) {
        if (window.googleTranslateInitialized) return;

        const element = document.getElementById(elementId);

        if (!element) return;

        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,hi,mr",
            autoDisplay: false,
            multilanguagePage: true
          },
          elementId
        );

        window.googleTranslateInitialized = true;
        console.log("Google Translate initialized successfully.");
      }
    };

    // Callback must be assigned before loading the script
    window.googleTranslateElementInit = initializeGoogleTranslate;

    // If Google Translate is already loaded
    if (
      window.google &&
      window.google.translate &&
      window.google.translate.TranslateElement
    ) {
      initializeGoogleTranslate();
      return;
    }

    // Check if script already exists
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;

      script.onerror = () => {
        console.error("Google Translate script failed to load.");
      };

      document.body.appendChild(script);
    }

  }, []);

  return (
    <div
      id="google_translate_element"
      style={{ display: "none" }}
    />
  );
}
