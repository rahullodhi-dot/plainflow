"use client";

import Script from "next/script";
import { useState, useSyncExternalStore } from "react";

import { cookieNoticeContent } from "@/data/cookies";
import { type CookieChoice, readCookieChoice, saveCookieChoice, watchCookieChoice } from "@/lib/cookieConsent";

const buttonClasses = "min-h-11 flex-1 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors sm:flex-none";

/**
 * Cookie notice at the bottom of every page, rendered by the root layout.
 * Google Tag Manager loads only after the visitor accepts.
 * On phones the footer adds space while the notice is open (it looks for the id), so nothing stays covered.
 */
export function CookieConsent() {
  // "pending" while the page renders on the server, so the notice never flashes for people who already chose
  const choice = useSyncExternalStore<CookieChoice | "pending" | null>(
    watchCookieChoice,
    readCookieChoice,
    () => "pending",
  );
  const [hasLoadedAnalytics, setHasLoadedAnalytics] = useState(false);

  const decline = () => {
    saveCookieChoice("declined");
    // Analytics that already started on this page can only be stopped by loading it again
    if (hasLoadedAnalytics) window.location.reload();
  };

  return (
    <>
      {choice === "accepted" && (
        // lazyOnload: waits until the page has loaded and the browser is idle, so its
        // ~300 ms of script work does not block the first interactions on the page
        <Script id="google-tag-manager" strategy="lazyOnload" onReady={() => setHasLoadedAnalytics(true)}>
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-WLWZNJCZ');`}
        </Script>
      )}

      {choice === null && (
        <section
          id="cookie-notice"
          aria-label={cookieNoticeContent.label}
          className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-line bg-white p-4 shadow-[0_1.5rem_3rem_-1rem_rgba(10,10,14,0.35)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96 sm:p-5"
        >
          <p className="text-sm leading-normal text-body">{cookieNoticeContent.text}</p>
          <div className="mt-3.5 flex gap-2.5">
            <button
              type="button"
              onClick={() => saveCookieChoice("accepted")}
              className={`${buttonClasses} bg-ink text-white hover:bg-ink-soft`}
            >
              {cookieNoticeContent.acceptLabel}
            </button>
            <button
              type="button"
              onClick={decline}
              className={`${buttonClasses} bg-surface-strong text-ink hover:bg-line`}
            >
              {cookieNoticeContent.declineLabel}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
