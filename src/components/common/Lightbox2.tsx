"use client";

import Script from "next/script";
import { useState } from "react";

declare global {
  interface Window {
    lightbox?: {
      option: (options: {
        resizeDuration: number;
        wrapAround: boolean;
        fadeDuration: number;
        imageFadeDuration: number;
        albumLabel: string;
        alwaysShowNavOnTouchDevices: boolean;
        disableScrolling: boolean;
      }) => void;
    };
  }
}

export default function Lightbox2() {
  const [jqueryLoaded, setJqueryLoaded] = useState(false);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.4/css/lightbox.min.css"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"
        strategy="afterInteractive"
        onReady={() => setJqueryLoaded(true)}
      />
      {jqueryLoaded && (
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.4/js/lightbox.min.js"
          strategy="afterInteractive"
          onReady={() => {
            if (!window.lightbox) {
              throw new Error("Lightbox2 failed to initialize");
            }

            window.lightbox.option({
              resizeDuration: 300,
              wrapAround: true,
              fadeDuration: 300,
              imageFadeDuration: 300,
              albumLabel: "Image %1 of %2",
              alwaysShowNavOnTouchDevices: true,
              disableScrolling: true,
            });
          }}
        />
      )}
    </>
  );
}
