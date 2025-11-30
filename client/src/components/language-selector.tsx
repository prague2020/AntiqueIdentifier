import { useEffect, useRef } from "react";

export function LanguageSelector() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Google Translate script dynamically
    const addGoogleTranslateScript = () => {
      // Check if already loaded
      if (document.getElementById('google-translate-script')) {
        return;
      }

      // Add the initialization function
      (window as any).googleTranslateElementInit = function() {
        new (window as any).google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'en,vi,zh-CN,zh-TW,ja,ko,fr,de,es,th',
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false
        }, 'google_translate_element');
      };

      // Create and append the script
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    };

    addGoogleTranslateScript();
  }, []);

  return (
    <div 
      id="google_translate_element" 
      ref={containerRef}
      className="notranslate"
      data-testid="google-translate"
    />
  );
}
